import { useEffect, useRef } from "react";

export interface CryoHeroBackgroundSwitcherProps {
	className?: string;
	maxDpr?: number;
}

interface PointerTracker {
	x: number;
	y: number;
	tx: number;
	ty: number;
	active: boolean;
	strength: number;
}

interface Point2D {
	x: number;
	y: number;
}

type ShardKind = "polygon" | "diamond";

interface IceShard {
	kind: ShardKind;
	x: number;
	y: number;
	vx: number;
	vy: number;
	angle: number;
	spin: number;
	radius: number;
	depth: number;
	vertices: Point2D[];
	innerVertices: Point2D[];
	apex: Point2D;
	glintPhase: number;
}

const REDUCED_MOTION_TIME = 5.4;

function seededHash(n: number): number {
	const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
	return s - Math.floor(s);
}

function wrapCoord(value: number, span: number, pad: number): number {
	const range = span + pad * 2;
	return ((((value + pad) % range) + range) % range) - pad;
}

function drawGlacialHalo(
	ctx: CanvasRenderingContext2D,
	width: number,
	height: number
): void {
	// Transparent over the continuous page gradient; soft radial glow fades to 0 well before the bottom edge
	const haloRadius = Math.min(width * 0.72, height * 0.56);
	const halo = ctx.createRadialGradient(
		width * 0.5,
		height * 0.4,
		0,
		width * 0.5,
		height * 0.4,
		haloRadius
	);
	halo.addColorStop(0, "rgba(56, 189, 248, 0.11)");
	halo.addColorStop(0.55, "rgba(14, 116, 178, 0.04)");
	halo.addColorStop(1, "rgba(4, 16, 33, 0)");
	ctx.fillStyle = halo;
	ctx.fillRect(0, 0, width, height);
}

function createIceShards(width: number, height: number): IceShard[] {
	const count = width < 640 ? 18 : 30;
	const shards: IceShard[] = [];

	for (let i = 0; i < count; i++) {
		const depth = 0.22 + seededHash(i * 4.7 + 1.1) * 0.78;
		const isDiamond = i % 2 === 0;
		const radius = (22 + seededHash(i * 9.3 + 2.4) * 46) * depth;
		const vertices: Point2D[] = [];
		const innerVertices: Point2D[] = [];

		if (isDiamond) {
			// Crisp 4-point elongated geometric diamond-cut crystal
			const lenY = radius * (1.16 + seededHash(i * 11.3 + 0.5) * 0.42);
			const lenX = radius * (0.44 + seededHash(i * 17.9 + 1.4) * 0.28);
			const tableScale = 0.4 + seededHash(i * 21.1 + 0.9) * 0.14;

			vertices.push(
				{ x: 0, y: -lenY },
				{ x: lenX, y: 0 },
				{ x: 0, y: lenY },
				{ x: -lenX, y: 0 }
			);
			innerVertices.push(
				{ x: 0, y: -lenY * tableScale },
				{ x: lenX * tableScale, y: 0 },
				{ x: 0, y: lenY * tableScale },
				{ x: -lenX * tableScale, y: 0 }
			);
		} else {
			const sides = 5 + (i % 3);
			for (let s = 0; s < sides; s++) {
				const baseAngle = (s / sides) * Math.PI * 2;
				const jitterAngle = baseAngle + (seededHash(i * 23 + s * 7.1) - 0.5) * 0.34;
				const rad = radius * (0.68 + seededHash(i * 19 + s * 13.7) * 0.44);
				vertices.push({
					x: Math.cos(jitterAngle) * rad,
					y: Math.sin(jitterAngle) * rad,
				});
			}
		}

		shards.push({
			kind: isDiamond ? "diamond" : "polygon",
			x: seededHash(i * 13.1 + 0.3) * width,
			y: seededHash(i * 29.7 + 0.8) * height,
			vx: (seededHash(i * 3.9) - 0.38) * 14 * depth,
			vy: (seededHash(i * 6.3) - 0.5) * 9 * depth,
			angle: isDiamond
				? (seededHash(i * 8.1) - 0.5) * 0.9
				: seededHash(i * 8.1) * Math.PI * 2,
			spin: (seededHash(i * 15.7) - 0.5) * (isDiamond ? 0.11 : 0.16),
			radius,
			depth,
			vertices,
			innerVertices,
			apex: {
				x: (seededHash(i * 31.1) - 0.5) * radius * 0.36,
				y: (seededHash(i * 37.3) - 0.5) * radius * 0.36,
			},
			glintPhase: seededHash(i * 41.9) * Math.PI * 2,
		});
	}

	shards.sort((a, b) => a.depth - b.depth);
	return shards;
}

function tracePolygon(ctx: CanvasRenderingContext2D, pts: Point2D[]): void {
	ctx.beginPath();
	for (let k = 0; k < pts.length; k++) {
		const v = pts[k];
		if (!v) continue;
		if (k === 0) ctx.moveTo(v.x, v.y);
		else ctx.lineTo(v.x, v.y);
	}
	ctx.closePath();
}

function renderIceShards(
	ctx: CanvasRenderingContext2D,
	width: number,
	height: number,
	time: number,
	dt: number,
	animate: boolean,
	scrollY: number,
	pointer: PointerTracker,
	shards: IceShard[]
): void {
	ctx.clearRect(0, 0, width, height);
	drawGlacialHalo(ctx, width, height);

	const px = pointer.x;
	const py = pointer.y;
	const pStr = pointer.strength;

	for (let i = 0; i < shards.length; i++) {
		const s = shards[i];
		if (!s) continue;

		// Strong depth-layered scroll parallax: near shards sweep ~10x faster than deep background shards
		const parallaxSpeed = 0.08 + Math.pow(s.depth, 1.85) * 1.14;
		const parallaxOffsetY = animate ? -scrollY * parallaxSpeed : 0;
		const parallaxTilt = animate ? scrollY * 0.00038 * s.depth : 0;
		const pad = s.radius * 1.65 + 48;

		if (animate) {
			s.x += (s.vx + Math.sin(time * 0.4 + s.glintPhase) * 4 * s.depth) * dt;
			s.y += (s.vy + Math.cos(time * 0.35 + s.glintPhase) * 3.5 * s.depth) * dt;
			s.angle += s.spin * dt;

			const screenY = wrapCoord(s.y + parallaxOffsetY, height, pad);

			if (pStr > 0.02) {
				const dx = s.x - px;
				const dy = screenY - py;
				const dist = Math.hypot(dx, dy);
				if (dist < 180 && dist > 1) {
					const push = (1 - dist / 180) * pStr * 28 * s.depth;
					s.x += (dx / dist) * push * dt;
					s.y += (dy / dist) * push * dt;
				}
			}

			if (s.x < -pad) s.x = width + pad;
			else if (s.x > width + pad) s.x = -pad;
		}

		const bob = animate ? Math.sin(time * 0.85 + s.glintPhase) * 3 * s.depth : 0;
		const drawX = s.x;
		const drawY = wrapCoord(s.y + parallaxOffsetY, height, pad) + bob;

		// Generous alpha feather near the bottom edge so shards dissolve with zero visible boundary
		const bottomFadeStart = height * 0.68;
		const bottomAlpha =
			drawY > bottomFadeStart
				? Math.max(0, 1 - (drawY - bottomFadeStart) / (height * 0.28))
				: 1;
		if (bottomAlpha <= 0.01) continue;

		ctx.save();
		ctx.globalAlpha = bottomAlpha;
		ctx.translate(drawX, drawY);
		ctx.rotate(s.angle + parallaxTilt);

		// Underwater cast shadow
		ctx.save();
		ctx.translate(8 * s.depth, 12 * s.depth);
		tracePolygon(ctx, s.vertices);
		ctx.fillStyle = `rgba(1, 5, 13, ${(0.28 * s.depth).toFixed(3)})`;
		ctx.fill();
		ctx.restore();

		// Translucent faceted ice body
		const bodyGrad = ctx.createLinearGradient(-s.radius, -s.radius, s.radius, s.radius);
		if (s.kind === "diamond") {
			bodyGrad.addColorStop(0, `rgba(218, 248, 255, ${(0.24 * s.depth).toFixed(3)})`);
			bodyGrad.addColorStop(0.48, `rgba(96, 206, 250, ${(0.13 * s.depth).toFixed(3)})`);
			bodyGrad.addColorStop(1, `rgba(10, 44, 84, ${(0.26 * s.depth).toFixed(3)})`);
		} else {
			bodyGrad.addColorStop(0, `rgba(190, 242, 255, ${(0.18 * s.depth).toFixed(3)})`);
			bodyGrad.addColorStop(0.5, `rgba(72, 180, 232, ${(0.1 * s.depth).toFixed(3)})`);
			bodyGrad.addColorStop(1, `rgba(10, 42, 78, ${(0.24 * s.depth).toFixed(3)})`);
		}

		tracePolygon(ctx, s.vertices);
		ctx.fillStyle = bodyGrad;
		ctx.fill();

		if (s.kind === "diamond" && s.innerVertices.length === 4) {
			// Faceted diamond-cut crown bevels + crisp inner table highlight
			for (let k = 0; k < 4; k++) {
				const o0 = s.vertices[k];
				const o1 = s.vertices[(k + 1) % 4];
				const i0 = s.innerVertices[k];
				const i1 = s.innerVertices[(k + 1) % 4];
				if (!o0 || !o1 || !i0 || !i1) continue;

				const bevelLight = 0.5 + 0.5 * Math.cos(s.angle + k * 1.57 + s.glintPhase);
				ctx.beginPath();
				ctx.moveTo(o0.x, o0.y);
				ctx.lineTo(o1.x, o1.y);
				ctx.lineTo(i1.x, i1.y);
				ctx.lineTo(i0.x, i0.y);
				ctx.closePath();
				ctx.fillStyle = `rgba(204, 244, 255, ${(bevelLight * 0.13 * s.depth).toFixed(3)})`;
				ctx.fill();

				ctx.beginPath();
				ctx.moveTo(o0.x, o0.y);
				ctx.lineTo(i0.x, i0.y);
				ctx.lineWidth = 0.75;
				ctx.strokeStyle = `rgba(192, 240, 255, ${(0.24 * s.depth).toFixed(3)})`;
				ctx.stroke();
			}

			// Inner geometric diamond table facet
			const tableShimmer = 0.5 + 0.5 * Math.sin(time * 1.35 + s.glintPhase);
			tracePolygon(ctx, s.innerVertices);
			ctx.fillStyle = `rgba(232, 251, 255, ${((0.06 + tableShimmer * 0.08) * s.depth).toFixed(3)})`;
			ctx.fill();
			ctx.lineWidth = 0.7;
			ctx.strokeStyle = `rgba(216, 247, 255, ${(0.28 * s.depth).toFixed(3)})`;
			ctx.stroke();
		} else {
			// Internal crystalline facets for irregular ice polygons
			for (let k = 0; k < s.vertices.length; k++) {
				const v0 = s.vertices[k];
				const v1 = s.vertices[(k + 1) % s.vertices.length];
				if (!v0 || !v1) continue;

				const facetShade = 0.5 + 0.5 * Math.sin(s.angle + k * 1.7 + s.glintPhase);
				ctx.beginPath();
				ctx.moveTo(s.apex.x, s.apex.y);
				ctx.lineTo(v0.x, v0.y);
				ctx.lineTo(v1.x, v1.y);
				ctx.closePath();
				ctx.fillStyle = `rgba(168, 236, 255, ${(facetShade * 0.08 * s.depth).toFixed(3)})`;
				ctx.fill();

				ctx.beginPath();
				ctx.moveTo(s.apex.x, s.apex.y);
				ctx.lineTo(v0.x, v0.y);
				ctx.lineWidth = 0.7;
				ctx.strokeStyle = `rgba(168, 236, 255, ${(0.14 * s.depth).toFixed(3)})`;
				ctx.stroke();
			}
		}

		// Outer crisp rim + rotating specular edge glint
		tracePolygon(ctx, s.vertices);
		ctx.lineWidth = (s.kind === "diamond" ? 1.05 : 0.9) + s.depth * 0.5;
		ctx.strokeStyle =
			s.kind === "diamond"
				? `rgba(182, 240, 255, ${(0.34 + s.depth * 0.28).toFixed(3)})`
				: `rgba(148, 232, 255, ${(0.28 + s.depth * 0.24).toFixed(3)})`;
		ctx.stroke();

		const glintIdx = Math.floor(((time * 0.4 + s.glintPhase) % 1) * s.vertices.length);
		const ga = s.vertices[glintIdx];
		const gb = s.vertices[(glintIdx + 1) % s.vertices.length];
		if (ga && gb) {
			const glintStr = Math.pow(0.5 + 0.5 * Math.sin(time * 1.8 + s.glintPhase), 2);
			ctx.beginPath();
			ctx.moveTo(ga.x, ga.y);
			ctx.lineTo(gb.x, gb.y);
			ctx.lineWidth = s.kind === "diamond" ? 2.0 : 1.8;
			ctx.strokeStyle = `rgba(244, 252, 255, ${(glintStr * 0.84 * s.depth).toFixed(3)})`;
			ctx.stroke();
		}

		ctx.restore();
	}
}

export function CryoHeroBackgroundSwitcher({
	className = "",
	maxDpr = 1.5,
}: CryoHeroBackgroundSwitcherProps) {
	const containerRef = useRef<HTMLDivElement | null>(null);
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const container = containerRef.current;
		const canvas = canvasRef.current;
		if (!container || !canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const clampedDprCap = Math.max(1, Math.min(1.5, maxDpr));

		let width = 0;
		let height = 0;
		let dpr = 1;
		let rafId = 0;
		let isDestroyed = false;
		let isIntersecting = true;
		let isHidden = document.hidden;
		let lastNow = performance.now();
		let elapsed = 0;

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reducedMotion = motionQuery.matches;

		let targetScrollY = window.scrollY;
		let smoothedScrollY = targetScrollY;

		const pointer: PointerTracker = {
			x: 0,
			y: 0,
			tx: 0,
			ty: 0,
			active: false,
			strength: 0,
		};

		let shards: IceShard[] = [];

		const renderScene = (time: number, dt: number, animate: boolean): void => {
			if (width <= 0 || height <= 0) return;
			renderIceShards(ctx, width, height, time, dt, animate, smoothedScrollY, pointer, shards);
		};

		const stopLoop = (): void => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const tick = (now: number): void => {
			if (isDestroyed || reducedMotion || isHidden || !isIntersecting) {
				rafId = 0;
				return;
			}

			const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) * 0.001));
			lastNow = now;
			elapsed += dt;

			const lerp = Math.min(1, dt * 8);
			pointer.x += (pointer.tx - pointer.x) * lerp;
			pointer.y += (pointer.ty - pointer.y) * lerp;
			const targetStr = pointer.active ? 1 : 0;
			pointer.strength += (targetStr - pointer.strength) * Math.min(1, dt * 5);

			smoothedScrollY += (targetScrollY - smoothedScrollY) * Math.min(1, dt * 9);

			renderScene(elapsed, dt, true);
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = (): void => {
			if (isDestroyed) return;
			if (reducedMotion) {
				stopLoop();
				smoothedScrollY = 0;
				renderScene(REDUCED_MOTION_TIME, 0, false);
				return;
			}
			if (isHidden || !isIntersecting) {
				stopLoop();
				return;
			}
			if (!rafId) {
				lastNow = performance.now();
				rafId = window.requestAnimationFrame(tick);
			}
		};

		const resize = (): void => {
			const rect = container.getBoundingClientRect();
			const nextW = Math.max(1, Math.round(rect.width));
			const nextH = Math.max(1, Math.round(rect.height));
			const nextDpr = Math.min(window.devicePixelRatio || 1, clampedDprCap);

			if (nextW === width && nextH === height && nextDpr === dpr) return;

			width = nextW;
			height = nextH;
			dpr = nextDpr;

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			shards = createIceShards(width, height);

			if (reducedMotion) {
				renderScene(REDUCED_MOTION_TIME, 0, false);
			} else {
				renderScene(elapsed, 0, false);
			}
		};

		const handlePointerMove = (event: PointerEvent): void => {
			const rect = container.getBoundingClientRect();
			const inside =
				event.clientX >= rect.left &&
				event.clientX <= rect.right &&
				event.clientY >= rect.top &&
				event.clientY <= rect.bottom;

			if (!inside) {
				pointer.active = false;
				return;
			}

			pointer.tx = event.clientX - rect.left;
			pointer.ty = event.clientY - rect.top;
			if (!pointer.active) {
				pointer.x = pointer.tx;
				pointer.y = pointer.ty;
			}
			pointer.active = true;
		};

		const handlePointerLeave = (): void => {
			pointer.active = false;
		};

		const handleScroll = (): void => {
			targetScrollY = window.scrollY;
		};

		const handleVisibilityChange = (): void => {
			isHidden = document.hidden;
			if (isHidden) stopLoop();
			else startLoop();
		};

		const handleMotionChange = (event: MediaQueryListEvent): void => {
			reducedMotion = event.matches;
			startLoop();
		};

		const resizeObserver = new ResizeObserver(() => {
			resize();
		});
		resizeObserver.observe(container);

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (!entry) return;
				isIntersecting = entry.isIntersecting;
				if (isIntersecting) startLoop();
				else stopLoop();
			},
			{ threshold: 0.01 }
		);
		intersectionObserver.observe(container);

		const teardown = (): void => {
			if (isDestroyed) return;
			isDestroyed = true;
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			window.removeEventListener("pointermove", handlePointerMove);
			window.removeEventListener("pointerleave", handlePointerLeave);
			window.removeEventListener("scroll", handleScroll);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			motionQuery.removeEventListener("change", handleMotionChange);
			document.removeEventListener("astro:before-swap", teardown);
		};

		window.addEventListener("pointermove", handlePointerMove, { passive: true });
		window.addEventListener("pointerleave", handlePointerLeave);
		window.addEventListener("scroll", handleScroll, { passive: true });
		document.addEventListener("visibilitychange", handleVisibilityChange);
		motionQuery.addEventListener("change", handleMotionChange);
		document.addEventListener("astro:before-swap", teardown);

		resize();
		startLoop();

		return teardown;
	}, [maxDpr]);

	return (
		<div
			ref={containerRef}
			className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`.trim()}
		>
			<canvas
				ref={canvasRef}
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 h-full w-full"
			/>
		</div>
	);
}

export default CryoHeroBackgroundSwitcher;
