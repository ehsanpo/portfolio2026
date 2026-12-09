import React, { useRef, useEffect } from "react";
import { audioManager } from "@/utils/audioSystem";
import { useAudioStore } from "@/store/useAudioStore";

const AudioVisualizer: React.FC = () => {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const animationRef = useRef<number | undefined>(undefined);
	const isPlaying = useAudioStore((state) => state.isPlaying);
	const isPlayingRef = useRef(isPlaying);
	isPlayingRef.current = isPlaying;

	const bassSmoothedRef = useRef(0);
	const colorIndexRef = useRef(0);
	const lastTriggerTimeRef = useRef(0);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;

		const container = canvas.parentElement;
		if (!container) return;

		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const syncSize = (width: number, height: number) => {
			if (width <= 0 || height <= 0) return;
			const nextW = Math.floor(width);
			const nextH = Math.floor(height);
			if (canvas.width !== nextW || canvas.height !== nextH) {
				canvas.width = nextW;
				canvas.height = nextH;
			}
		};

		const initialRect = container.getBoundingClientRect();
		syncSize(initialRect.width, initialRect.height);

		const styles = getComputedStyle(document.documentElement);
		const colorPrimary = styles.getPropertyValue("--color-primary").trim() || "#f4b829";
		const colorSecondary = styles.getPropertyValue("--color-secondary").trim() || "#ef5b3b";
		const colorAccent = styles.getPropertyValue("--color-accent").trim() || "#0ea5e9";
		const cP600 = styles.getPropertyValue("--color-primary-600").trim() || "#9333ea";
		const cS600 = styles.getPropertyValue("--color-secondary-600").trim() || "#2563eb";
		const cA300 = styles.getPropertyValue("--color-accent-300").trim() || "#7dd3fc";
		const cA600 = styles.getPropertyValue("--color-accent-600").trim() || "#0284c7";

		const palette = [colorPrimary, colorSecondary, colorAccent, cA300, cP600, cS600, cA600];

		const analyser = audioManager.getAnalyser();
		analyser.fftSize = 4096;
		analyser.smoothingTimeConstant = 0.5;
		const bufferLength = analyser.frequencyBinCount;
		const dataArray = new Uint8Array(bufferLength);

		const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let prefersReducedMotion = reducedMotionQuery.matches;
		const startTime = performance.now();

		const drawWaveRing = (
			centerX: number,
			centerY: number,
			baseR: number,
			startIdx: number,
			endIdx: number,
			color: string,
			amplitude: number,
			useAudioData: boolean,
			elapsedSec: number
		) => {
			ctx.beginPath();
			ctx.strokeStyle = color;
			ctx.lineWidth = 2.5;
			ctx.shadowBlur = 14;
			ctx.shadowColor = color;

			const sliceLen = endIdx - startIdx;
			const totalPoints = sliceLen * 4;

			for (let i = 0; i <= totalPoints; i++) {
				const t = i / totalPoints;
				const angle = t * Math.PI * 2 - Math.PI / 2;

				let signal = 0;
				if (useAudioData) {
					let idxOfSlice: number;
					const q = t * 4;
					if (q < 1) idxOfSlice = Math.floor(q * sliceLen);
					else if (q < 2) idxOfSlice = Math.floor((2 - q) * sliceLen);
					else if (q < 3) idxOfSlice = Math.floor((q - 2) * sliceLen);
					else idxOfSlice = Math.floor((4 - q) * sliceLen);

					idxOfSlice = Math.min(Math.max(0, idxOfSlice), sliceLen - 1);
					const val = dataArray[startIdx + idxOfSlice] ?? 0;
					signal = Math.pow(val / 255, 1.8) * amplitude;
				} else {
					signal =
						(Math.sin(angle * 6 + elapsedSec * 1.6) * 0.5 +
							Math.cos(angle * 3 - elapsedSec * 1.1) * 0.5) *
						amplitude *
						0.18;
				}

				const r = baseR + signal;
				const x = centerX + Math.cos(angle) * r;
				const y = centerY + Math.sin(angle) * r;

				if (i === 0) {
					ctx.moveTo(x, y);
				} else {
					ctx.lineTo(x, y);
				}
			}

			ctx.closePath();
			ctx.stroke();
		};

		const drawStaticRings = () => {
			const width = canvas.width;
			const height = canvas.height;
			if (width === 0 || height === 0) return;

			ctx.clearRect(0, 0, width, height);
			const centerX = width / 2;
			const centerY = height / 2;
			const baseRadius = Math.min(width, height) / 8;
			const idx = colorIndexRef.current;
			const c1 = palette[(idx + 2) % palette.length] ?? colorPrimary;
			const c2 = palette[(idx + 1) % palette.length] ?? colorSecondary;
			const c3 = palette[idx % palette.length] ?? colorAccent;

			const drawRing = (r: number, color: string) => {
				ctx.beginPath();
				ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
				ctx.strokeStyle = color;
				ctx.globalAlpha = 0.55;
				ctx.lineWidth = 2;
				ctx.stroke();
				ctx.globalAlpha = 1;
			};

			drawRing(baseRadius * 0.9, c1);
			drawRing(baseRadius * 1.9, c2);
			drawRing(baseRadius * 2.7, c3);
		};

		const draw = () => {
			if (!canvas) return;
			if (prefersReducedMotion) {
				drawStaticRings();
				return;
			}

			animationRef.current = requestAnimationFrame(draw);
			if (document.hidden) return;

			const width = canvas.width;
			const height = canvas.height;
			if (width === 0 || height === 0) return;

			const centerX = width / 2;
			const centerY = height / 2;
			const elapsedSec = (performance.now() - startTime) * 0.001;
			const radius = Math.min(width, height) / 8;

			ctx.save();
			ctx.globalCompositeOperation = "destination-out";
			ctx.fillStyle = "rgba(0, 0, 0, 0.22)";
			ctx.fillRect(0, 0, width, height);
			ctx.restore();

			if (isPlayingRef.current) {
				analyser.getByteFrequencyData(dataArray);

				let bassSum = 0;
				let subBassSum = 0;
				for (let i = 0; i < 4; i++) subBassSum += dataArray[i] ?? 0;
				for (let i = 0; i < 10; i++) bassSum += dataArray[i] ?? 0;

				const subBassAvg = subBassSum / 4;
				const bassAvg = bassSum / 10;

				bassSmoothedRef.current += (bassAvg - bassSmoothedRef.current) * 0.1;
				const smoothBass = bassSmoothedRef.current;

				const now = performance.now();
				if (subBassAvg > 190 && now - lastTriggerTimeRef.current > 350) {
					colorIndexRef.current = (colorIndexRef.current + 1) % palette.length;
					lastTriggerTimeRef.current = now;
				}

				const idx = colorIndexRef.current;
				const c1 = palette[(idx + 2) % palette.length] ?? colorPrimary;
				const c2 = palette[(idx + 1) % palette.length] ?? colorSecondary;
				const c3 = palette[idx % palette.length] ?? colorAccent;

				const bassDampener = bassAvg > 0 ? smoothBass / bassAvg : 0;
				drawWaveRing(centerX, centerY, radius * 0.85, 4, 30, c1, 60 * bassDampener, true, elapsedSec);
				drawWaveRing(centerX, centerY, radius * 1.95, 30, 100, c2, 80, true, elapsedSec);
				drawWaveRing(centerX, centerY, radius * 2.75, 100, 300, c3, 100, true, elapsedSec);
			} else {
				const idx = colorIndexRef.current;
				const c1 = palette[(idx + 2) % palette.length] ?? colorPrimary;
				const c2 = palette[(idx + 1) % palette.length] ?? colorSecondary;
				const c3 = palette[idx % palette.length] ?? colorAccent;

				drawWaveRing(centerX, centerY, radius * 0.85, 4, 30, c1, 45, false, elapsedSec);
				drawWaveRing(centerX, centerY, radius * 1.95, 30, 100, c2, 55, false, elapsedSec);
				drawWaveRing(centerX, centerY, radius * 2.75, 100, 300, c3, 65, false, elapsedSec);
			}
		};

		const resizeObserver = new ResizeObserver((entries) => {
			for (const entry of entries) {
				const { width, height } = entry.contentRect;
				syncSize(width, height);
				if (prefersReducedMotion) {
					drawStaticRings();
				}
			}
		});
		resizeObserver.observe(container);

		const handleMotionChange = (event: MediaQueryListEvent) => {
			prefersReducedMotion = event.matches;
			if (animationRef.current) {
				cancelAnimationFrame(animationRef.current);
				animationRef.current = undefined;
			}
			draw();
		};

		reducedMotionQuery.addEventListener("change", handleMotionChange);
		if (isPlayingRef.current) {
			audioManager.resume();
		}
		draw();

		return () => {
			resizeObserver.disconnect();
			reducedMotionQuery.removeEventListener("change", handleMotionChange);
			if (animationRef.current) {
				cancelAnimationFrame(animationRef.current);
			}
		};
	}, []);

	return (
		<div className="relative flex h-full min-h-[260px] w-full items-center justify-center overflow-hidden rounded-xl bg-[#06080e] p-4 shadow-inner sm:min-h-[340px]">
			<canvas ref={canvasRef} className="absolute inset-0 h-full w-full object-contain" />
		</div>
	);
};

export default AudioVisualizer;
