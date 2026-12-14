import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "./hover";

export interface RevealProps {
	children: ReactNode;
	y?: number;
	duration?: number;
	delay?: number;
	threshold?: number;
	rootMargin?: string;
	once?: boolean;
	className?: string;
}

const DEFAULT_REVEAL_THRESHOLD = 0.09;
const DEFAULT_REVEAL_ROOT_MARGIN = "0px 0px -36px 0px";
const SCROLL_REVEAL_EXTRA_DELAY = 0.04;

export function Reveal({
	children,
	y = 18,
	duration = 0.55,
	delay = 0,
	threshold = DEFAULT_REVEAL_THRESHOLD,
	rootMargin = DEFAULT_REVEAL_ROOT_MARGIN,
	once = true,
	className,
}: RevealProps) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el || prefersReducedMotion()) return;

		const effectiveDelay = delay + SCROLL_REVEAL_EXTRA_DELAY;
		const ctx = gsap.context(() => {}, el);
		let revealed = false;

		const play = () => {
			ctx.add(() => {
				gsap.fromTo(
					el,
					{ y, opacity: 0 },
					{
						y: 0,
						opacity: 1,
						duration,
						delay: effectiveDelay,
						ease: "power3.out",
						overwrite: "auto",
						clearProps: "transform,opacity",
					}
				);
			});
		};

		const reset = () => {
			ctx.add(() => {
				gsap.killTweensOf(el);
				gsap.set(el, { y, opacity: 0 });
			});
		};

		if (typeof IntersectionObserver === "undefined") {
			play();
			return () => ctx.revert();
		}

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
						if (!revealed) {
							revealed = true;
							play();
							if (once) observer.disconnect();
						}
					} else if (!once && !entry.isIntersecting) {
						revealed = false;
						reset();
					}
				}
			},
			{ rootMargin, threshold: once ? threshold : [0, threshold] }
		);
		observer.observe(el);

		return () => {
			observer.disconnect();
			ctx.revert();
		};
	}, [y, duration, delay, threshold, rootMargin, once]);

	return (
		<div ref={ref} className={className}>
			{children}
		</div>
	);
}
