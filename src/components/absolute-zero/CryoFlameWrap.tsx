import { type ReactNode, useEffect, useRef } from "react";

export interface CryoFlameWrapProps {
	children: ReactNode;
	className?: string;
	maxDpr?: number;
	intensity?: number;
}

interface CryoSpark {
	x: number;
	y: number;
	vx: number;
	vy: number;
	size: number;
	life: number;
	maxLife: number;
	phase: number;
}

const TOP_PAD = 42;
const SIDE_PAD = 18;
const BOTTOM_PAD = 18;
const SPARK_COUNT = 26;

function flameNoise(x: number, t: number, seed: number): number {
	const w1 = Math.sin(x * 0.042 + t * 2.6 + seed);
	const w2 = Math.sin(x * 0.095 - t * 3.9 + seed * 1.7) * 0.55;
	const w3 = Math.sin(x * 0.18 + t * 5.4 - seed * 0.8) * 0.28;
	const raw = (w1 + w2 + w3) * 0.5 + 0.5;
	return Math.max(0, Math.min(1, raw));
}

export function CryoFlameWrap({
	children,
	className = "",
	maxDpr = 1.5,
	intensity = 1,
}: CryoFlameWrapProps) {
	const wrapperRef = useRef<HTMLDivElement | null>(null);
	const canvasRef = useRef<HTMLCanvasElement | null>(null);
	const hoveredRef = useRef(false);

	useEffect(() => {
		const wrapper = wrapperRef.current;
		const canvas = canvasRef.current;
		if (!wrapper || !canvas) return;

		const ctx = canvas.getContext("2d", { alpha: true });
		if (!ctx) return;

		const clampedDprCap = Math.max(1, Math.min(1.5, maxDpr));
		const clampedIntensity = Math.max(0.35, Math.min(1.6, intensity));

		let cardW = 0;
		let cardH = 0;
		let canvasW = 0;
		let canvasH = 0;
		let dpr = 1;
		let rafId: number | null = null;
		let isVisible = true;
		let isDestroyed = false;
		let lastTime = 0;
		let elapsed = Math.random() * 12;
		let hoverLevel = 0;

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reducedMotion = motionQuery.matches;

		const sparks: CryoSpark[] = Array.from({ length: SPARK_COUNT }, () => ({
			x: 0,
			y: 0,
			vx: 0,
			vy: 0,
			size: 1.5,
			life: 0,
			maxLife: 1,
			phase: Math.random() * Math.PI * 2,
		}));

		const respawnSpark = (spark: CryoSpark, randomProgress = false) => {
			const edgeBias = Math.random();
			spark.x = SIDE_PAD + edgeBias * Math.max(cardW, 1);
			spark.y = TOP_PAD + (Math.random() - 0.5) * 4;
			spark.vx = (Math.random() - 0.5) * 14;
			spark.vy = -(16 + Math.random() * 26);
			spark.size = 0.9 + Math.random() * 1.6;
			spark.maxLife = 0.75 + Math.random() * 1.15;
			spark.life = randomProgress ? Math.random() * spark.maxLife : 0;
			spark.phase = Math.random() * Math.PI * 2;
		};

		const initSparks = () => {
			for (let i = 0; i < SPARK_COUNT; i++) {
				respawnSpark(sparks[i], true);
			}
		};

		const drawPerimeterGlow = (timeSec: number, energy: number) => {
			const x0 = SIDE_PAD + 0.5;
			const y0 = TOP_PAD + 0.5;
			const w = Math.max(1, cardW - 1);
			const h = Math.max(1, cardH - 1);

			ctx.save();
			ctx.globalCompositeOperation = "lighter";

			// Outer cold-blue aura
			ctx.lineWidth = 6 + energy * 3;
			ctx.strokeStyle = `rgba(14, 165, 233, ${(0.12 + energy * 0.08) * clampedIntensity})`;
			ctx.strokeRect(x0, y0, w, h);

			// Mid cyan plasma rim
			ctx.lineWidth = 2.6 + energy * 1.1;
			ctx.strokeStyle = `rgba(124, 224, 255, ${(0.24 + energy * 0.16) * clampedIntensity})`;
			ctx.strokeRect(x0, y0, w, h);

			// Crisp 0px glacial white-cyan core outline
			const coreGrad = ctx.createLinearGradient(x0, y0, x0, y0 + h);
			coreGrad.addColorStop(0, `rgba(238, 248, 255, ${(0.68 + energy * 0.22) * clampedIntensity})`);
			coreGrad.addColorStop(0.28, `rgba(124, 224, 255, ${(0.42 + energy * 0.18) * clampedIntensity})`);
			coreGrad.addColorStop(1, `rgba(14, 165, 233, ${(0.28 + energy * 0.14) * clampedIntensity})`);
			ctx.lineWidth = 1.15;
			ctx.strokeStyle = coreGrad;
			ctx.strokeRect(x0, y0, w, h);

			// Subtle cryo shimmer sweep along top edge
			const shimmerX = x0 + ((Math.sin(timeSec * 0.85) * 0.5 + 0.5) * w);
			const shimmerHalf = Math.max(48, w * 0.24);
			const topShimmer = ctx.createLinearGradient(
				shimmerX - shimmerHalf,
				y0,
				shimmerX + shimmerHalf,
				y0
			);
			topShimmer.addColorStop(0, "rgba(238, 248, 255, 0)");
			topShimmer.addColorStop(0.5, `rgba(238, 248, 255, ${(0.42 + energy * 0.36) * clampedIntensity})`);
			topShimmer.addColorStop(1, "rgba(238, 248, 255, 0)");
			ctx.lineWidth = 1.8 + energy * 0.8;
			ctx.strokeStyle = topShimmer;
			ctx.beginPath();
			ctx.moveTo(x0, y0);
			ctx.lineTo(x0 + w, y0);
			ctx.stroke();

			ctx.restore();
		};

		const drawTopFlames = (timeSec: number, energy: number, isStatic: boolean) => {
			if (cardW < 16) return;

			const x0 = SIDE_PAD;
			const y0 = TOP_PAD;
			const step = Math.max(5, Math.min(10, Math.round(cardW / 56)));
			const maxFlameH = (isStatic ? 15 : 22 + energy * 11) * clampedIntensity;

			const layers = [
				{
					heightScale: 1.0,
					seed: 0.4,
					speed: 1.0,
					topCol: "rgba(14, 165, 233, 0)",
					midCol: `rgba(14, 165, 233, ${(0.28 + energy * 0.14) * clampedIntensity})`,
					baseCol: `rgba(56, 189, 248, ${(0.42 + energy * 0.16) * clampedIntensity})`,
				},
				{
					heightScale: 0.68,
					seed: 2.3,
					speed: 1.35,
					topCol: "rgba(124, 224, 255, 0)",
					midCol: `rgba(124, 224, 255, ${(0.34 + energy * 0.18) * clampedIntensity})`,
					baseCol: `rgba(186, 238, 255, ${(0.52 + energy * 0.18) * clampedIntensity})`,
				},
				{
					heightScale: 0.38,
					seed: 4.9,
					speed: 1.8,
					topCol: "rgba(238, 248, 255, 0)",
					midCol: `rgba(238, 248, 255, ${(0.36 + energy * 0.22) * clampedIntensity})`,
					baseCol: `rgba(238, 248, 255, ${(0.64 + energy * 0.2) * clampedIntensity})`,
				},
			];

			ctx.save();
			ctx.globalCompositeOperation = "lighter";

			for (const layer of layers) {
				const layerH = maxFlameH * layer.heightScale;
				const grad = ctx.createLinearGradient(0, y0 - layerH * 1.15, 0, y0 + 2);
				grad.addColorStop(0, layer.topCol);
				grad.addColorStop(0.55, layer.midCol);
				grad.addColorStop(1, layer.baseCol);

				ctx.fillStyle = grad;
				ctx.beginPath();
				ctx.moveTo(x0, y0 + 1);

				for (let dx = 0; dx <= cardW; dx += step) {
					const clampedDx = Math.min(dx, cardW);
					const u = clampedDx / cardW;
					// Smooth shoulder taper at sharp 0px corners
					const cornerTaper = Math.pow(Math.sin(u * Math.PI), 0.35);
					const n = flameNoise(clampedDx, timeSec * layer.speed, layer.seed);
					const tongue = Math.pow(n, 1.35);
					const h = (2.5 + tongue * layerH) * cornerTaper;
					ctx.lineTo(x0 + clampedDx, y0 - h);
				}

				ctx.lineTo(x0 + cardW, y0 + 1);
				ctx.closePath();
				ctx.fill();
			}

			// Subtle side plasma wisps near upper corners
			const sideH = Math.min(cardH * 0.32, 72);
			for (const side of [-1, 1] as const) {
				const sx = side === -1 ? x0 : x0 + cardW;
				const sGrad = ctx.createLinearGradient(sx, y0, sx, y0 + sideH);
				sGrad.addColorStop(0, `rgba(124, 224, 255, ${(0.28 + energy * 0.16) * clampedIntensity})`);
				sGrad.addColorStop(1, "rgba(14, 165, 233, 0)");
				ctx.fillStyle = sGrad;
				ctx.beginPath();
				ctx.moveTo(sx, y0);
				for (let dy = 0; dy <= sideH; dy += 8) {
					const v = dy / sideH;
					const w = (1 - v) * (4.5 + flameNoise(dy * 1.4, timeSec * 1.4, side + 3) * (5 + energy * 3));
					ctx.lineTo(sx + side * w, y0 + dy);
				}
				ctx.lineTo(sx, y0 + sideH);
				ctx.closePath();
				ctx.fill();
			}

			ctx.restore();
		};

		const drawSparks = (dt: number, timeSec: number, energy: number) => {
			ctx.save();
			ctx.globalCompositeOperation = "lighter";

			const speedMul = 1 + energy * 0.45;
			for (let i = 0; i < SPARK_COUNT; i++) {
				const s = sparks[i];
				s.life += dt * speedMul;
				if (s.life >= s.maxLife) {
					respawnSpark(s, false);
				}

				const p = s.life / s.maxLife;
				s.x += (s.vx + Math.sin(timeSec * 4.2 + s.phase) * 12) * dt;
				s.y += s.vy * dt * speedMul;

				const alpha = Math.sin(p * Math.PI) * (0.58 + energy * 0.34) * clampedIntensity;
				if (alpha <= 0.01) continue;

				const radius = s.size * (1 - p * 0.45);
				const color =
					p < 0.35
						? `rgba(238, 248, 255, ${alpha})`
						: p < 0.72
							? `rgba(124, 224, 255, ${alpha})`
							: `rgba(14, 165, 233, ${alpha})`;

				ctx.fillStyle = color;
				ctx.fillRect(s.x - radius * 0.5, s.y - radius * 0.5, radius, radius * 1.6);
			}

			ctx.restore();
		};

		const renderFrame = (dt: number, timeSec: number, isStatic: boolean) => {
			if (isDestroyed || cardW === 0 || cardH === 0) return;

			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, canvasW, canvasH);

			drawTopFlames(timeSec, hoverLevel, isStatic);
			drawPerimeterGlow(timeSec, hoverLevel);
			if (!isStatic) {
				drawSparks(dt, timeSec, hoverLevel);
			}
		};

		const stopLoop = () => {
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
		};

		const tick = (now: number) => {
			if (isDestroyed || reducedMotion || !isVisible || document.hidden) {
				rafId = null;
				return;
			}

			if (lastTime === 0) lastTime = now;
			const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
			lastTime = now;
			elapsed += dt;

			const targetHover = hoveredRef.current ? 1 : 0;
			hoverLevel += (targetHover - hoverLevel) * (1 - Math.exp(-dt * 6.5));

			renderFrame(dt, elapsed, false);
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = () => {
			if (isDestroyed || !isVisible || document.hidden) return;
			if (reducedMotion) {
				stopLoop();
				hoverLevel = 0;
				renderFrame(0, 2.4, true);
				return;
			}
			if (rafId === null) {
				lastTime = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		};

		const resize = () => {
			const rect = wrapper.getBoundingClientRect();
			const nextW = Math.max(1, Math.round(rect.width));
			const nextH = Math.max(1, Math.round(rect.height));
			const nextDpr = Math.min(window.devicePixelRatio || 1, clampedDprCap);

			if (nextW === cardW && nextH === cardH && nextDpr === dpr) return;

			cardW = nextW;
			cardH = nextH;
			canvasW = cardW + SIDE_PAD * 2;
			canvasH = cardH + TOP_PAD + BOTTOM_PAD;
			dpr = nextDpr;

			canvas.width = Math.round(canvasW * dpr);
			canvas.height = Math.round(canvasH * dpr);

			initSparks();
			renderFrame(0, elapsed, reducedMotion);
		};

		const handleVisibilityChange = () => {
			if (document.hidden) {
				stopLoop();
			} else {
				startLoop();
			}
		};

		const handleMotionChange = (event: MediaQueryListEvent) => {
			reducedMotion = event.matches;
			if (reducedMotion) {
				stopLoop();
				hoverLevel = 0;
				renderFrame(0, 2.4, true);
			} else {
				startLoop();
			}
		};

		const resizeObserver = new ResizeObserver(() => {
			resize();
		});
		resizeObserver.observe(wrapper);

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				isVisible = entries[0]?.isIntersecting ?? true;
				if (isVisible) {
					startLoop();
				} else {
					stopLoop();
				}
			},
			{ threshold: 0.01 }
		);
		intersectionObserver.observe(wrapper);

		const cleanup = () => {
			if (isDestroyed) return;
			isDestroyed = true;
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			motionQuery.removeEventListener("change", handleMotionChange);
			document.removeEventListener("astro:before-swap", cleanup);
		};

		document.addEventListener("visibilitychange", handleVisibilityChange);
		motionQuery.addEventListener("change", handleMotionChange);
		document.addEventListener("astro:before-swap", cleanup);

		resize();
		startLoop();

		return cleanup;
	}, [maxDpr, intensity]);

	return (
		<div
			ref={wrapperRef}
			className={`cryo-flame-wrap relative ${className}`.trim()}
			onPointerEnter={() => {
				hoveredRef.current = true;
			}}
			onPointerLeave={() => {
				hoveredRef.current = false;
			}}
		>
			<canvas
				ref={canvasRef}
				aria-hidden="true"
				className="pointer-events-none absolute z-20 block"
				style={{
					top: -TOP_PAD,
					left: -SIDE_PAD,
					width: `calc(100% + ${SIDE_PAD * 2}px)`,
					height: `calc(100% + ${TOP_PAD + BOTTOM_PAD}px)`,
				}}
			/>
			{children}
		</div>
	);
}

export default CryoFlameWrap;
