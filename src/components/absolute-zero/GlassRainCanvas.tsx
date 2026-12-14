import { useEffect, useRef } from "react";

export interface GlassRainCanvasProps {
	className?: string;
	maxDpr?: number;
}

type DropKind = "fine" | "round" | "streak";

interface Raindrop {
	x: number;
	y: number;
	r: number;
	targetR: number;
	vy: number;
	vx: number;
	sliding: boolean;
	trailTimer: number;
	wobblePhase: number;
	wobbleFreq: number;
	life: number;
	maxLife: number;
	isMicro: boolean;
	isFine: boolean;
	alpha: number;
}

function clamp(value: number, min: number, max: number): number {
	return Math.max(min, Math.min(max, value));
}

function createDropSprite(size: number, kind: DropKind): HTMLCanvasElement {
	const sprite = document.createElement("canvas");
	sprite.width = size;
	sprite.height = size;
	const sctx = sprite.getContext("2d");
	if (!sctx) return sprite;

	const cx = size * 0.5;
	const cy = size * 0.5;
	const elongated = kind === "streak";
	const isFine = kind === "fine";
	const rx = size * (elongated ? 0.27 : isFine ? 0.34 : 0.32);
	const ry = size * (elongated ? 0.4 : isFine ? 0.35 : 0.35);

	// Soft dark cast shadow below-right of the droplet
	sctx.save();
	sctx.beginPath();
	sctx.ellipse(
		cx + size * (isFine ? 0.04 : 0.036),
		cy + size * (isFine ? 0.06 : 0.056),
		rx * 1.05,
		ry * 1.03,
		0,
		0,
		Math.PI * 2
	);
	const shadowGrad = sctx.createRadialGradient(
		cx + size * 0.038,
		cy + size * 0.058,
		rx * 0.14,
		cx + size * 0.038,
		cy + size * 0.058,
		ry * 1.18
	);
	shadowGrad.addColorStop(0, isFine ? "rgba(1, 5, 14, 0.48)" : "rgba(1, 5, 14, 0.44)");
	shadowGrad.addColorStop(0.68, "rgba(1, 5, 14, 0.18)");
	shadowGrad.addColorStop(1, "rgba(1, 5, 14, 0)");
	sctx.fillStyle = shadowGrad;
	sctx.fill();
	sctx.restore();

	// Main refractive water droplet silhouette (Codrops RainEffect style)
	sctx.save();
	sctx.beginPath();
	if (elongated) {
		sctx.moveTo(cx, cy - ry);
		sctx.bezierCurveTo(
			cx + rx * 0.8,
			cy - ry * 0.32,
			cx + rx,
			cy + ry * 0.24,
			cx + rx * 0.86,
			cy + ry * 0.68
		);
		sctx.bezierCurveTo(
			cx + rx * 0.62,
			cy + ry * 1.04,
			cx - rx * 0.62,
			cy + ry * 1.04,
			cx - rx * 0.86,
			cy + ry * 0.68
		);
		sctx.bezierCurveTo(
			cx - rx,
			cy + ry * 0.24,
			cx - rx * 0.8,
			cy - ry * 0.32,
			cx,
			cy - ry
		);
	} else {
		sctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
	}
	sctx.closePath();

	// Inverted vertical refraction gradient (dark upper meniscus -> bright lower caustic focus)
	const bodyGrad = sctx.createLinearGradient(cx, cy - ry, cx, cy + ry);
	bodyGrad.addColorStop(0, "rgba(2, 11, 26, 0.6)");
	bodyGrad.addColorStop(0.28, "rgba(14, 52, 94, 0.24)");
	bodyGrad.addColorStop(0.6, "rgba(124, 224, 255, 0.16)");
	bodyGrad.addColorStop(0.84, "rgba(176, 239, 255, 0.44)");
	bodyGrad.addColorStop(1, "rgba(232, 250, 255, 0.56)");
	sctx.fillStyle = bodyGrad;
	sctx.fill();

	// Crisp dark inner meniscus rim
	sctx.lineWidth = Math.max(1, size * (isFine ? 0.045 : 0.024));
	sctx.strokeStyle = isFine ? "rgba(2, 12, 28, 0.58)" : "rgba(2, 12, 28, 0.52)";
	sctx.stroke();

	sctx.clip();

	// Lower refracted caustic crescent
	const causticGrad = sctx.createRadialGradient(
		cx + rx * 0.08,
		cy + ry * 0.58,
		0,
		cx + rx * 0.08,
		cy + ry * 0.54,
		rx * 0.86
	);
	causticGrad.addColorStop(0, "rgba(212, 248, 255, 0.68)");
	causticGrad.addColorStop(0.55, "rgba(124, 224, 255, 0.2)");
	causticGrad.addColorStop(1, "rgba(124, 224, 255, 0)");
	sctx.fillStyle = causticGrad;
	sctx.fillRect(cx - rx, cy - ry, rx * 2, ry * 2);

	// Crisp top-left specular highlight
	sctx.beginPath();
	sctx.ellipse(
		cx - rx * 0.32,
		cy - ry * 0.36,
		rx * (isFine ? 0.32 : 0.28),
		ry * (isFine ? 0.2 : 0.16),
		-0.52,
		0,
		Math.PI * 2
	);
	sctx.fillStyle = "rgba(246, 253, 255, 0.9)";
	sctx.fill();

	// Secondary pinpoint highlight
	if (!isFine) {
		sctx.beginPath();
		sctx.arc(cx - rx * 0.16, cy - ry * 0.16, Math.max(0.9, rx * 0.09), 0, Math.PI * 2);
		sctx.fillStyle = "rgba(238, 248, 255, 0.62)";
		sctx.fill();
	}

	sctx.restore();
	return sprite;
}

function getScrollProgress(): number {
	const doc = document.documentElement;
	const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
	return clamp(window.scrollY / maxScroll, 0, 1);
}

export function GlassRainCanvas({ className = "", maxDpr = 1.5 }: GlassRainCanvasProps) {
	const canvasRef = useRef<HTMLCanvasElement | null>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const fineSprite = createDropSprite(32, "fine");
		const roundSprite = createDropSprite(64, "round");
		const streakSprite = createDropSprite(64, "streak");

		let width = 0;
		let height = 0;
		let dpr = 1;
		let rafId = 0;
		let isTornDown = false;
		let isDocumentHidden = document.hidden;
		let lastTime = performance.now();

		const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		let reducedMotion = motionQuery.matches;

		let scrollProgress = getScrollProgress();
		let smoothedProgress = scrollProgress;
		let lastScrollY = window.scrollY;
		let scrollKick = 0;
		let spawnAccumulator = 0;

		const drops: Raindrop[] = [];

		const spawnDrop = (yMin = 0, yMax = height, forceSlide = false): void => {
			if (width <= 0 || height <= 0) return;

			// Codrops RainEffect size distribution weighted heavily toward fine condensation droplets
			const tierRoll = Math.random();
			let r: number;
			let isFine = false;
			if (tierRoll < 0.68) {
				isFine = true;
				r = 0.78 + Math.random() * 1.18;
			} else if (tierRoll < 0.91) {
				r = 2.05 + Math.random() * 1.85;
			} else {
				r = 4.05 + Math.random() * (2.45 + smoothedProgress * 1.45);
			}

			const slideChance = isFine ? 0 : 0.08 + smoothedProgress * 0.18;
			const sliding = !isFine && (forceSlide || r > 4.25 || Math.random() < slideChance);

			drops.push({
				x: Math.random() * width,
				y: yMin + Math.random() * Math.max(1, yMax - yMin),
				r: isFine ? r * 0.55 : r * 0.42,
				targetR: r,
				vy: sliding ? 26 + r * 9.5 + Math.random() * 24 : 0,
				vx: (Math.random() - 0.5) * 3.2,
				sliding,
				trailTimer: 0.032 + Math.random() * 0.068,
				wobblePhase: Math.random() * Math.PI * 2,
				wobbleFreq: 1.5 + Math.random() * 2.2,
				life: 0,
				maxLife: sliding ? 15 : isFine ? 11 + Math.random() * 13 : 9 + Math.random() * 11,
				isMicro: false,
				isFine,
				alpha: isFine ? 0.44 + Math.random() * 0.36 : 0.58 + Math.random() * 0.34,
			});
		};

		const seedDrops = (): void => {
			drops.length = 0;

			const mobileScale = width < 640 ? 0.58 : 1;
			const initialDrops = Math.round((92 + smoothedProgress * 248) * mobileScale);
			for (let i = 0; i < initialDrops; i++) {
				spawnDrop(0, height, false);
				const drop = drops[drops.length - 1];
				if (drop) {
					drop.r = drop.targetR;
					drop.life = Math.random() * drop.maxLife * 0.6;
				}
			}
		};

		const drawScene = (): void => {
			ctx.clearRect(0, 0, width, height);

			for (let i = 0; i < drops.length; i++) {
				const d = drops[i];
				if (!d || d.r <= 0.32) continue;

				const fadeIn = Math.min(1, d.life * 3.2);
				const fadeOut = d.sliding ? 1 : clamp((d.maxLife - d.life) * 0.55, 0, 1);
				const alpha = d.alpha * fadeIn * fadeOut;
				if (alpha <= 0.02) continue;

				const sprite =
					d.sliding && d.r > 2.5 ? streakSprite : d.isFine || d.isMicro ? fineSprite : roundSprite;
				const drawW = d.r * 3.1;
				const drawH = d.sliding ? d.r * (3.35 + Math.min(1.2, d.vy * 0.0055)) : d.r * 3.1;

				ctx.globalAlpha = alpha;
				ctx.drawImage(sprite, d.x - drawW * 0.5, d.y - drawH * 0.5, drawW, drawH);
			}

			ctx.globalAlpha = 1;
		};

		const renderReducedStatic = (): void => {
			drops.length = 0;

			const dropCount = width < 640 ? 48 : 88;
			for (let i = 0; i < dropCount; i++) {
				const s1 = Math.sin(i * 19.19 + 1.3) * 43758.5453;
				const s2 = Math.sin(i * 73.71 + 4.7) * 43758.5453;
				const s3 = Math.sin(i * 41.33 + 8.9) * 43758.5453;
				const r1 = s1 - Math.floor(s1);
				const r2 = s2 - Math.floor(s2);
				const r3 = s3 - Math.floor(s3);
				const isFine = i % 3 !== 0;
				const radius = isFine ? 0.85 + r3 * 1.15 : 2.1 + r3 * 3.4;
				drops.push({
					x: r1 * width,
					y: r2 * height,
					r: radius,
					targetR: radius,
					vy: 0,
					vx: 0,
					sliding: !isFine && i % 6 === 0,
					trailTimer: 0,
					wobblePhase: 0,
					wobbleFreq: 1,
					life: 2,
					maxLife: 10,
					isMicro: false,
					isFine,
					alpha: isFine ? 0.42 + r3 * 0.34 : 0.54 + r3 * 0.34,
				});
			}

			drawScene();
		};

		const stopLoop = (): void => {
			if (rafId) {
				window.cancelAnimationFrame(rafId);
				rafId = 0;
			}
		};

		const tick = (now: number): void => {
			if (isTornDown || reducedMotion || isDocumentHidden) {
				rafId = 0;
				return;
			}

			const dt = Math.min((now - lastTime) * 0.001, 0.05);
			lastTime = now;

			// Smoothly track scroll progress: light condensation at top -> dense storm glass near bottom
			smoothedProgress += (scrollProgress - smoothedProgress) * Math.min(1, dt * 4.8);
			scrollKick *= Math.pow(0.08, dt);

			const intensity = 1 + smoothedProgress * 3.6;
			const mobileScale = width < 640 ? 0.58 : 1;

			// Target non-micro drop count ramps smoothly from ~92 -> ~340 on desktop
			const targetDrops = Math.round((92 + smoothedProgress * 248) * mobileScale);
			let primaryCount = 0;
			for (let i = 0; i < drops.length; i++) {
				const d = drops[i];
				if (d && !d.isMicro) primaryCount++;
			}

			const deficit = Math.max(0, targetDrops - primaryCount);
			const spawnRate = (9.5 * intensity + deficit * 1.7 + scrollKick * 24) * mobileScale;

			spawnAccumulator += spawnRate * dt;
			while (spawnAccumulator >= 1 && primaryCount < targetDrops) {
				spawnAccumulator -= 1;
				const startNearTop = Math.random() < 0.22 + smoothedProgress * 0.2;
				spawnDrop(startNearTop ? -10 : 0, startNearTop ? height * 0.35 : height, false);
				primaryCount++;
			}
			if (spawnAccumulator > 14) spawnAccumulator = 14;

			const excessPrimary = Math.max(0, primaryCount - targetDrops);

			for (let i = drops.length - 1; i >= 0; i--) {
				const d = drops[i];
				if (!d) continue;

				d.life += dt;

				if (d.isMicro) {
					d.r -= dt * 0.24;
					if (d.r <= 0.36 || d.life >= d.maxLife) {
						drops.splice(i, 1);
					}
					continue;
				}

				if (excessPrimary > 12 && !d.sliding) {
					d.life += dt * 2.6;
				}

				if (d.r < d.targetR) {
					d.r = Math.min(d.targetR, d.r + dt * 5.2);
				} else if (!d.sliding) {
					// Fine condensation beads grow very slowly; medium drops accumulate faster until gravity wins
					d.r += dt * (d.isFine ? 0.014 : 0.048) * intensity;
					if (d.isFine && d.r > 2.05) {
						d.isFine = false;
					}
					if (!d.isFine && d.r > 4.55 - smoothedProgress * 0.95) {
						d.sliding = true;
						d.vy = 26 + d.r * 8.5;
					}
				}

				if (d.sliding) {
					const gravity = (68 + d.r * 22) * (0.88 + smoothedProgress * 0.65);
					d.vy = Math.min(315 + smoothedProgress * 145, d.vy + gravity * dt + scrollKick * 18 * dt);

					const stutter = 0.74 + 0.26 * Math.sin(d.life * d.wobbleFreq * 3.1 + d.wobblePhase);
					d.y += d.vy * stutter * dt;
					d.x += Math.sin(d.life * d.wobbleFreq + d.wobblePhase) * (9 + d.r * 1.3) * dt;

					d.trailTimer -= dt;
					if (d.trailTimer <= 0 && drops.length < targetDrops + 96) {
						d.trailTimer =
							Math.max(0.026, 0.08 - smoothedProgress * 0.034) + Math.random() * 0.04;
						const microR = 0.68 + Math.random() * 1.05;
						drops.push({
							x: d.x + (Math.random() - 0.5) * d.r * 0.55,
							y: d.y - d.r * 1.1,
							r: microR,
							targetR: microR,
							vy: 0,
							vx: 0,
							sliding: false,
							trailTimer: 0,
							wobblePhase: 0,
							wobbleFreq: 1,
							life: 0,
							maxLife: 2.8 + Math.random() * 2.6,
							isMicro: true,
							isFine: true,
							alpha: 0.44 + Math.random() * 0.24,
						});
						d.r = Math.max(2.0, d.r - 0.045);
					}

					if (d.y - d.r * 3 > height) {
						drops.splice(i, 1);
						continue;
					}
				} else if (d.life >= d.maxLife) {
					drops.splice(i, 1);
					continue;
				}
			}

			// Droplet coalescing: sliding drops sweep up fine & medium beads in their path
			for (let i = 0; i < drops.length; i++) {
				const a = drops[i];
				if (!a || !a.sliding || a.isMicro) continue;

				for (let j = drops.length - 1; j >= 0; j--) {
					if (i === j) continue;
					const b = drops[j];
					if (!b) continue;

					const mergeDist = (a.r + b.r) * 0.94;
					const dy = a.y - b.y;
					if (dy > mergeDist || dy < -mergeDist) continue;
					const dx = a.x - b.x;
					if (dx > mergeDist || dx < -mergeDist) continue;

					if (dx * dx + dy * dy < mergeDist * mergeDist) {
						a.r = Math.min(8.2, Math.hypot(a.r, b.r * 0.72));
						a.targetR = Math.max(a.targetR, a.r);
						a.vy = Math.min(365, a.vy + 10 + b.r * 3.8);
						drops.splice(j, 1);
						if (j < i) i--;
					}
				}
			}

			drawScene();
			rafId = window.requestAnimationFrame(tick);
		};

		const startLoop = (): void => {
			if (isTornDown) return;
			if (reducedMotion) {
				stopLoop();
				renderReducedStatic();
				return;
			}
			if (isDocumentHidden) {
				stopLoop();
				return;
			}
			if (!rafId) {
				lastTime = performance.now();
				rafId = window.requestAnimationFrame(tick);
			}
		};

		const resize = (): void => {
			width = Math.max(1, window.innerWidth);
			height = Math.max(1, window.innerHeight);
			dpr = Math.min(window.devicePixelRatio || 1, maxDpr);

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			canvas.style.width = `${width}px`;
			canvas.style.height = `${height}px`;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			if (reducedMotion) {
				renderReducedStatic();
			} else if (drops.length === 0) {
				seedDrops();
			}
		};

		const handleScroll = (): void => {
			const currentY = window.scrollY;
			const delta = Math.abs(currentY - lastScrollY);
			lastScrollY = currentY;
			scrollProgress = getScrollProgress();
			scrollKick = clamp(scrollKick + delta * 0.0045, 0, 1.5);
		};

		const handleVisibilityChange = (): void => {
			isDocumentHidden = document.hidden;
			if (isDocumentHidden) stopLoop();
			else startLoop();
		};

		const handleMotionChange = (event: MediaQueryListEvent): void => {
			reducedMotion = event.matches;
			startLoop();
		};

		const teardown = (): void => {
			isTornDown = true;
			stopLoop();
			window.removeEventListener("resize", resize);
			window.removeEventListener("scroll", handleScroll);
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			document.removeEventListener("astro:before-swap", teardown);
			motionQuery.removeEventListener("change", handleMotionChange);
		};

		resize();
		window.addEventListener("resize", resize, { passive: true });
		window.addEventListener("scroll", handleScroll, { passive: true });
		document.addEventListener("visibilitychange", handleVisibilityChange);
		document.addEventListener("astro:before-swap", teardown);
		motionQuery.addEventListener("change", handleMotionChange);

		startLoop();

		return teardown;
	}, [maxDpr]);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden="true"
			className={`pointer-events-none fixed inset-0 z-20 block h-full w-full ${className}`}
		/>
	);
}
