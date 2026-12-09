import { useCallback, useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { AlertCircle, Headphones, Pause, Play, RotateCcw, RotateCw } from "lucide-react";
import { useAudioStore } from "@/store/useAudioStore";

const PLAYBACK_RATES = [1, 1.25, 1.5, 2] as const;
type PlaybackRate = (typeof PLAYBACK_RATES)[number];

const SKIP_SECONDS = 15;

export interface BlogAudioPlayerProps {
	src: string;
	title: string;
	durationSeconds: number;
}

type PlayerStatus = "idle" | "loading" | "playing" | "paused" | "error";

function formatTime(seconds: number): string {
	if (!Number.isFinite(seconds) || seconds < 0) {
		return "00:00";
	}
	const totalSeconds = Math.floor(seconds);
	const mins = Math.floor(totalSeconds / 60);
	const secs = totalSeconds % 60;
	return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function formatRateLabel(rate: PlaybackRate): string {
	return `${rate}x`;
}

export function BlogAudioPlayer({ src, title, durationSeconds }: BlogAudioPlayerProps) {
	const audioRef = useRef<HTMLAudioElement | null>(null);
	const scrubberId = useId();
	const headingId = useId();

	const safeInitialDuration =
		Number.isFinite(durationSeconds) && durationSeconds > 0 ? durationSeconds : 0;

	const [status, setStatus] = useState<PlayerStatus>("idle");
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(safeInitialDuration);
	const [rateIndex, setRateIndex] = useState(0);
	const [errorMessage, setErrorMessage] = useState<string | null>(null);

	const playbackRate: PlaybackRate = PLAYBACK_RATES[rateIndex] ?? 1;
	const isPlaying = status === "playing";
	const isLoading = status === "loading";
	const hasError = status === "error";

	const effectiveDuration = duration > 0 ? duration : safeInitialDuration;
	const clampedTime =
		effectiveDuration > 0 ? Math.min(currentTime, effectiveDuration) : Math.max(0, currentTime);
	const progressPercent =
		effectiveDuration > 0 ? Math.min(100, Math.max(0, (clampedTime / effectiveDuration) * 100)) : 0;

	const stopAudio = useCallback(() => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.pause();
	}, []);

	useEffect(() => {
		setCurrentTime(0);
		setDuration(safeInitialDuration);
		setStatus("idle");
		setErrorMessage(null);
	}, [src, safeInitialDuration]);

	useEffect(() => {
		const audio = audioRef.current;
		if (audio) {
			audio.playbackRate = playbackRate;
		}
	}, [playbackRate]);

	useEffect(() => {
		const handleBeforeSwap = () => {
			stopAudio();
		};

		document.addEventListener("astro:before-swap", handleBeforeSwap);
		return () => {
			document.removeEventListener("astro:before-swap", handleBeforeSwap);
			stopAudio();
		};
	}, [stopAudio]);

	useEffect(() => {
		return useAudioStore.subscribe((state, prevState) => {
			if (state.isPlaying && !prevState.isPlaying) {
				const audio = audioRef.current;
				if (audio && !audio.paused) {
					audio.pause();
				}
			}
		});
	}, []);

	const handleTogglePlay = useCallback(async () => {
		const audio = audioRef.current;
		if (!audio || hasError) return;

		if (!audio.paused) {
			audio.pause();
			return;
		}

		const radioState = useAudioStore.getState();
		if (radioState.isPlaying) {
			radioState.pauseTrack();
		}

		audio.playbackRate = playbackRate;
		setStatus("loading");
		setErrorMessage(null);

		try {
			await audio.play();
		} catch (error: unknown) {
			if (error instanceof DOMException && error.name === "AbortError") {
				setStatus("paused");
				return;
			}
			setStatus("error");
			setErrorMessage("Playback could not start. Check your connection and try again.");
		}
	}, [hasError, playbackRate]);

	const handleSkip = useCallback(
		(deltaSeconds: number) => {
			const audio = audioRef.current;
			if (!audio || hasError) return;

			const maxTime =
				Number.isFinite(audio.duration) && audio.duration > 0
					? audio.duration
					: effectiveDuration;
			const nextTime =
				maxTime > 0
					? Math.min(maxTime, Math.max(0, audio.currentTime + deltaSeconds))
					: Math.max(0, audio.currentTime + deltaSeconds);

			audio.currentTime = nextTime;
			setCurrentTime(nextTime);
		},
		[effectiveDuration, hasError]
	);

	const handleScrub = useCallback(
		(event: ChangeEvent<HTMLInputElement>) => {
			const audio = audioRef.current;
			if (!audio || hasError) return;

			const parsed = Number.parseFloat(event.target.value);
			if (!Number.isFinite(parsed)) return;

			const maxTime =
				Number.isFinite(audio.duration) && audio.duration > 0
					? audio.duration
					: effectiveDuration;
			const nextTime = maxTime > 0 ? Math.min(maxTime, Math.max(0, parsed)) : Math.max(0, parsed);

			audio.currentTime = nextTime;
			setCurrentTime(nextTime);
		},
		[effectiveDuration, hasError]
	);

	const handleCycleSpeed = useCallback(() => {
		setRateIndex((prev) => (prev + 1) % PLAYBACK_RATES.length);
	}, []);

	const handleRetry = useCallback(() => {
		const audio = audioRef.current;
		if (!audio) return;

		setErrorMessage(null);
		setStatus("idle");
		audio.load();
	}, []);

	return (
		<section
			aria-labelledby={headingId}
			className="hard mb-10 bg-card text-card-foreground"
		>
			<audio
				ref={audioRef}
				src={src}
				preload="metadata"
				onLoadedMetadata={(event) => {
					const audio = event.currentTarget;
					if (Number.isFinite(audio.duration) && audio.duration > 0) {
						setDuration(audio.duration);
					}
					audio.playbackRate = playbackRate;
				}}
				onTimeUpdate={(event) => {
					setCurrentTime(event.currentTarget.currentTime);
				}}
				onPlay={(event) => {
					event.currentTarget.playbackRate = playbackRate;
					setStatus("playing");
				}}
				onPause={() => {
					setStatus((prev) => (prev === "error" ? "error" : "paused"));
				}}
				onWaiting={() => {
					setStatus((prev) => (prev === "error" ? "error" : "loading"));
				}}
				onCanPlay={() => {
					setStatus((prev) => {
						if (prev === "loading") {
							return audioRef.current && !audioRef.current.paused ? "playing" : "paused";
						}
						return prev;
					});
				}}
				onEnded={() => {
					setStatus("paused");
					setCurrentTime(0);
				}}
				onError={() => {
					setStatus("error");
					setErrorMessage("Audio narration failed to load. Try reloading or continue reading below.");
				}}
			/>

			<div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[var(--card-border)] px-4 py-2.5">
				<div className="flex min-w-0 items-center gap-2.5">
					<span
						className={`size-2 shrink-0 bg-pink-ink ${
							isPlaying ? "animate-pulse motion-reduce:animate-none" : ""
						}`}
						aria-hidden="true"
					/>
					<Headphones className="size-3.5 shrink-0 text-pink-ink" aria-hidden="true" />
					<h2 id={headingId} className="label-mono truncate text-card-foreground">
						Listen to this article
					</h2>
				</div>

				<span className="font-mono text-[11px] font-medium text-muted-foreground tabular-nums">
					{isPlaying ? "PLAYING" : isLoading ? "LOADING" : hasError ? "UNAVAILABLE" : "AUDIO"}
				</span>
			</div>

			<div className="p-4">
				{hasError ? (
					<div
						role="alert"
						className="flex flex-col items-start justify-between gap-3 border-[1.5px] border-brand bg-background p-3 sm:flex-row sm:items-center"
					>
						<div className="flex items-start gap-2.5">
							<AlertCircle
								className="mt-0.5 size-4 shrink-0 text-brand"
								aria-hidden="true"
							/>
							<p className="text-sm leading-snug text-foreground">
								{errorMessage ?? "Audio narration could not be loaded."}
							</p>
						</div>
						<button
							type="button"
							onClick={handleRetry}
							className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center border-[1.5px] border-ink bg-mustard px-3.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink shadow-[2px_2px_0_var(--card-shadow)] transition-[transform,box-shadow,background-color] duration-75 hover:bg-pink active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
						>
							Retry
						</button>
					</div>
				) : (
					<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5">
						<div className="flex items-center gap-2">
							<button
								type="button"
								onClick={() => {
									void handleTogglePlay();
								}}
								aria-label={isPlaying ? `Pause narration of ${title}` : `Play narration of ${title}`}
								aria-pressed={isPlaying}
								className="inline-flex size-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border-[1.5px] border-ink bg-mustard text-ink shadow-[2px_2px_0_var(--card-shadow)] transition-[transform,box-shadow,background-color] duration-75 hover:bg-pink active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0"
							>
								{isPlaying ? (
									<Pause className="size-4 fill-current" aria-hidden="true" />
								) : (
									<Play className="size-4 translate-x-[1px] fill-current" aria-hidden="true" />
								)}
							</button>

							<button
								type="button"
								onClick={() => handleSkip(-SKIP_SECONDS)}
								aria-label={`Skip back ${SKIP_SECONDS} seconds`}
								className="inline-flex h-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 border-[1.5px] border-[var(--card-border)] bg-background px-2 font-mono text-xs font-semibold text-foreground transition-colors duration-75 hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
							>
								<RotateCcw className="size-3.5 shrink-0" aria-hidden="true" />
								<span className="tabular-nums">-15s</span>
							</button>

							<button
								type="button"
								onClick={() => handleSkip(SKIP_SECONDS)}
								aria-label={`Skip forward ${SKIP_SECONDS} seconds`}
								className="inline-flex h-11 min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-1 border-[1.5px] border-[var(--card-border)] bg-background px-2 font-mono text-xs font-semibold text-foreground transition-colors duration-75 hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
							>
								<span className="tabular-nums">+15s</span>
								<RotateCw className="size-3.5 shrink-0" aria-hidden="true" />
							</button>

							<button
								type="button"
								onClick={handleCycleSpeed}
								aria-label={`Playback speed ${formatRateLabel(playbackRate)}, activate to cycle`}
								className="ml-auto inline-flex h-11 min-h-[44px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center border-[1.5px] border-[var(--card-border)] bg-background px-2 font-mono text-xs font-semibold text-foreground tabular-nums transition-colors duration-75 hover:bg-pink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:hidden"
							>
								{formatRateLabel(playbackRate)}
							</button>
						</div>

						<div className="flex min-w-0 flex-1 items-center gap-3">
							<div className="relative flex h-11 min-w-0 flex-1 items-center">
								<label htmlFor={scrubberId} className="sr-only">
									Seek audio position
								</label>
								<input
									id={scrubberId}
									type="range"
									min={0}
									max={effectiveDuration > 0 ? effectiveDuration : 100}
									step={0.1}
									value={clampedTime}
									disabled={effectiveDuration <= 0}
									onChange={handleScrub}
									aria-valuemin={0}
									aria-valuemax={Math.round(effectiveDuration)}
									aria-valuenow={Math.round(clampedTime)}
									aria-valuetext={`${formatTime(clampedTime)} of ${formatTime(effectiveDuration)}`}
									className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
								/>
								<div
									className="pointer-events-none relative h-2.5 w-full border-[1.5px] border-[var(--card-border)] bg-background peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ring"
									aria-hidden="true"
								>
									<div
										className="h-full bg-pink-ink"
										style={{ width: `${progressPercent.toFixed(2)}%` }}
									/>
								</div>
								<span
									aria-hidden="true"
									className="pointer-events-none absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 border-[1.5px] border-ink bg-mustard"
									style={{ left: `${progressPercent.toFixed(2)}%` }}
								/>
							</div>

							<span className="shrink-0 font-mono text-xs font-semibold text-card-foreground tabular-nums">
								{formatTime(clampedTime)} / {formatTime(effectiveDuration)}
							</span>
						</div>

						<button
							type="button"
							onClick={handleCycleSpeed}
							aria-label={`Playback speed ${formatRateLabel(playbackRate)}, activate to cycle`}
							className="hidden h-11 min-h-[44px] min-w-[48px] shrink-0 cursor-pointer items-center justify-center border-[1.5px] border-[var(--card-border)] bg-background px-2 font-mono text-xs font-semibold text-foreground tabular-nums transition-colors duration-75 hover:bg-pink hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:inline-flex"
						>
							{formatRateLabel(playbackRate)}
						</button>
					</div>
				)}
			</div>
		</section>
	);
}
