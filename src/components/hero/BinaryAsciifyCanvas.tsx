import { useEffect, useRef } from "react";

export interface BinaryAsciifyCanvasProps {
	/** Grid cell pitch in CSS pixels (default 18) */
	cellSize?: number;
	/** Hot core color at cursor & ripple peak (default #ecfff4 bright mint) */
	coreColor?: string;
	/** Mid-trail smoke color (default var(--mint) / #93d3b0) */
	midColor?: string;
	/** Cool dissipating edge color (default #163d2c deep mint-ink) */
	edgeColor?: string;
	/** Cursor brush radius in CSS pixels (default 72) */
	brushRadius?: number;
	/** Upward smoke drift speed in cells/sec (default 2.4) */
	driftSpeed?: number;
	/** Element scope for pointer tracking ("section" | "parent" | "window") */
	trackPointerOn?: "section" | "parent" | "window";
	/** Optional additional CSS classes */
	className?: string;
}

interface RgbColor {
	r: number;
	g: number;
	b: number;
}

interface Ripple {
	x: number;
	y: number;
	bornAt: number;
	maxRadius: number;
}

interface GridField {
	cols: number;
	rows: number;
	energy: Float32Array;
	nextEnergy: Float32Array;
	bits: Uint8Array;
	flipTimer: Float32Array;
}

const FONT_STACK =
	'"GeistMono", "GeistPixelSquare", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
const ENERGY_EPSILON = 0.018;
const RIPPLE_SPEED_PX_PER_MS = 0.48;
const RIPPLE_BAND_PX = 42;
const MAX_RIPPLES = 5;
const IDLE_FRAME_INTERVAL_MS = 1000 / 30;
const POINTER_ACTIVE_WINDOW_MS = 450;

function parseHexColor(hex: string, fallback: RgbColor): RgbColor {
	const clean = hex.trim().replace(/^#/, "");
	if (clean.length === 3) {
		const c0 = clean.charAt(0);
		const c1 = clean.charAt(1);
		const c2 = clean.charAt(2);
		const r = Number.parseInt(c0 + c0, 16);
		const g = Number.parseInt(c1 + c1, 16);
		const b = Number.parseInt(c2 + c2, 16);
		if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
			return { r, g, b };
		}
		return fallback;
	}
	if (clean.length >= 6) {
		const r = Number.parseInt(clean.slice(0, 2), 16);
		const g = Number.parseInt(clean.slice(2, 4), 16);
		const b = Number.parseInt(clean.slice(4, 6), 16);
		if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
			return { r, g, b };
		}
	}
	return fallback;
}

function resolveCssColor(value: string, el: HTMLElement, fallback: RgbColor): RgbColor {
	let raw = value.trim();
	const varMatch = /^var\(\s*(--[^,\s)]+)(?:\s*,\s*([^)]+))?\s*\)$/.exec(raw);
	if (varMatch) {
		const tokenName = varMatch[1] ?? "";
		const computed = window.getComputedStyle(el).getPropertyValue(tokenName).trim();
		raw = computed || (varMatch[2]?.trim() ?? "");
	}
	if (!raw) return fallback;
	if (raw.startsWith("#")) {
		return parseHexColor(raw, fallback);
	}
	const probe = document.createElement("canvas");
	probe.width = 1;
	probe.height = 1;
	const pctx = probe.getContext("2d", { willReadFrequently: true });
	if (!pctx) return fallback;
	pctx.fillStyle = raw;
	pctx.fillRect(0, 0, 1, 1);
	const data = pctx.getImageData(0, 0, 1, 1).data;
	if ((data[3] ?? 0) === 0) return fallback;
	return { r: data[0] ?? fallback.r, g: data[1] ?? fallback.g, b: data[2] ?? fallback.b };
}

function buildFillStyleLut(edge: RgbColor, mid: RgbColor, core: RgbColor): string[] {
	const lut = new Array<string>(256);
	const midStop = 0.62;
	for (let i = 0; i < 256; i++) {
		const t = i / 255;
		let r: number;
		let g: number;
		let b: number;
		if (t < midStop) {
			const k = t / midStop;
			r = edge.r + (mid.r - edge.r) * k;
			g = edge.g + (mid.g - edge.g) * k;
			b = edge.b + (mid.b - edge.b) * k;
		} else {
			const k = (t - midStop) / (1 - midStop);
			r = mid.r + (core.r - mid.r) * k;
			g = mid.g + (core.g - mid.g) * k;
			b = mid.b + (core.b - mid.b) * k;
		}
		const alpha = Math.min(0.82, Math.pow(t, 0.72) * 0.82);
		lut[i] = `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${alpha.toFixed(3)})`;
	}
	return lut;
}

function createField(cols: number, rows: number): GridField {
	const total = Math.max(1, cols * rows);
	const bits = new Uint8Array(total);
	const flipTimer = new Float32Array(total);
	for (let i = 0; i < total; i++) {
		bits[i] = ((i * 2654435761) >>> 24) & 1;
		flipTimer[i] = ((i * 1103515245 + 12345) & 0xff) / 255;
	}
	return {
		cols,
		rows,
		energy: new Float32Array(total),
		nextEnergy: new Float32Array(total),
		bits,
		flipTimer,
	};
}

function sampleEnergyBilinear(field: GridField, fx: number, fy: number): number {
	const { cols, rows, energy } = field;
	if (fx < 0 || fy < 0 || fx >= cols - 1 || fy >= rows - 1) {
		const cx = Math.max(0, Math.min(cols - 1, Math.round(fx)));
		const cy = Math.max(0, Math.min(rows - 1, Math.round(fy)));
		return energy[cy * cols + cx] ?? 0;
	}
	const x0 = Math.floor(fx);
	const y0 = Math.floor(fy);
	const tx = fx - x0;
	const ty = fy - y0;
	const row0 = y0 * cols;
	const row1 = (y0 + 1) * cols;

	const v00 = energy[row0 + x0] ?? 0;
	const v10 = energy[row0 + x0 + 1] ?? 0;
	const v01 = energy[row1 + x0] ?? 0;
	const v11 = energy[row1 + x0 + 1] ?? 0;

	const top = v00 + (v10 - v00) * tx;
	const bot = v01 + (v11 - v01) * tx;
	return top + (bot - top) * ty;
}

export function BinaryAsciifyCanvas({
	cellSize = 18,
	coreColor = "#ecfff4",
	midColor = "var(--mint)",
	edgeColor = "#163d2c",
	brushRadius = 72,
	driftSpeed = 2.4,
	trackPointerOn = "section",
	className = "",
}: BinaryAsciifyCanvasProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const motion = document.documentElement.dataset.motion;
		const reduced = motion === "reduced" ||
			(motion !== "full" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
		if (reduced) return;

		const eventTarget =
			trackPointerOn === "window"
				? window
				: trackPointerOn === "section"
					? (canvas.closest("section") ?? canvas.parentElement ?? canvas)
					: (canvas.parentElement ?? canvas);
		let disposeCanvas: (() => void) | undefined;
		const activate: EventListener = (event) => {
			if (!(event instanceof PointerEvent)) return;
			const rect = canvas.getBoundingClientRect();
			if (event.clientX < rect.left || event.clientX > rect.right ||
				event.clientY < rect.top || event.clientY > rect.bottom) return;
			eventTarget.removeEventListener("pointermove", activate);
			disposeCanvas = initialize(event);
		};
		const cleanup = () => {
			eventTarget.removeEventListener("pointermove", activate);
			document.removeEventListener("astro:before-swap", cleanup);
			disposeCanvas?.();
		};

		eventTarget.addEventListener("pointermove", activate, { passive: true });
		document.addEventListener("astro:before-swap", cleanup);
		return cleanup;

		function initialize(initialEvent: PointerEvent) {
			if (!canvas) return;
			const ctx = canvas.getContext("2d", { alpha: true });
			if (!ctx) return;

			const safeCell = Math.max(12, Math.min(32, cellSize));
			const safeRadius = Math.max(28, Math.min(180, brushRadius));
			const fillStyleLut = buildFillStyleLut(
				resolveCssColor(edgeColor, canvas, { r: 22, g: 61, b: 44 }),
				resolveCssColor(midColor, canvas, { r: 147, g: 211, b: 176 }),
				resolveCssColor(coreColor, canvas, { r: 236, g: 255, b: 244 }),
			);

			let width = 0;
			let height = 0;
			let dpr = 1;
			let field: ReturnType<typeof createField>;
			let isVisible = true;
			let isTabVisible = !document.hidden;
			let hasActiveEnergy = false;
			let isInitialized = false;
			let isDisposed = false;
			let rafId: number | null = null;
			let lastFrameTime = performance.now();
			let lastPointerMoveAt = 0;
			let elapsed = 0;
			let cachedRect: DOMRect | null = null;
			let rectDirty = true;

			const ripples: Ripple[] = [];
			const pointer = {
				x: -9999,
				y: -9999,
				prevX: -9999,
				prevY: -9999,
				active: false,
			};

			const getCanvasRect = (): DOMRect => {
				if (!cachedRect || rectDirty) {
					cachedRect = canvas.getBoundingClientRect();
					rectDirty = false;
				}
				return cachedRect;
			};

			const markRectDirty = () => {
				rectDirty = true;
			};

			const injectBrush = (px: number, py: number, strength: number) => {
				const { cols, rows, energy, bits } = field;
				if (cols <= 0 || rows <= 0) return;

				const minCol = Math.max(0, Math.floor((px - safeRadius) / safeCell));
				const maxCol = Math.min(cols - 1, Math.ceil((px + safeRadius) / safeCell));
				const minRow = Math.max(0, Math.floor((py - safeRadius) / safeCell));
				const maxRow = Math.min(rows - 1, Math.ceil((py + safeRadius) / safeCell));
				const radiusSq = safeRadius * safeRadius;

				for (let r = minRow; r <= maxRow; r++) {
					const cy = r * safeCell + safeCell * 0.5;
					const dy = cy - py;
					const dySq = dy * dy;
					const rowOffset = r * cols;

					for (let c = minCol; c <= maxCol; c++) {
						const cx = c * safeCell + safeCell * 0.5;
						const dx = cx - px;
						const distSq = dx * dx + dySq;
						if (distSq >= radiusSq) continue;

						const falloff = 1 - Math.sqrt(distSq) / safeRadius;
						const boost = falloff * falloff * strength;
						const idx = rowOffset + c;
						const current = energy[idx] ?? 0;
						energy[idx] = Math.min(1, current + boost);

						if (falloff > 0.55 && Math.random() < 0.28) {
							bits[idx] = (bits[idx] ?? 0) ^ 1;
						}
					}
				}
				hasActiveEnergy = true;
			};

			const stopLoop = () => {
				if (rafId !== null) {
					window.cancelAnimationFrame(rafId);
					rafId = null;
				}
			};

			const startLoop = () => {
				if (isDisposed || !isInitialized || !isVisible || !isTabVisible || rafId !== null) return;
				lastFrameTime = performance.now();
				rafId = window.requestAnimationFrame(tick);
			};

			const resize = () => {
				const rect = canvas.getBoundingClientRect();
				cachedRect = rect;
				rectDirty = false;
				const nextW = Math.max(1, Math.floor(rect.width));
				const nextH = Math.max(1, Math.floor(rect.height));
				const nextDpr = Math.min(window.devicePixelRatio || 1, 1.5);

				if (nextW === width && nextH === height && nextDpr === dpr) return;
				width = nextW;
				height = nextH;
				dpr = nextDpr;

				canvas.width = Math.floor(width * dpr);
				canvas.height = Math.floor(height * dpr);
				ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

				const cols = Math.max(1, Math.ceil(width / safeCell));
				const rows = Math.max(1, Math.ceil(height / safeCell));
				field = createField(cols, rows);
				hasActiveEnergy = false;
				ctx.clearRect(0, 0, width, height);
			};

			const tick = (now: number) => {
				if (isDisposed || !isVisible || !isTabVisible) {
					rafId = null;
					return;
				}

				const pointerRecentlyActive =
					ripples.length > 0 || (pointer.active && now - lastPointerMoveAt < POINTER_ACTIVE_WINDOW_MS);
				const minInterval = pointerRecentlyActive ? 0 : IDLE_FRAME_INTERVAL_MS;
				const deltaMs = now - lastFrameTime;

				if (deltaMs < minInterval) {
					rafId = window.requestAnimationFrame(tick);
					return;
				}

				const dt = Math.min(0.05, Math.max(0.004, deltaMs / 1000));
				lastFrameTime = now;
				elapsed += dt;

				for (let i = ripples.length - 1; i >= 0; i--) {
					const rip = ripples[i];
					if (!rip) continue;
					if ((now - rip.bornAt) * RIPPLE_SPEED_PX_PER_MS > rip.maxRadius + RIPPLE_BAND_PX) {
						ripples.splice(i, 1);
					}
				}

				const { cols, rows, energy, nextEnergy, bits, flipTimer } = field;
				const riseCells = driftSpeed * dt;
				const decay = Math.exp(-1.55 * dt);
				let maxEnergy = 0;

				// Semi-Lagrangian upward smoke advection with gentle sinusoidal curl & lateral diffusion
				for (let r = 0; r < rows; r++) {
					const rowOffset = r * cols;
					for (let c = 0; c < cols; c++) {
						const idx = rowOffset + c;
						const curlX = Math.sin(elapsed * 1.45 + r * 0.24 + c * 0.14) * 0.42 * driftSpeed * dt;
						const srcX = c - curlX;
						const srcY = r + riseCells;

						let advected = srcY < rows ? sampleEnergyBilinear(field, srcX, srcY) : 0;

						const left = c > 0 ? (energy[idx - 1] ?? 0) : 0;
						const right = c + 1 < cols ? (energy[idx + 1] ?? 0) : 0;
						const below = r + 1 < rows ? (energy[idx + cols] ?? 0) : 0;
						advected = advected * 0.78 + (left + right + below) * 0.073;

						let nextVal = advected * decay;

						if (ripples.length > 0) {
							const cx = c * safeCell + safeCell * 0.5;
							const cy = r * safeCell + safeCell * 0.5;
							for (let ri = 0; ri < ripples.length; ri++) {
								const rip = ripples[ri];
								if (!rip) continue;
								const waveRadius = (now - rip.bornAt) * RIPPLE_SPEED_PX_PER_MS;
								const dist = Math.hypot(cx - rip.x, cy - rip.y);
								const band = Math.abs(dist - waveRadius);
								if (band < RIPPLE_BAND_PX) {
									const ringFade = Math.max(0, 1 - waveRadius / rip.maxRadius);
									const strength = (1 - band / RIPPLE_BAND_PX) * ringFade;
									const boosted = Math.min(1, nextVal + strength * 0.72);
									if (strength > 0.22 && Math.random() < 0.35) {
										bits[idx] = (bits[idx] ?? 0) ^ 1;
									}
									nextVal = boosted;
								}
							}
						}

						if (nextVal < ENERGY_EPSILON * 0.5) {
							nextVal = 0;
						} else {
							const nextTimer = (flipTimer[idx] ?? 0) - dt * (1.2 + nextVal * 5.5);
							if (nextTimer <= 0) {
								bits[idx] = (bits[idx] ?? 0) ^ 1;
								flipTimer[idx] = 0.28 + Math.random() * 0.55;
							} else {
								flipTimer[idx] = nextTimer;
							}
							if (nextVal > maxEnergy) {
								maxEnergy = nextVal;
							}
						}

						nextEnergy[idx] = nextVal;
					}
				}

				field.energy = nextEnergy;
				field.nextEnergy = energy;
				hasActiveEnergy = maxEnergy >= ENERGY_EPSILON;

				ctx.clearRect(0, 0, width, height);
				if (hasActiveEnergy) {
					const fontSize = Math.max(10, Math.round(safeCell * 0.72));
					ctx.font = `600 ${fontSize}px ${FONT_STACK}`;
					ctx.textAlign = "center";
					ctx.textBaseline = "middle";

					const activeEnergy = field.energy;
					let lastFillStyle = "";
					for (let r = 0; r < rows; r++) {
						const cy = r * safeCell + safeCell * 0.5;
						const rowOffset = r * cols;
						for (let c = 0; c < cols; c++) {
							const idx = rowOffset + c;
							const e = activeEnergy[idx] ?? 0;
							if (e < ENERGY_EPSILON) continue;

							const lutIdx = Math.min(255, Math.max(0, Math.round(e * 255)));
							const fill = fillStyleLut[lutIdx]!;
							if (fill !== lastFillStyle) {
								ctx.fillStyle = fill;
								lastFillStyle = fill;
							}
							const cx = c * safeCell + safeCell * 0.5;
							ctx.fillText(bits[idx] === 1 ? "1" : "0", cx, cy);
						}
					}
				}

				if (!hasActiveEnergy && ripples.length === 0) {
					rafId = null;
					return;
				}

				rafId = window.requestAnimationFrame(tick);
			};

			const onPointerMove = (e: PointerEvent) => {
				const rect = getCanvasRect();
				const x = e.clientX - rect.left;
				const y = e.clientY - rect.top;
				const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

				if (!inside) {
					pointer.active = false;
					return;
				}

				lastPointerMoveAt = performance.now();
				if (pointer.active) {
					const dx = x - pointer.prevX;
					const dy = y - pointer.prevY;
					const dist = Math.hypot(dx, dy);
					const stepPx = Math.max(8, safeCell * 0.65);
					const steps = Math.min(12, Math.max(1, Math.ceil(dist / stepPx)));
					for (let s = 1; s <= steps; s++) {
						const t = s / steps;
						injectBrush(pointer.prevX + dx * t, pointer.prevY + dy * t, 0.42);
					}
				} else {
					injectBrush(x, y, 0.62);
				}

				pointer.prevX = x;
				pointer.prevY = y;
				pointer.x = x;
				pointer.y = y;
				pointer.active = true;
				startLoop();
			};

			const onPointerLeave = () => {
				pointer.active = false;
				pointer.x = -9999;
				pointer.y = -9999;
			};

			const onPointerDown = (e: PointerEvent) => {
				const rect = getCanvasRect();
				const x = e.clientX - rect.left;
				const y = e.clientY - rect.top;
				if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

				lastPointerMoveAt = performance.now();
				injectBrush(x, y, 0.85);
				ripples.push({
					x,
					y,
					bornAt: lastPointerMoveAt,
					maxRadius: Math.hypot(rect.width, rect.height) * 0.68,
				});
				if (ripples.length > MAX_RIPPLES) {
					ripples.shift();
				}
				startLoop();
			};

			const onVisibilityChange = () => {
				isTabVisible = !document.hidden;
				if (!isTabVisible) {
					stopLoop();
				} else if (hasActiveEnergy || ripples.length > 0) {
					startLoop();
				}
			};

			let resizeObserver: ResizeObserver | null = null;
			let intersectionObserver: IntersectionObserver | null = null;

			const cleanup = () => {
				if (isDisposed) return;
				isDisposed = true;
				stopLoop();
				resizeObserver?.disconnect();
				intersectionObserver?.disconnect();
				eventTarget.removeEventListener("pointermove", onPointerMove as EventListener);
				eventTarget.removeEventListener("pointerleave", onPointerLeave as EventListener);
				eventTarget.removeEventListener("pointercancel", onPointerLeave as EventListener);
				eventTarget.removeEventListener("pointerdown", onPointerDown as EventListener);
				window.removeEventListener("scroll", markRectDirty);
				document.removeEventListener("visibilitychange", onVisibilityChange);
			};

			const initCanvas = () => {
				isInitialized = true;

				resizeObserver = new ResizeObserver(() => {
					resize();
				});
				resizeObserver.observe(canvas);

				intersectionObserver = new IntersectionObserver(
					(entries) => {
						const entry = entries[0];
						if (!entry) return;
						isVisible = entry.isIntersecting;
						if (!isVisible) {
							stopLoop();
						} else if (hasActiveEnergy || ripples.length > 0) {
							startLoop();
						}
					},
					{ threshold: 0.02 },
				);
				intersectionObserver.observe(canvas);

				eventTarget.addEventListener("pointermove", onPointerMove as EventListener, { passive: true });
				eventTarget.addEventListener("pointerleave", onPointerLeave as EventListener, { passive: true });
				eventTarget.addEventListener("pointercancel", onPointerLeave as EventListener, { passive: true });
				eventTarget.addEventListener("pointerdown", onPointerDown as EventListener, { passive: true });
				window.addEventListener("scroll", markRectDirty, { passive: true });
				document.addEventListener("visibilitychange", onVisibilityChange);

				resize();
			};

			initCanvas();
			onPointerMove(initialEvent);
			return cleanup;
		}
	}, [cellSize, coreColor, midColor, edgeColor, brushRadius, driftSpeed, trackPointerOn]);

	return (
		<canvas
			width={0}
			height={0}
			ref={canvasRef}
			aria-hidden="true"
			className={`pointer-events-none block h-full w-full ${className}`}
		/>
	);
}
