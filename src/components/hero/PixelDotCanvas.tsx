import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/components/motion/hover";

export type PixelShape = "square" | "circle" | "cross";
export type PixelInteractiveMode = "glow" | "repel" | "attract" | "text-mask";

export interface PixelDotCanvasProps {
	/** Primary color for Bayer dithered clouds / ambient dots */
	color?: string;
	/** Secondary accent color blended into denser cloud peaks or lit dots */
	secondaryColor?: string;
	/** Cell pitch in CSS pixels (default 8) */
	cellSize?: number;
	/** Dot primitive geometry */
	shape?: PixelShape;
	/** Drift speed multiplier for value-noise clouds (default 1) */
	speed?: number;
	/** Threshold coverage 0..1 controlling how much of the field fills with clouds (default 0.48) */
	coverage?: number;
	/** Base opacity multiplier 0..1 for ambient clouds (default 0.85) */
	density?: number;
	/** Pointer interaction behavior */
	interactiveMode?: PixelInteractiveMode;
	/** Optional oversized wordmark rendered as spring-physics dot matrix (e.g. "EHSAN") */
	wordmarkText?: string;
	/** Color of wordmark dots at rest */
	wordmarkColor?: string;
	/** Accent color of wordmark dots when disturbed/lit by pointer or shockwave */
	wordmarkAccentColor?: string;
	/** Horizontal fill ratio of wordmark inside canvas (0.5..0.95, default 0.86) */
	wordmarkScale?: number;
	/** Vertical center position of wordmark as fraction of height (0..1, default 0.5) */
	wordmarkYOffset?: number;
	/** Render an architectural base dot-grid across the canvas */
	showGrid?: boolean;
	/** Base color for the architectural dot-grid */
	gridColor?: string;
	/** Pointer influence radius in CSS pixels (default 135) */
	pointerRadius?: number;
	/** Element scope for pointer move/click tracking ("parent" | "section" | "window") */
	trackPointerOn?: "parent" | "section" | "window";
	/** Optional callback fired on pointer move with normalized canvas coordinates */
	onPointerCoords?: (coords: { x: number; y: number; active: boolean }) => void;
	/** Optional additional CSS classes */
	className?: string;
}

interface Ripple {
	x: number;
	y: number;
	bornAt: number;
	maxRadius: number;
}

interface SpringDot {
	hx: number;
	hy: number;
	x: number;
	y: number;
	vx: number;
	vy: number;
	heat: number;
}

interface GridDot {
	hx: number;
	hy: number;
	x: number;
	y: number;
	vx: number;
	vy: number;
	heat: number;
}

interface RgbColor {
	r: number;
	g: number;
	b: number;
}

// 4x4 Bayer ordered dithering threshold matrix normalized to [0, 1)
const BAYER_4X4: readonly number[] = [
	0 / 16, 8 / 16, 2 / 16, 10 / 16,
	12 / 16, 4 / 16, 14 / 16, 6 / 16,
	3 / 16, 11 / 16, 1 / 16, 9 / 16,
	15 / 16, 7 / 16, 13 / 16, 5 / 16,
];

function parseHexColor(hex: string): RgbColor {
	const clean = hex.trim().replace(/^#/, "");
	if (clean.length === 3) {
		const r = parseInt(clean[0]! + clean[0]!, 16);
		const g = parseInt(clean[1]! + clean[1]!, 16);
		const b = parseInt(clean[2]! + clean[2]!, 16);
		return {
			r: Number.isNaN(r) ? 35 : r,
			g: Number.isNaN(g) ? 30 : g,
			b: Number.isNaN(b) ? 22 : b,
		};
	}
	if (clean.length >= 6) {
		const r = parseInt(clean.slice(0, 2), 16);
		const g = parseInt(clean.slice(2, 4), 16);
		const b = parseInt(clean.slice(4, 6), 16);
		return {
			r: Number.isNaN(r) ? 35 : r,
			g: Number.isNaN(g) ? 30 : g,
			b: Number.isNaN(b) ? 22 : b,
		};
	}
	return { r: 35, g: 30, b: 22 };
}

function lerpChannel(a: number, b: number, t: number): number {
	return Math.round(a + (b - a) * t);
}

// Fast deterministic 2D hash -> [0, 1]
function hash2(ix: number, iy: number): number {
	const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
	return n - Math.floor(n);
}

// Smooth 2D value noise
function valueNoise(x: number, y: number): number {
	const ix = Math.floor(x);
	const iy = Math.floor(y);
	const fx = x - ix;
	const fy = y - iy;
	const ux = fx * fx * (3 - 2 * fx);
	const uy = fy * fy * (3 - 2 * fy);

	const a = hash2(ix, iy);
	const b = hash2(ix + 1, iy);
	const c = hash2(ix, iy + 1);
	const d = hash2(ix + 1, iy + 1);

	return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

// 3-octave fractional Brownian motion (fast enough for 60fps per-cell evaluation)
function fbm(x: number, y: number): number {
	let value = 0;
	let amp = 0.55;
	let freq = 1;
	for (let i = 0; i < 3; i++) {
		value += amp * valueNoise(x * freq, y * freq);
		freq *= 2.02;
		amp *= 0.48;
	}
	return value;
}

function drawCell(
	ctx: CanvasRenderingContext2D,
	shape: PixelShape,
	cx: number,
	cy: number,
	size: number,
): void {
	if (shape === "square") {
		const half = size * 0.5;
		ctx.fillRect(cx - half, cy - half, size, size);
		return;
	}
	if (shape === "cross") {
		const arm = Math.max(1.5, size * 0.32);
		const half = size * 0.5;
		ctx.fillRect(cx - half, cy - arm * 0.5, size, arm);
		ctx.fillRect(cx - arm * 0.5, cy - half, arm, size);
		return;
	}
	ctx.beginPath();
	ctx.arc(cx, cy, Math.max(1, size * 0.5), 0, Math.PI * 2);
	ctx.fill();
}

function sampleWordmarkDots(
	text: string,
	width: number,
	height: number,
	pitch: number,
	scaleRatio: number,
	yOffsetRatio: number,
): SpringDot[] {
	if (!text || width < 32 || height < 32) return [];

	const offscreen = document.createElement("canvas");
	offscreen.width = Math.max(1, Math.floor(width));
	offscreen.height = Math.max(1, Math.floor(height));
	const octx = offscreen.getContext("2d", { willReadFrequently: true });
	if (!octx) return [];

	const cleanText = text.trim();
	const targetWidth = width * scaleRatio;
	const maxFontHeight = height * 0.82;

	// Measure at reference size then scale to fit cleanly inside target box
	const refSize = 120;
	const fontFamily = '"GeistPixelSquare", "GeistSans", ui-monospace, monospace';
	octx.font = `700 ${refSize}px ${fontFamily}`;
	const measured = octx.measureText(cleanText);
	const refWidth = Math.max(1, measured.width);
	const fittedSize = Math.min(maxFontHeight, (targetWidth / refWidth) * refSize);

	octx.clearRect(0, 0, offscreen.width, offscreen.height);
	octx.fillStyle = "#ffffff";
	octx.font = `700 ${Math.floor(fittedSize)}px ${fontFamily}`;
	octx.textAlign = "center";
	octx.textBaseline = "middle";
	octx.fillText(cleanText, offscreen.width * 0.5, offscreen.height * yOffsetRatio);

	const img = octx.getImageData(0, 0, offscreen.width, offscreen.height).data;
	const dots: SpringDot[] = [];
	const step = Math.max(4, Math.round(pitch));
	const halfStep = step * 0.5;

	for (let y = halfStep; y < offscreen.height; y += step) {
		const py = Math.min(offscreen.height - 1, Math.floor(y));
		const rowOffset = py * offscreen.width;
		for (let x = halfStep; x < offscreen.width; x += step) {
			const px = Math.min(offscreen.width - 1, Math.floor(x));
			const alpha = img[(rowOffset + px) * 4 + 3] ?? 0;
			if (alpha > 110) {
				dots.push({
					hx: x,
					hy: y,
					x,
					y,
					vx: 0,
					vy: 0,
					heat: 0,
				});
			}
		}
	}

	return dots;
}

function buildGridDots(width: number, height: number, pitch: number): GridDot[] {
	const dots: GridDot[] = [];
	const step = Math.max(12, pitch);
	const offsetX = ((width % step) * 0.5) || step * 0.5;
	const offsetY = ((height % step) * 0.5) || step * 0.5;

	for (let y = offsetY; y < height; y += step) {
		for (let x = offsetX; x < width; x += step) {
			dots.push({
				hx: x,
				hy: y,
				x,
				y,
				vx: 0,
				vy: 0,
				heat: 0,
			});
		}
	}
	return dots;
}

export function PixelDotCanvas({
	color = "#231e16",
	secondaryColor,
	cellSize = 8,
	shape = "square",
	speed = 1,
	coverage = 0.48,
	density = 0.85,
	interactiveMode = "glow",
	wordmarkText,
	wordmarkColor,
	wordmarkAccentColor,
	wordmarkScale = 0.86,
	wordmarkYOffset = 0.5,
	showGrid = false,
	gridColor = "#231e16",
	pointerRadius = 135,
	trackPointerOn = "parent",
	onPointerCoords,
	className = "",
}: PixelDotCanvasProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const onPointerCoordsRef = useRef(onPointerCoords);
	onPointerCoordsRef.current = onPointerCoords;

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d", { alpha: true });
		if (!ctx) return;

		const reduced = prefersReducedMotion();
		const primaryRgb = parseHexColor(color);
		const secondaryRgb = parseHexColor(secondaryColor ?? color);
		const wordmarkRgb = parseHexColor(wordmarkColor ?? color);
		const wordmarkAccentRgb = parseHexColor(
			wordmarkAccentColor ?? secondaryColor ?? color,
		);
		const gridRgb = parseHexColor(gridColor);

		let width = 0;
		let height = 0;
		let dpr = 1;
		let isVisible = true;
		let isTabVisible = !document.hidden;
		let rafId: number | null = null;
		let lastFrameTime = performance.now();
		let elapsed = 0;

		let wordmarkDots: SpringDot[] = [];
		let gridDots: GridDot[] = [];
		const ripples: Ripple[] = [];

		const pointer = {
			x: -9999,
			y: -9999,
			active: false,
		};

		const safeCellSize = Math.max(5, Math.min(24, cellSize));

		const rebuildGeometry = () => {
			if (width < 4 || height < 4) return;
			if (wordmarkText) {
				// Scale dot pitch slightly on narrow viewports so wordmark remains crisp
				const responsivePitch = width < 520
					? Math.max(5, Math.round(safeCellSize * 0.72))
					: safeCellSize;
				wordmarkDots = sampleWordmarkDots(
					wordmarkText,
					width,
					height,
					responsivePitch,
					wordmarkScale,
					wordmarkYOffset,
				);
			} else {
				wordmarkDots = [];
			}

			if (showGrid) {
				const gridPitch = width < 520 ? Math.max(18, safeCellSize * 2.4) : Math.max(20, safeCellSize * 2.5);
				gridDots = buildGridDots(width, height, gridPitch);
			} else {
				gridDots = [];
			}
		};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			const nextW = Math.max(1, Math.floor(rect.width));
			const nextH = Math.max(1, Math.floor(rect.height));
			const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

			if (nextW === width && nextH === height && nextDpr === dpr) return;
			width = nextW;
			height = nextH;
			dpr = nextDpr;

			canvas.width = Math.floor(width * dpr);
			canvas.height = Math.floor(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			rebuildGeometry();
			renderFrame(elapsed, 0.016, true);
		};

		const renderFrame = (timeSec: number, dtSec: number, isStatic: boolean) => {
			if (width < 4 || height < 4) return;
			ctx.clearRect(0, 0, width, height);

			const nowMs = performance.now();
			// Prune expired ripples
			for (let i = ripples.length - 1; i >= 0; i--) {
				const r = ripples[i]!;
				if ((nowMs - r.bornAt) * 0.42 > r.maxRadius + 80) {
					ripples.splice(i, 1);
				}
			}

			const step = safeCellSize;
			const cols = Math.ceil(width / step);
			const rows = Math.ceil(height / step);
			const driftX = timeSec * 0.14 * speed;
			const driftY = timeSec * 0.09 * speed;
			const noiseScale = 0.042;
			const radiusSq = pointerRadius * pointerRadius;
			const baseDotSize = Math.max(2, step * 0.68);
			const thresholdBias = 1 - Math.max(0.05, Math.min(0.95, coverage));

			// 1) Layer 1: Bayer 4x4 ordered-dithered drifting pixel clouds
			if (density > 0.01) {
				for (let row = 0; row < rows; row++) {
					const cy = row * step + step * 0.5;
					const by = (row & 3) << 2;

					for (let col = 0; col < cols; col++) {
						const cx = col * step + step * 0.5;
						const bayer = BAYER_4X4[by + (col & 3)] ?? 0;

						let n = fbm(col * noiseScale + driftX, row * noiseScale + driftY);
						let boost = 0;

						// Pointer proximity illumination
						if (pointer.active && !isStatic) {
							const dx = cx - pointer.x;
							const dy = cy - pointer.y;
							const distSq = dx * dx + dy * dy;
							if (distSq < radiusSq) {
								const falloff = 1 - Math.sqrt(distSq) / pointerRadius;
								const smooth = falloff * falloff;
								if (interactiveMode === "glow" || interactiveMode === "attract") {
									boost += smooth * 0.42;
								} else if (interactiveMode === "repel") {
									boost += smooth * 0.25;
								} else {
									boost += smooth * 0.22;
								}
							}
						}

						// Click shockwave ring illumination
						for (let ri = 0; ri < ripples.length; ri++) {
							const rip = ripples[ri]!;
							const waveRadius = (nowMs - rip.bornAt) * 0.42;
							const dx = cx - rip.x;
							const dy = cy - rip.y;
							const dist = Math.sqrt(dx * dx + dy * dy);
							const band = Math.abs(dist - waveRadius);
							if (band < 36) {
								const waveStrength = (1 - band / 36) * Math.max(0, 1 - waveRadius / rip.maxRadius);
								boost += waveStrength * 0.55;
							}
						}

						n = Math.min(1, n + boost);
						const intensity = (n - thresholdBias) / Math.max(0.12, 1 - thresholdBias);
						if (intensity <= bayer * 0.92) continue;

						const mixT = Math.max(0, Math.min(1, (intensity - 0.35) * 1.4 + boost));
						const rr = lerpChannel(primaryRgb.r, secondaryRgb.r, mixT);
						const gg = lerpChannel(primaryRgb.g, secondaryRgb.g, mixT);
						const bb = lerpChannel(primaryRgb.b, secondaryRgb.b, mixT);
						const alpha = Math.min(1, (0.28 + intensity * 0.72) * density + boost * 0.35);

						ctx.fillStyle = `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
						const cellDim = baseDotSize * (0.72 + Math.min(0.45, boost * 0.65));
						drawCell(ctx, shape, cx, cy, cellDim);
					}
				}
			}

			// 2) Layer 2: Optional architectural repulsion dot-grid (Blueprint Variant 4)
			if (showGrid && gridDots.length > 0) {
				const stiffness = 140;
				const damping = 12;
				const clampedDt = Math.min(0.033, Math.max(0.004, dtSec));

				for (let i = 0; i < gridDots.length; i++) {
					const dot = gridDots[i]!;

					if (!isStatic) {
						let fx = (dot.hx - dot.x) * stiffness;
						let fy = (dot.hy - dot.y) * stiffness;
						let targetHeat = 0;

						if (pointer.active) {
							const dx = dot.x - pointer.x;
							const dy = dot.y - pointer.y;
							const distSq = dx * dx + dy * dy;
							if (distSq < radiusSq && distSq > 0.01) {
								const dist = Math.sqrt(distSq);
								const norm = 1 - dist / pointerRadius;
								const force = norm * norm * 1650;
								const dir = interactiveMode === "attract" ? -1 : 1;
								fx += (dx / dist) * force * dir;
								fy += (dy / dist) * force * dir;
								targetHeat = Math.max(targetHeat, norm);
							}
						}

						for (let ri = 0; ri < ripples.length; ri++) {
							const rip = ripples[ri]!;
							const waveRadius = (nowMs - rip.bornAt) * 0.42;
							const dx = dot.x - rip.x;
							const dy = dot.y - rip.y;
							const dist = Math.sqrt(dx * dx + dy * dy);
							const band = Math.abs(dist - waveRadius);
							if (band < 44 && dist > 0.01) {
								const s = (1 - band / 44) * Math.max(0, 1 - waveRadius / rip.maxRadius);
								fx += (dx / dist) * s * 2200;
								fy += (dy / dist) * s * 2200;
								targetHeat = Math.max(targetHeat, s);
							}
						}

						dot.vx = (dot.vx + fx * clampedDt) * Math.exp(-damping * clampedDt);
						dot.vy = (dot.vy + fy * clampedDt) * Math.exp(-damping * clampedDt);
						dot.x += dot.vx * clampedDt;
						dot.y += dot.vy * clampedDt;
						dot.heat += (targetHeat - dot.heat) * Math.min(1, clampedDt * 12);
					}

					const rr = lerpChannel(gridRgb.r, secondaryRgb.r, dot.heat);
					const gg = lerpChannel(gridRgb.g, secondaryRgb.g, dot.heat);
					const bb = lerpChannel(gridRgb.b, secondaryRgb.b, dot.heat);
					const alpha = 0.24 + dot.heat * 0.72;
					const size = 2.6 + dot.heat * 3.4;

					ctx.fillStyle = `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
					drawCell(ctx, shape, dot.x, dot.y, size);
				}
			}

			// 3) Layer 3: Interactive Spring-Physics Wordmark Dot Matrix ("EHSAN")
			if (wordmarkDots.length > 0) {
				const stiffness = 175;
				const damping = 11.5;
				const clampedDt = Math.min(0.033, Math.max(0.004, dtSec));
				const responsivePitch = width < 520
					? Math.max(5, Math.round(safeCellSize * 0.72))
					: safeCellSize;
				const dotRestSize = Math.max(3, responsivePitch * 0.76);
				const wmRadius = pointerRadius * 1.08;
				const wmRadiusSq = wmRadius * wmRadius;

				for (let i = 0; i < wordmarkDots.length; i++) {
					const dot = wordmarkDots[i]!;

					if (!isStatic) {
						let fx = (dot.hx - dot.x) * stiffness;
						let fy = (dot.hy - dot.y) * stiffness;
						let targetHeat = 0;

						if (pointer.active) {
							const dx = dot.x - pointer.x;
							const dy = dot.y - pointer.y;
							const distSq = dx * dx + dy * dy;
							if (distSq < wmRadiusSq && distSq > 0.01) {
								const dist = Math.sqrt(distSq);
								const norm = 1 - dist / wmRadius;
								const force = norm * norm * 2800;
								const dir = interactiveMode === "attract" ? -0.65 : 1;
								fx += (dx / dist) * force * dir;
								fy += (dy / dist) * force * dir;
								targetHeat = Math.max(targetHeat, norm);
							}
						}

						for (let ri = 0; ri < ripples.length; ri++) {
							const rip = ripples[ri]!;
							const waveRadius = (nowMs - rip.bornAt) * 0.44;
							const dx = dot.x - rip.x;
							const dy = dot.y - rip.y;
							const dist = Math.sqrt(dx * dx + dy * dy);
							const band = Math.abs(dist - waveRadius);
							if (band < 48 && dist > 0.01) {
								const s = (1 - band / 48) * Math.max(0, 1 - waveRadius / rip.maxRadius);
								fx += (dx / dist) * s * 3600;
								fy += (dy / dist) * s * 3600;
								targetHeat = Math.max(targetHeat, s);
							}
						}

						dot.vx = (dot.vx + fx * clampedDt) * Math.exp(-damping * clampedDt);
						dot.vy = (dot.vy + fy * clampedDt) * Math.exp(-damping * clampedDt);
						dot.x += dot.vx * clampedDt;
						dot.y += dot.vy * clampedDt;

						const disp = Math.hypot(dot.x - dot.hx, dot.y - dot.hy);
						const dispHeat = Math.min(1, disp / 26);
						dot.heat += (Math.max(targetHeat, dispHeat) - dot.heat) * Math.min(1, clampedDt * 14);
					}

					const rr = lerpChannel(wordmarkRgb.r, wordmarkAccentRgb.r, dot.heat);
					const gg = lerpChannel(wordmarkRgb.g, wordmarkAccentRgb.g, dot.heat);
					const bb = lerpChannel(wordmarkRgb.b, wordmarkAccentRgb.b, dot.heat);
					const size = dotRestSize * (1 + dot.heat * 0.24);

					ctx.fillStyle = `rgb(${rr},${gg},${bb})`;
					drawCell(ctx, shape, dot.x, dot.y, size);
				}
			}
		};

		const tick = (now: number) => {
			if (!isVisible || !isTabVisible || reduced) {
				rafId = null;
				return;
			}
			const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
			lastFrameTime = now;
			elapsed += dt;

			renderFrame(elapsed, dt, false);
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = () => {
			if (reduced || !isVisible || !isTabVisible || rafId !== null) return;
			lastFrameTime = performance.now();
			rafId = window.requestAnimationFrame(tick);
		};

		const stopLoop = () => {
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
		};

		const onPointerMove = (e: PointerEvent) => {
			const rect = canvas.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
			pointer.x = x;
			pointer.y = y;
			pointer.active = inside;
			onPointerCoordsRef.current?.({
				x: Math.round(Math.max(0, Math.min(rect.width, x))),
				y: Math.round(Math.max(0, Math.min(rect.height, y))),
				active: inside,
			});
		};

		const onPointerLeave = () => {
			pointer.active = false;
			pointer.x = -9999;
			pointer.y = -9999;
			onPointerCoordsRef.current?.({ x: 0, y: 0, active: false });
		};

		const onPointerDown = (e: PointerEvent) => {
			if (reduced) return;
			const rect = canvas.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

			ripples.push({
				x,
				y,
				bornAt: performance.now(),
				maxRadius: Math.hypot(rect.width, rect.height) * 0.72,
			});
			if (ripples.length > 5) {
				ripples.shift();
			}
		};

		const onVisibilityChange = () => {
			isTabVisible = !document.hidden;
			if (isTabVisible) {
				startLoop();
			} else {
				stopLoop();
			}
		};

		const resizeObserver = new ResizeObserver(() => {
			resize();
		});
		resizeObserver.observe(canvas);

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (!entry) return;
				isVisible = entry.isIntersecting;
				if (isVisible) {
					startLoop();
				} else {
					stopLoop();
				}
			},
			{ threshold: 0.02 },
		);
		intersectionObserver.observe(canvas);

		// Resolve pointer listener scope so layered hero overlays (text, Island SVG) still drive the canvas
		const eventTarget: EventTarget =
			trackPointerOn === "window"
				? window
				: trackPointerOn === "section"
					? (canvas.closest("section") ?? canvas.parentElement ?? canvas)
					: (canvas.parentElement ?? canvas);

		eventTarget.addEventListener("pointermove", onPointerMove as EventListener, { passive: true });
		eventTarget.addEventListener("pointerleave", onPointerLeave as EventListener, { passive: true });
		eventTarget.addEventListener("pointercancel", onPointerLeave as EventListener, { passive: true });
		eventTarget.addEventListener("pointerdown", onPointerDown as EventListener, { passive: true });
		document.addEventListener("visibilitychange", onVisibilityChange);

		// Re-sample wordmark once custom GeistPixelSquare font finishes loading
		let cancelled = false;
		if (wordmarkText && "fonts" in document) {
			void document.fonts.ready.then(() => {
				if (cancelled) return;
				rebuildGeometry();
				if (reduced) {
					renderFrame(0, 0.016, true);
				}
			});
		}

		resize();
		if (reduced) {
			renderFrame(0, 0.016, true);
		} else {
			startLoop();
		}

		return () => {
			cancelled = true;
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			eventTarget.removeEventListener("pointermove", onPointerMove as EventListener);
			eventTarget.removeEventListener("pointerleave", onPointerLeave as EventListener);
			eventTarget.removeEventListener("pointercancel", onPointerLeave as EventListener);
			eventTarget.removeEventListener("pointerdown", onPointerDown as EventListener);
			document.removeEventListener("visibilitychange", onVisibilityChange);
		};
	}, [
		color,
		secondaryColor,
		cellSize,
		shape,
		speed,
		coverage,
		density,
		interactiveMode,
		wordmarkText,
		wordmarkColor,
		wordmarkAccentColor,
		wordmarkScale,
		wordmarkYOffset,
		showGrid,
		gridColor,
		pointerRadius,
		trackPointerOn,
	]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className={`block h-full w-full ${className}`}
		/>
	);
}
