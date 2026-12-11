#!/usr/bin/env python3
"""Persistent multi-core Pocket TTS worker communicating via JSON-lines over stdin/stdout."""

from __future__ import annotations

import argparse
import json
import logging
import multiprocessing as mp
import os
import signal
import sys
import time
import uuid
import warnings
import wave
from pathlib import Path
from typing import Any

# Worker-local globals (populated once per process in _init_worker).
_MODEL: Any = None
_VOICE_STATE: Any = None
_SAMPLE_RATE: int = 24000
_TAIL_SILENCE_MS: int = 200


def _configure_worker_env(threads: int) -> None:
    t = str(max(1, threads))
    os.environ["OMP_NUM_THREADS"] = t
    os.environ["MKL_NUM_THREADS"] = t
    os.environ["OPENBLAS_NUM_THREADS"] = t
    os.environ["NUMEXPR_NUM_THREADS"] = t


def _init_worker(
    voice_path: str,
    threads: int,
    steps: int | None,
    quantize: bool,
    ignore_sigint: bool,
) -> None:
    global _MODEL, _VOICE_STATE, _SAMPLE_RATE

    if ignore_sigint:
        signal.signal(signal.SIGINT, signal.SIG_IGN)

    _configure_worker_env(threads)
    warnings.filterwarnings("ignore", category=UserWarning)
    logging.getLogger("pocket_tts").setLevel(logging.ERROR)

    import torch

    torch.set_num_threads(max(1, threads))
    try:
        torch.set_num_interop_threads(1)
    except RuntimeError:
        pass

    from pocket_tts import TTSModel

    load_kwargs: dict[str, Any] = {"quantize": bool(quantize)}
    if steps is not None:
        load_kwargs["sampler_decode_steps"] = int(steps)

    _MODEL = TTSModel.load_model(**load_kwargs)
    _VOICE_STATE = _MODEL.get_state_for_audio_prompt(voice_path)
    _SAMPLE_RATE = int(_MODEL.sample_rate)


def _ping_worker(_: int) -> int:
    return _SAMPLE_RATE


def _synthesize_chunk_task(task: tuple[int, str]) -> tuple[int, bytes, int]:
    idx, text = task
    import torch

    with torch.no_grad():
        audio = _MODEL.generate_audio(_VOICE_STATE, text, copy_state=True)
        pcm_int16 = (audio.clamp(-1.0, 1.0) * 32767.0).short()
        pcm_bytes = pcm_int16.detach().cpu().numpy().tobytes()
    return idx, pcm_bytes, _SAMPLE_RATE


def _emit(payload: dict[str, Any]) -> None:
    sys.stdout.write(json.dumps(payload, separators=(",", ":")) + "\n")
    sys.stdout.flush()


def _silence_bytes(sample_rate: int, duration_ms: int) -> bytes:
    if duration_ms <= 0:
        return b""
    frames = round((sample_rate * duration_ms) / 1000.0)
    return b"\x00" * (frames * 2)


def _write_stitched_wav_atomic(
    output_path: str,
    pcm_chunks: list[bytes],
    pauses_ms: list[int],
    sample_rate: int,
) -> float:
    target = Path(output_path)
    target.parent.mkdir(parents=True, exist_ok=True)
    tmp_path = target.with_name(f"{target.name}.{uuid.uuid4().hex}.tmp")

    total_bytes = 0
    try:
        with wave.open(str(tmp_path), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(sample_rate)
            last_idx = len(pcm_chunks) - 1
            for i, pcm in enumerate(pcm_chunks):
                wf.writeframesraw(pcm)
                total_bytes += len(pcm)
                if i < last_idx and pauses_ms[i] > 0:
                    gap = _silence_bytes(sample_rate, pauses_ms[i])
                    if gap:
                        wf.writeframesraw(gap)
                        total_bytes += len(gap)
            tail = _silence_bytes(sample_rate, _TAIL_SILENCE_MS)
            if tail:
                wf.writeframesraw(tail)
                total_bytes += len(tail)
        os.replace(tmp_path, target)
    except Exception:
        if tmp_path.exists():
            try:
                tmp_path.unlink()
            except OSError:
                pass
        raise

    byte_rate = sample_rate * 2
    return round(total_bytes / byte_rate, 2)


def _parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Persistent multi-core Pocket TTS worker.")
    parser.add_argument("--voice", required=True, help="Path to voice safetensors or audio file.")
    parser.add_argument("--workers", type=int, default=2, help="Number of worker processes.")
    parser.add_argument("--threads", type=int, default=2, help="PyTorch CPU threads per worker.")
    parser.add_argument(
        "--steps",
        type=int,
        default=None,
        help="Optional sampler_decode_steps override for pocket_tts.",
    )
    parser.add_argument(
        "--quantize",
        action="store_true",
        help="Enable int8 quantization in pocket_tts.",
    )
    args = parser.parse_args()
    if args.workers < 1:
        parser.error("--workers must be >= 1")
    if args.threads < 1:
        parser.error("--threads must be >= 1")
    if args.steps is not None and args.steps < 1:
        parser.error("--steps must be >= 1")
    return args


def _handle_synthesize_post(
    req: dict[str, Any],
    pool: mp.pool.Pool | None,
    sample_rate: int,
) -> dict[str, Any]:
    req_id = req.get("id")
    output_path = req.get("outputPath")
    chunks = req.get("chunks")

    if not isinstance(output_path, str) or not output_path.strip():
        return {"type": "result", "id": req_id, "ok": False, "error": "Missing outputPath."}
    if not isinstance(chunks, list) or len(chunks) == 0:
        return {"type": "result", "id": req_id, "ok": False, "error": "Missing or empty chunks."}

    tasks: list[tuple[int, str]] = []
    pauses: list[int] = []
    for idx, item in enumerate(chunks):
        if not isinstance(item, dict) or not isinstance(item.get("text"), str) or not item["text"].strip():
            return {
                "type": "result",
                "id": req_id,
                "ok": False,
                "error": f"Invalid chunk at index {idx}: expected non-empty text.",
            }
        pause_ms = item.get("pauseAfterMs", 0)
        if not isinstance(pause_ms, (int, float)) or pause_ms < 0:
            pause_ms = 0
        tasks.append((idx, item["text"]))
        pauses.append(int(pause_ms))

    total = len(tasks)
    pcm_by_index: list[bytes | None] = [None] * total
    detected_sr = sample_rate
    completed = 0
    t0 = time.perf_counter()

    if pool is None:
        for task in tasks:
            idx, pcm, sr = _synthesize_chunk_task(task)
            pcm_by_index[idx] = pcm
            detected_sr = sr
            completed += 1
            _emit(
                {
                    "type": "progress",
                    "id": req_id,
                    "completed": completed,
                    "total": total,
                    "chunkIndex": idx,
                }
            )
    else:
        for idx, pcm, sr in pool.imap_unordered(_synthesize_chunk_task, tasks, chunksize=1):
            pcm_by_index[idx] = pcm
            detected_sr = sr
            completed += 1
            _emit(
                {
                    "type": "progress",
                    "id": req_id,
                    "completed": completed,
                    "total": total,
                    "chunkIndex": idx,
                }
            )

    ordered_pcm = [buf for buf in pcm_by_index if buf is not None]
    if len(ordered_pcm) != total:
        return {
            "type": "result",
            "id": req_id,
            "ok": False,
            "error": f"Expected {total} synthesized chunks, got {len(ordered_pcm)}.",
        }

    duration_seconds = _write_stitched_wav_atomic(output_path, ordered_pcm, pauses, detected_sr)
    elapsed_seconds = round(time.perf_counter() - t0, 2)
    return {
        "type": "result",
        "id": req_id,
        "ok": True,
        "outputPath": output_path,
        "durationSeconds": duration_seconds,
        "sampleRate": detected_sr,
        "chunks": total,
        "elapsedSeconds": elapsed_seconds,
    }


def main() -> int:
    args = _parse_args()
    voice_path = os.path.abspath(args.voice)
    if not os.path.isfile(voice_path):
        _emit({"type": "error", "error": f"Voice file not found: {voice_path}"})
        return 1

    # Keep stdout clean for JSON-lines protocol.
    warnings.filterwarnings("ignore", category=UserWarning)
    logging.basicConfig(stream=sys.stderr, level=logging.ERROR)

    pool: mp.pool.Pool | None = None
    shutting_down = False

    def _shutdown_pool(force: bool = False) -> None:
        nonlocal pool
        if pool is not None:
            try:
                if force:
                    pool.terminate()
                else:
                    pool.close()
                pool.join()
            except Exception:
                pass
            pool = None

    def _on_signal(signum: int, _frame: Any) -> None:
        nonlocal shutting_down
        shutting_down = True
        _shutdown_pool(force=True)
        sys.exit(128 + signum)

    signal.signal(signal.SIGINT, _on_signal)
    if hasattr(signal, "SIGTERM"):
        signal.signal(signal.SIGTERM, _on_signal)

    t_load = time.perf_counter()
    try:
        if args.workers == 1:
            _init_worker(voice_path, args.threads, args.steps, args.quantize, ignore_sigint=False)
            sample_rate = _SAMPLE_RATE
        else:
            ctx = mp.get_context("spawn")
            pool = ctx.Pool(
                processes=args.workers,
                initializer=_init_worker,
                initargs=(voice_path, args.threads, args.steps, args.quantize, True),
            )
            sample_rates = pool.map(_ping_worker, range(args.workers))
            sample_rate = int(sample_rates[0]) if sample_rates else 24000
    except Exception as exc:
        _shutdown_pool(force=True)
        _emit({"type": "error", "error": f"Worker initialization failed: {exc}"})
        return 1

    _emit(
        {
            "type": "ready",
            "workers": args.workers,
            "threads": args.threads,
            "steps": args.steps,
            "quantize": bool(args.quantize),
            "sampleRate": sample_rate,
            "loadSeconds": round(time.perf_counter() - t_load, 2),
        }
    )

    try:
        for raw_line in sys.stdin:
            if shutting_down:
                break
            line = raw_line.strip()
            if not line:
                continue
            try:
                req = json.loads(line)
            except json.JSONDecodeError as exc:
                _emit({"type": "result", "id": None, "ok": False, "error": f"Invalid JSON: {exc}"})
                continue

            if not isinstance(req, dict):
                _emit({"type": "result", "id": None, "ok": False, "error": "Request must be a JSON object."})
                continue

            op = req.get("op")
            req_id = req.get("id")
            if op == "shutdown":
                _emit({"type": "result", "id": req_id, "ok": True})
                break
            if op == "synthesize_post":
                try:
                    resp = _handle_synthesize_post(req, pool, sample_rate)
                except Exception as exc:
                    resp = {"type": "result", "id": req_id, "ok": False, "error": str(exc)}
                _emit(resp)
            else:
                _emit({"type": "result", "id": req_id, "ok": False, "error": f"Unknown op: {op}"})
    finally:
        _shutdown_pool(force=False)

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
