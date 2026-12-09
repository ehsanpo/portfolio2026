import React, { useRef, useEffect } from "react";
import { audioManager } from "@/utils/audioSystem";
import { useAudioStore } from "@/store/useAudioStore";
import { SHADER_PRESETS } from "./shaderPresets";

const vertexShaderSource = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = (position + 1.0) * 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

interface CyberShaderVisualizerProps {
	presetId?: string;
}

const CyberShaderVisualizer: React.FC<CyberShaderVisualizerProps> = ({
	presetId = "fractal-continuous-morph",
}) => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const animationRef = useRef<number | undefined>(undefined);
	const isPlaying = useAudioStore((state) => state.isPlaying);
	const isPlayingRef = useRef(isPlaying);
	const colorShiftRef = useRef(0);
	const beatPhaseRef = useRef(1.2);

	isPlayingRef.current = isPlaying;

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const container = canvas.parentElement;
		if (!container) return;

		const syncSize = (width: number, height: number) => {
			if (width <= 0 || height <= 0) return;
			const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
			const nextW = Math.floor(width * dpr);
			const nextH = Math.floor(height * dpr);
			if (canvas.width !== nextW || canvas.height !== nextH) {
				canvas.width = nextW;
				canvas.height = nextH;
			}
		};

		const initialRect = container.getBoundingClientRect();
		syncSize(initialRect.width, initialRect.height);

		const resizeObserver = new ResizeObserver((entries) => {
			for (const entry of entries) {
				const { width, height } = entry.contentRect;
				syncSize(width, height);
			}
		});

		resizeObserver.observe(container);
		return () => resizeObserver.disconnect();
	}, []);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const gl = canvas.getContext("webgl", {
			alpha: false,
			antialias: true,
			powerPreference: "high-performance",
		});
		if (!gl) return;

		const compileShader = (type: number, src: string) => {
			const shader = gl.createShader(type);
			if (!shader) return null;
			gl.shaderSource(shader, src);
			gl.compileShader(shader);
			if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
				gl.deleteShader(shader);
				return null;
			}
			return shader;
		};

		const preset =
			SHADER_PRESETS.find((p) => p.id === presetId && p.category !== "Dream" && p.category !== "Mastering") ??
			SHADER_PRESETS.find((p) => p.id === "fractal-continuous-morph") ??
			SHADER_PRESETS[0];

		if (!preset) return;

		const vert = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
		const frag = compileShader(gl.FRAGMENT_SHADER, preset.fragmentShader);
		if (!vert || !frag) return;

		const program = gl.createProgram();
		if (!program) return;
		gl.attachShader(program, vert);
		gl.attachShader(program, frag);
		gl.linkProgram(program);
		if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
			gl.deleteProgram(program);
			return;
		}

		gl.useProgram(program);

		const quadBuffer = gl.createBuffer();
		gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
		gl.bufferData(
			gl.ARRAY_BUFFER,
			new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
			gl.STATIC_DRAW
		);

		const posLoc = gl.getAttribLocation(program, "position");
		gl.enableVertexAttribArray(posLoc);
		gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

		const uResolution = gl.getUniformLocation(program, "u_resolution");
		const uTime = gl.getUniformLocation(program, "u_time");
		const uBass = gl.getUniformLocation(program, "u_bass");
		const uMid = gl.getUniformLocation(program, "u_mid");
		const uTreble = gl.getUniformLocation(program, "u_treble");
		const uColorShift = gl.getUniformLocation(program, "u_color_shift");
		const uBeatPhase = gl.getUniformLocation(program, "u_beat_phase");

		const analyser = audioManager.getAnalyser();
		analyser.fftSize = 1024;
		const bufferLength = analyser.frequencyBinCount;
		const freqData = new Uint8Array(bufferLength);

		const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let prefersReducedMotion = reducedMotionQuery.matches;
		const startTime = performance.now();

		const drawFrame = (elapsedSec: number, bass: number, mid: number, treble: number) => {
			if (canvas.width === 0 || canvas.height === 0) return;
			gl.viewport(0, 0, canvas.width, canvas.height);
			gl.uniform2f(uResolution, canvas.width, canvas.height);
			gl.uniform1f(uTime, elapsedSec);
			gl.uniform1f(uBass, bass);
			gl.uniform1f(uMid, mid);
			gl.uniform1f(uTreble, treble);
			gl.uniform1f(uColorShift, colorShiftRef.current);
			if (uBeatPhase) {
				gl.uniform1f(uBeatPhase, beatPhaseRef.current);
			}
			gl.drawArrays(gl.TRIANGLES, 0, 6);
		};

		const render = () => {
			if (!canvas || !gl) return;
			if (prefersReducedMotion) {
				drawFrame(4.2, 0.28, 0.22, 0.18);
				return;
			}

			animationRef.current = requestAnimationFrame(render);
			if (document.hidden) return;

			const elapsedSec = (performance.now() - startTime) * 0.001;
			let bassNorm = 0.16 + Math.sin(elapsedSec * 0.9) * 0.08;
			let midNorm = 0.14 + Math.cos(elapsedSec * 0.65) * 0.06;
			let trebleNorm = 0.12 + Math.sin(elapsedSec * 1.15) * 0.05;

			if (isPlayingRef.current) {
				analyser.getByteFrequencyData(freqData);

				let subSum = 0;
				let bassSum = 0;
				let midSum = 0;
				let trebleSum = 0;

				for (let i = 0; i < 4; i++) subSum += freqData[i] ?? 0;
				for (let i = 0; i < 12; i++) bassSum += freqData[i] ?? 0;
				for (let i = 20; i < 80; i++) midSum += freqData[i] ?? 0;
				for (let i = 100; i < 200; i++) trebleSum += freqData[i] ?? 0;

				const subAvg = subSum / 4;
				bassNorm = bassSum / 12 / 255;
				midNorm = midSum / 60 / 255;
				trebleNorm = trebleSum / 100 / 255;

				if (subAvg > 190) {
					colorShiftRef.current += 0.04;
				}

				const subEnergy = subAvg / 255;
				const subKick = Math.max(0, subEnergy - 0.65);
				beatPhaseRef.current += 0.0003 + subKick * 0.0018;
			} else {
				beatPhaseRef.current += 0.00025;
			}

			drawFrame(elapsedSec, bassNorm, midNorm, trebleNorm);
		};

		const handleMotionChange = (event: MediaQueryListEvent) => {
			prefersReducedMotion = event.matches;
			if (animationRef.current) {
				cancelAnimationFrame(animationRef.current);
				animationRef.current = undefined;
			}
			render();
		};

		reducedMotionQuery.addEventListener("change", handleMotionChange);
		if (isPlayingRef.current) {
			audioManager.resume();
		}
		render();

		return () => {
			reducedMotionQuery.removeEventListener("change", handleMotionChange);
			if (animationRef.current) cancelAnimationFrame(animationRef.current);
			if (quadBuffer) gl.deleteBuffer(quadBuffer);
			if (program) gl.deleteProgram(program);
			if (vert) gl.deleteShader(vert);
			if (frag) gl.deleteShader(frag);
		};
	}, [presetId]);

	return (
		<div className="relative flex h-full min-h-[260px] w-full flex-1 items-center justify-center overflow-hidden bg-[#020408] sm:min-h-[340px]">
			<canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-cover" />
		</div>
	);
};

export default CyberShaderVisualizer;
