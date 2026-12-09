import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let activeMedia: gsap.MatchMedia | undefined;
let refreshCleanup: (() => void) | undefined;

export function teardownLifeChoreography() {
	refreshCleanup?.();
	refreshCleanup = undefined;
	activeMedia?.revert();
	activeMedia = undefined;
}

export function initLifeChoreography() {
	teardownLifeChoreography();

	const root = document.querySelector<HTMLElement>("[data-life-root]");
	if (!root) return;

	activeMedia = gsap.matchMedia();

	const onWindowLoad = () => ScrollTrigger.refresh();
	window.addEventListener("load", onWindowLoad, { once: true });
	let cancelled = false;
	document.fonts?.ready?.then(() => {
		if (!cancelled) ScrollTrigger.refresh();
	});
	refreshCleanup = () => {
		cancelled = true;
		window.removeEventListener("load", onWindowLoad);
	};

	activeMedia.add("(prefers-reduced-motion: no-preference)", () => {
		const ctx = gsap.context(() => {
			const progressSpines = root.querySelectorAll<HTMLElement>("[data-life-progress-y]");
			if (progressSpines.length) {
				gsap.fromTo(
					progressSpines,
					{ scaleY: 0 },
					{
						scaleY: 1,
						ease: "none",
						scrollTrigger: {
							trigger: root,
							start: "top top",
							end: "bottom bottom",
							scrub: 0.2,
						},
					},
				);
			}

			const hero = root.querySelector<HTMLElement>("[data-life-hero]");
			if (hero) {
				const heroEyebrow = hero.querySelector<HTMLElement>("[data-hero-eyebrow]");
				const heroLines = hero.querySelectorAll<HTMLElement>("[data-hero-line]");
				const heroSub = hero.querySelector<HTMLElement>("[data-hero-sub]");
				const heroNavItems = hero.querySelectorAll<HTMLElement>("[data-hero-nav-item]");

				const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });
				if (heroEyebrow) {
					introTl.from(heroEyebrow, { yPercent: 100, opacity: 0, duration: 0.65 }, 0.05);
				}
				if (heroLines.length) {
					introTl.from(
						heroLines,
						{
							yPercent: 118,
							rotateX: -32,
							opacity: 0,
							transformOrigin: "50% 100%",
							duration: 0.95,
							stagger: 0.09,
						},
						0.12,
					);
				}
				if (heroSub) {
					introTl.from(heroSub, { y: 32, opacity: 0, duration: 0.75 }, 0.34);
				}
				if (heroNavItems.length) {
					introTl.from(heroNavItems, { x: 26, opacity: 0, duration: 0.6, stagger: 0.07 }, 0.38);
				}
				const heroExit = gsap.timeline({
					scrollTrigger: {
						trigger: hero,
						start: "top top",
						end: "bottom top",
						scrub: 0.7,
					},
				});

				const heroTitleWrap = hero.querySelector<HTMLElement>("[data-hero-title-wrap]");
				if (heroTitleWrap) {
					heroExit.to(heroTitleWrap, { scale: 1.18, yPercent: -18, opacity: 0.12, ease: "none" }, 0);
				}
				const heroMeta = hero.querySelector<HTMLElement>("[data-hero-meta]");
				if (heroMeta) {
					heroExit.to(heroMeta, { yPercent: -30, opacity: 0.08, ease: "none" }, 0);
				}
			}

			const watermarks = root.querySelectorAll<HTMLElement>("[data-life-watermark]");
			watermarks.forEach((mark, idx) => {
				const dir = idx % 2 === 0 ? 1 : -1;
				gsap.fromTo(
					mark,
					{ xPercent: -26 * dir, scale: 0.94 },
					{
						xPercent: 26 * dir,
						scale: 1.06,
						ease: "none",
						scrollTrigger: {
							trigger: mark.parentElement,
							start: "top bottom",
							end: "bottom top",
							scrub: 1.1,
						},
					},
				);
			});

			const maskHeadings = root.querySelectorAll<HTMLElement>("[data-life-mask-inner]");
			maskHeadings.forEach((el) => {
				gsap.from(el, {
					yPercent: 112,
					rotateX: -26,
					opacity: 0,
					transformOrigin: "50% 100%",
					duration: 0.85,
					ease: "power4.out",
					scrollTrigger: {
						trigger: el.parentElement,
						start: "top 88%",
						toggleActions: "play none none reverse",
					},
				});
			});

			const copyBlocks = root.querySelectorAll<HTMLElement>("[data-life-copy-fade]");
			copyBlocks.forEach((el) => {
				gsap.from(el, {
					y: 26,
					opacity: 0,
					duration: 0.72,
					ease: "power3.out",
					scrollTrigger: {
						trigger: el,
						start: "top 90%",
						toggleActions: "play none none reverse",
					},
				});
			});

			const curtains = [
				"inset(100% 0% 0% 0%)",
				"inset(0% 100% 0% 0%)",
				"inset(0% 0% 0% 100%)",
			] as const;

			const prints = root.querySelectorAll<HTMLElement>("[data-life-print]");
			prints.forEach((print, idx) => {
				const stage = print.querySelector<HTMLElement>("[data-life-print-stage]");
				const curtain = print.querySelector<HTMLElement>("[data-life-print-curtain]");
				const img = print.querySelector<HTMLImageElement>("img");
				const caption = print.querySelector<HTMLElement>("figcaption");

				const side = idx % 2 === 0 ? -1 : 1;
				const fromClip = curtains[idx % curtains.length];

				const tl = gsap.timeline({
					scrollTrigger: {
						trigger: print,
						start: "top 90%",
						toggleActions: "play none none reverse",
					},
				});

				if (stage) {
					tl.fromTo(
						stage,
						{
							rotateZ: side * 6.5,
							rotateY: side * 14,
							scale: 0.8,
							opacity: 0,
						},
						{
							rotateZ: 0,
							rotateY: 0,
							scale: 1,
							opacity: 1,
							duration: 0.92,
							ease: "back.out(1.2)",
						},
						0,
					);
				}

				if (curtain) {
					tl.fromTo(
						curtain,
						{ clipPath: fromClip },
						{ clipPath: "inset(0% 0% 0% 0%)", duration: 0.95, ease: "power3.inOut" },
						0,
					);
				}

				if (img) {
					tl.fromTo(img, { scale: 1.2 }, { scale: 1, duration: 1.15, ease: "power3.out" }, 0);
				}

				if (caption) {
					tl.fromTo(caption, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power2.out" }, 0.32);
				}
			});

			const velocityTargets = root.querySelectorAll<HTMLElement>("[data-life-velocity]");
			if (velocityTargets.length) {
				const proxy = { skewY: 0, skewX: 0 };
				gsap.set(velocityTargets, { skewY: 0, skewX: 0 });
				const setSkewY = gsap.quickSetter(velocityTargets, "skewY", "deg");
				const setSkewX = gsap.quickSetter(velocityTargets, "skewX", "deg");
				const clampY = gsap.utils.clamp(-8.5, 8.5);
				const clampX = gsap.utils.clamp(-3.5, 3.5);
				const settle = gsap.to(proxy, {
					skewY: 0,
					skewX: 0,
					duration: 0.7,
					ease: "power3.out",
					paused: true,
					onUpdate: () => {
						setSkewY(proxy.skewY);
						setSkewX(proxy.skewX);
					},
				});

				ScrollTrigger.create({
					trigger: "#my-story",
					start: "top bottom",
					end: "bottom top",
					onUpdate(self) {
						const v = self.getVelocity();
						const targetY = clampY(v / -240);
						const targetX = clampX(v / -720);
						if (Math.abs(targetY) > Math.abs(proxy.skewY) || Math.abs(v) > 80) {
							proxy.skewY = targetY;
							proxy.skewX = targetX;
							settle.invalidate().restart();
						}
					},
				});
			}

			ScrollTrigger.batch(root.querySelectorAll<HTMLElement>("[data-activity-reveal]"), {
				start: "top 91%",
				interval: 0.12,
				onEnter: (parts) => {
					gsap.from(parts, { y: 34, opacity: 0, duration: 0.7, stagger: 0.12, ease: "power4.out" });
				},
				once: true,
			});
		}, root);

		return () => ctx.revert();
	});

	// Desktop-only: Dramatic Scrubbed Depth Parallax (42rem+)
	activeMedia.add("(min-width: 42rem) and (prefers-reduced-motion: no-preference)", () => {
		const ctx = gsap.context(() => {
			const depthRanges = {
				near: { from: 115, to: -90 },
				mid: { from: 72, to: -56 },
				far: { from: 40, to: -32 },
			} as const;

			const depthPrints = root.querySelectorAll<HTMLElement>("[data-life-depth]");
			depthPrints.forEach((print) => {
				const layer = print.dataset.lifeDepth;
				const range =
					layer === "near" || layer === "mid" || layer === "far"
						? depthRanges[layer]
						: { from: 40, to: -32 };

				gsap.fromTo(
					print,
					{ y: range.from },
					{
						y: range.to,
						ease: "none",
						scrollTrigger: {
							trigger: print.parentElement,
							start: "top bottom",
							end: "bottom top",
							scrub: 0.85,
						},
					},
				);
			});
			root.querySelectorAll<HTMLElement>("[data-activity-float]").forEach((print, index) => {
				const drift = [19, -12, 27, -16, 11, -21][index] ?? 14;
				gsap.fromTo(print, { y: drift }, {
					y: -drift,
					ease: "none",
					scrollTrigger: {
						trigger: print.parentElement,
						start: "top bottom",
						end: "bottom top",
						scrub: 0.6,
					},
				});
			});
		}, root);

		return () => ctx.revert();
	});
}
