import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const REQUIRED_SCROLL_ATTEMPTS = 10;
const TICK_THROTTLE_MS = 160;
const ATTEMPT_RESET_MS = 3500;
const BOTTOM_THRESHOLD_PX = 12;
const TOUCH_PULL_THRESHOLD_PX = 18;

const DUCKS_COPY =
	"You kept scrolling ten times past the bottom, so you earned an audience with the rubber ducks on my desk that do the real debugging.";

const DUCKS_ALT =
	'Ehsan\'s desk collection of rubber ducks, including tiny yellow ducks, a purple unicorn, a duck in sunglasses holding a gold blaster, a teal duck in a "TALK ABOUT IT" sweater, a rocket, an astronaut, and a Santa-hat duck.';

function isAtPageBottom(): boolean {
	const scrollableHeight = Math.max(
		0,
		document.documentElement.scrollHeight - window.innerHeight
	);
	return window.scrollY >= scrollableHeight - BOTTOM_THRESHOLD_PX;
}

function prefersReducedMotion(): boolean {
	if (document.documentElement.dataset.motion === "reduced") {
		return true;
	}
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ScrollBottomEasterEgg() {
	const [isRevealed, setIsRevealed] = useState(false);
	const sectionRef = useRef<HTMLElement | null>(null);
	const attemptsRef = useRef(0);
	const lastTickTimeRef = useRef(0);
	const touchStartYRef = useRef<number | null>(null);
	const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
	const revealedRef = useRef(false);

	revealedRef.current = isRevealed;

	useEffect(() => {
		const clearResetTimer = () => {
			if (resetTimerRef.current !== null) {
				clearTimeout(resetTimerRef.current);
				resetTimerRef.current = null;
			}
		};

		const resetAttempts = () => {
			attemptsRef.current = 0;
			clearResetTimer();
		};

		const registerBottomAttempt = () => {
			if (revealedRef.current) {
				return;
			}

			const now = Date.now();
			if (now - lastTickTimeRef.current < TICK_THROTTLE_MS) {
				return;
			}
			lastTickTimeRef.current = now;

			attemptsRef.current += 1;
			if (attemptsRef.current >= REQUIRED_SCROLL_ATTEMPTS) {
				resetAttempts();
				setIsRevealed(true);
				return;
			}

			clearResetTimer();
			resetTimerRef.current = setTimeout(() => {
				attemptsRef.current = 0;
				resetTimerRef.current = null;
			}, ATTEMPT_RESET_MS);
		};

		const handleWheel = (event: WheelEvent) => {
			if (revealedRef.current) {
				return;
			}

			if (event.deltaY > 0 && isAtPageBottom()) {
				registerBottomAttempt();
			} else if (event.deltaY < 0 && !isAtPageBottom()) {
				resetAttempts();
			}
		};

		const handleTouchStart = (event: TouchEvent) => {
			if (revealedRef.current) {
				return;
			}
			const firstTouch = event.touches[0];
			touchStartYRef.current = firstTouch ? firstTouch.clientY : null;
		};

		const handleTouchMove = (event: TouchEvent) => {
			if (revealedRef.current || touchStartYRef.current === null) {
				return;
			}
			const firstTouch = event.touches[0];
			if (!firstTouch) {
				return;
			}

			const pullDistance = touchStartYRef.current - firstTouch.clientY;
			if (pullDistance >= TOUCH_PULL_THRESHOLD_PX && isAtPageBottom()) {
				touchStartYRef.current = firstTouch.clientY;
				registerBottomAttempt();
			} else if (pullDistance < -TOUCH_PULL_THRESHOLD_PX && !isAtPageBottom()) {
				resetAttempts();
			}
		};

		const handleTouchEnd = () => {
			touchStartYRef.current = null;
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape" && revealedRef.current) {
				setIsRevealed(false);
			}
		};

		const handleBeforeSwap = () => {
			resetAttempts();
			setIsRevealed(false);
		};

		window.addEventListener("wheel", handleWheel, { passive: true });
		window.addEventListener("touchstart", handleTouchStart, { passive: true });
		window.addEventListener("touchmove", handleTouchMove, { passive: true });
		window.addEventListener("touchend", handleTouchEnd, { passive: true });
		window.addEventListener("keydown", handleKeyDown);
		document.addEventListener("astro:before-swap", handleBeforeSwap);

		return () => {
			window.removeEventListener("wheel", handleWheel);
			window.removeEventListener("touchstart", handleTouchStart);
			window.removeEventListener("touchmove", handleTouchMove);
			window.removeEventListener("touchend", handleTouchEnd);
			window.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("astro:before-swap", handleBeforeSwap);
			clearResetTimer();
		};
	}, []);

	useEffect(() => {
		if (!isRevealed) {
			return;
		}
		const frameId = requestAnimationFrame(() => {
			sectionRef.current?.scrollIntoView({
				behavior: prefersReducedMotion() ? "auto" : "smooth",
				block: "end",
			});
		});
		return () => cancelAnimationFrame(frameId);
	}, [isRevealed]);

	return (
		<section
			ref={sectionRef}
			id="rubber-ducks-easter-egg"
			aria-label="Desk rubber ducks Easter egg"
			aria-hidden={!isRevealed}
			className={`grid overflow-hidden bg-cream text-ink transition-[grid-template-rows,opacity] duration-500 ease-out motion-reduce:transition-none dark:bg-[var(--ink)] dark:text-paper ${
				isRevealed
					? "pointer-events-auto grid-rows-[1fr] opacity-100"
					: "pointer-events-none grid-rows-[0fr] opacity-0"
			}`}
		>
			<div className="min-h-0 overflow-hidden" aria-live="polite">
				{isRevealed ? (
					<div className="container border-t border-ink/15 pt-8 pb-0 dark:border-paper/15">
						<div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
							<div className="flex w-full items-start justify-between gap-4 sm:items-center">
								<p className="mx-auto max-w-2xl font-mono text-sm leading-relaxed text-ink dark:text-paper">
									{DUCKS_COPY}
								</p>
								<button
									type="button"
									onClick={() => setIsRevealed(false)}
									aria-label="Hide rubber ducks"
									className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center text-ink/75 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:text-paper/75 dark:hover:text-paper dark:focus-visible:outline-mustard"
								>
									<X className="size-4" aria-hidden="true" />
								</button>
							</div>
							<img
								src="/img/rubber-ducks-desk.png"
								alt={DUCKS_ALT}
								width={1024}
								height={341}
								loading="lazy"
								decoding="async"
								className="mt-5 block h-auto w-full max-w-3xl select-none object-contain"
							/>
						</div>
					</div>
				) : null}
			</div>
		</section>
	);
}
