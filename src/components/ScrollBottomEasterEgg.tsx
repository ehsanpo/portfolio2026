import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PixelWorld } from "./pixelworld";

export default function ScrollBottomEasterEgg() {
	const [showBanner, setShowBanner] = useState(false);
	const [, setExtraScrollAttempts] = useState(0);
	const [lastWheelTime, setLastWheelTime] = useState(0);
	const [lastScrollPos, setLastScrollPos] = useState(0);

	useEffect(() => {
		let attemptTimeout: NodeJS.Timeout;
		const THROTTLE_MS = 300;

		const handleWheel = (e: WheelEvent) => {
			const now = Date.now();

			if (now - lastWheelTime < THROTTLE_MS) {
				return;
			}
			setLastWheelTime(now);

			const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
			const scrollPosition = window.scrollY;
			const isAtBottom = scrollPosition >= scrollableHeight - 10;

			if (isAtBottom && e.deltaY > 0) {
				setExtraScrollAttempts((prev) => {
					const newAttempts = prev + 1;

					if (newAttempts > 7) {
						setShowBanner(true);
					}

					return newAttempts;
				});

				clearTimeout(attemptTimeout);
				attemptTimeout = setTimeout(() => {
					setExtraScrollAttempts(0);
				}, 2000);
			} else if (!isAtBottom && e.deltaY < 0) {
				setExtraScrollAttempts(0);
				setShowBanner(false);
			}

			setLastScrollPos(scrollPosition);
		};

		const handleScroll = () => {
			const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
			const scrollPosition = window.scrollY;
			const isAtBottom = scrollPosition >= scrollableHeight - 10;

			if (!isAtBottom && scrollPosition < lastScrollPos) {
				setExtraScrollAttempts(0);
				setShowBanner(false);
			}

			setLastScrollPos(scrollPosition);
		};

		window.addEventListener("wheel", handleWheel, { passive: true });
		window.addEventListener("scroll", handleScroll);
		return () => {
			window.removeEventListener("wheel", handleWheel);
			window.removeEventListener("scroll", handleScroll);
			clearTimeout(attemptTimeout);
		};
	}, [lastWheelTime, lastScrollPos]);

	return (
		<motion.div
			className="pointer-events-auto relative z-40 m-0 mt-0 hidden overflow-hidden border-0 p-0 shadow-none"
			id="pixelworld"
			initial={{ y: "100%" }}
			animate={{
				y: showBanner ? "0%" : "100%",
				display: showBanner ? "block" : "none",
				opacity: showBanner ? 1 : 0,
			}}
			transition={{ duration: 0.6, ease: "easeOut" }}
		>
			<div className="flex items-center justify-between gap-3 bg-ink px-3 py-1.5 text-cream">
				<span className="font-pixel text-xs leading-none">PIXEL WORLD / BASEMENT LEVEL</span>
				<button
					type="button"
					onClick={() => setShowBanner(false)}
					className="cursor-pointer bg-paper px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
				>
					Close
				</button>
			</div>
			<PixelWorld className="mt-0 border-0" />
		</motion.div>
	);
}
