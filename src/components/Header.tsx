import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import * as Icons from "lucide-react";
import { useAudioStore } from "@/store/useAudioStore";
import {
	AUDIO_ISLAND_STATE_EVENT,
	AUDIO_ISLAND_SYNC_EVENT,
	AUDIO_ISLAND_TOGGLE_EVENT,
	isArticleTrack,
	isLiveRadioTrack,
	subscribeRadioStreamStatus,
	type RadioStreamStatus,
} from "@/utils/audioSystem";

export interface NavLink {
	key: string;
	href: string;
	text: string;
}

export interface HeaderMinimalProps {
	logoText?: string;
	navLinks?: NavLink[];
	url?: string;
	className?: string;
}

const SCROLL_THRESHOLD = 24;

interface AudioIslandStateDetail {
	open: boolean;
}

function isAudioIslandStateEvent(
	event: Event
): event is CustomEvent<AudioIslandStateDetail> {
	return (
		event instanceof CustomEvent &&
		typeof event.detail === "object" &&
		event.detail !== null &&
		"open" in event.detail &&
		typeof (event.detail as Record<string, unknown>).open === "boolean"
	);
}

export function HeaderMinimal({
	logoText = "Ehsan Pourhadi ",
	navLinks = [],
	url = "/",
	className,
}: HeaderMinimalProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [theme, setTheme] = useState<"light" | "dark">("light");
	const [searchStatus, setSearchStatus] = useState("");
	const [radioStatus, setRadioStatus] = useState<RadioStreamStatus>("idle");
	const [isAudioIslandOpen, setIsAudioIslandOpen] = useState(false);
	const audioReadyRef = useRef(false);
	const pendingAudioToggleRef = useRef(false);
	const barRef = useRef<HTMLDivElement>(null);
	const menuButtonRef = useRef<HTMLButtonElement>(null);
	const themeButtonRef = useRef<HTMLButtonElement>(null);
	const activeThemeTransitionRef = useRef<ViewTransition | null>(null);

	const currentTrack = useAudioStore((state) => state.currentTrack);
	const isPlaying = useAudioStore((state) => state.isPlaying);
	const isRadioActive = isLiveRadioTrack(currentTrack);
	const isArticleActive = isArticleTrack(currentTrack);
	const isRadioConnecting = isRadioActive && radioStatus === "connecting";

	useEffect(() => {
		return subscribeRadioStreamStatus(setRadioStatus);
	}, []);

	useEffect(() => {
		const handleIslandState = (event: Event) => {
			if (isAudioIslandStateEvent(event)) {
				audioReadyRef.current = true;
				setIsAudioIslandOpen(event.detail.open);
				if (pendingAudioToggleRef.current) {
					pendingAudioToggleRef.current = false;
					window.dispatchEvent(new CustomEvent(AUDIO_ISLAND_TOGGLE_EVENT));
				}
			}
		};

		window.addEventListener(AUDIO_ISLAND_STATE_EVENT, handleIslandState);
		window.dispatchEvent(new CustomEvent(AUDIO_ISLAND_SYNC_EVENT));
		return () => {
			window.removeEventListener(AUDIO_ISLAND_STATE_EVENT, handleIslandState);
		};
	}, []);

	const pathname = url.startsWith("http")
		? new URL(url).pathname
		: new URL(url, "https://localhost").pathname;
	const currentPage = pathname.split("/").filter(Boolean)[0] || "/";

	useEffect(() => {
		if (!isOpen) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsOpen(false);
				menuButtonRef.current?.focus();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isOpen]);

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth >= 768) setIsOpen(false);
		};
		const handleScroll = () => {
			setScrolled(window.scrollY > SCROLL_THRESHOLD);
		};

		window.addEventListener("resize", handleResize);
		window.addEventListener("scroll", handleScroll, { passive: true });
		handleScroll();

		const syncThemeFromDocument = () => {
			const currentTheme = document.documentElement.classList.contains("dark") ? "dark" : "light";
			setTheme(currentTheme);
		};

		syncThemeFromDocument();
		document.addEventListener("astro:after-swap", syncThemeFromDocument);
		document.addEventListener("astro:page-load", syncThemeFromDocument);

		return () => {
			window.removeEventListener("resize", handleResize);
			window.removeEventListener("scroll", handleScroll);
			document.removeEventListener("astro:after-swap", syncThemeFromDocument);
			document.removeEventListener("astro:page-load", syncThemeFromDocument);
		};
	}, []);

	useEffect(() => {
		const barEl = barRef.current;
		if (!barEl) return;

		const updateDockTop = () => {
			const bottom = Math.round(barEl.getBoundingClientRect().bottom);
			document.documentElement.style.setProperty("--header-dock-top", `${bottom}px`);
		};

		updateDockTop();
		const observer = new ResizeObserver(updateDockTop);
		observer.observe(barEl);
		barEl.addEventListener("transitionend", updateDockTop);
		window.addEventListener("resize", updateDockTop, { passive: true });

		return () => {
			observer.disconnect();
			barEl.removeEventListener("transitionend", updateDockTop);
			window.removeEventListener("resize", updateDockTop);
		};
	}, [scrolled]);

	const commitThemeToDom = (nextTheme: "light" | "dark") => {
		const isDark = nextTheme === "dark";
		const root = document.documentElement;
		root.classList.toggle("dark", isDark);
		root.classList.toggle("light", !isDark);
		root.dataset.theme = nextTheme;
		try {
			localStorage.setItem("theme", nextTheme);
		} catch {
			// Ignore storage errors in restricted contexts.
		}
	};

	const toggleTheme = async () => {
		const newTheme: "light" | "dark" = theme === "dark" ? "light" : "dark";
		const buttonEl = themeButtonRef.current;
		const prefersReducedMotion =
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const supportsViewTransition =
			typeof document !== "undefined" &&
			typeof document.startViewTransition === "function";

		if (!buttonEl || prefersReducedMotion || !supportsViewTransition) {
			setTheme(newTheme);
			commitThemeToDom(newTheme);
			return;
		}

		const { top, left, width, height } = buttonEl.getBoundingClientRect();
		const x = left + width / 2;
		const y = top + height / 2;
		const maxRadius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y)
		);

		const root = document.documentElement;
		root.classList.add("theme-transitioning");

		const transition = document.startViewTransition(() => {
			flushSync(() => {
				setTheme(newTheme);
			});
			commitThemeToDom(newTheme);
		});
		activeThemeTransitionRef.current = transition;

		try {
			await transition.ready;
			root.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${maxRadius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 450,
					easing: "ease-in-out",
					pseudoElement: "::view-transition-new(root)",
				}
			);
		} catch {
			// Transition was skipped or aborted; theme state is already committed.
		} finally {
			try {
				await transition.finished;
			} catch {
				// Ignore aborted transition rejection.
			}
			if (activeThemeTransitionRef.current === transition) {
				activeThemeTransitionRef.current = null;
				root.classList.remove("theme-transitioning");
			}
		}
	};

	const handleSearchClick = () => {
		const search = document.querySelector<HTMLElement>("[data-docsearch]");
		const button = search?.querySelector<HTMLButtonElement>(".DocSearch-Button");
		if (search && button) {
			search.dataset.restoreHeaderFocus = "true";
			setSearchStatus("");
			button.click();
			return;
		}

		setSearchStatus(
			search?.dataset.docsearch === "failed"
				? "Search could not load. Reload the page to try again."
				: "Search is loading. Try again in a moment.",
		);
	};

	const handleRadioToggle = () => {
		setIsOpen(false);
		if (!audioReadyRef.current) {
			pendingAudioToggleRef.current = !pendingAudioToggleRef.current;
			return;
		}
		window.dispatchEvent(new CustomEvent(AUDIO_ISLAND_TOGGLE_EVENT));
	};

	const brandLabel = logoText.trim() === "Ehsan Pourhadi" ? "Ehsan Pourhadi" : logoText.trim();
	const radioAriaLabel = isAudioIslandOpen
		? "Hide global audio player"
		: isArticleActive && isPlaying
			? "Show audio player (article narration playing)"
			: isPlaying
				? "Show audio player (currently playing)"
				: "Open AZ-Radi0 live stream player";
	const radioTitle = isRadioConnecting
		? "AZ-Radi0 · Tuning..."
		: isArticleActive
			? `Article Audio · ${currentTrack?.title ?? "Playing"}`
			: isPlaying
				? "Audio playing · toggle player"
				: "AZ-Radi0 · 24/7 AI Radio";

	return (
		<header className={cn("pointer-events-none fixed inset-x-0 top-0 z-50", className)}>
			<div
				className={cn(
					"transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
					scrolled ? "px-3 pt-1.5 sm:px-4 sm:pt-2" : "px-0 pt-0"
				)}
			>
				<div
					ref={barRef}
					data-site-header-bar
					className={cn(
						"pointer-events-auto mx-auto transition-[max-width,border-radius,background-color,border-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
						scrolled
							? "max-w-6xl rounded-full border border-ink/15 bg-paper/85 text-ink shadow-2xl shadow-ink/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#0a0907]/85 dark:text-foreground dark:shadow-black/50"
							: cn(
									"max-w-full rounded-none border-0 shadow-none",
									currentPage === "/"
										? "bg-transparent text-ink"
										: "bg-paper/95 text-ink backdrop-blur-xs dark:bg-background/95 dark:text-foreground"
								)
					)}
				>
					<div
						className={cn(
							"flex items-center justify-between gap-3 transition-[padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
							scrolled ? "px-4 py-1.5 md:px-6 md:py-2" : "container py-3 md:py-4"
						)}
					>
						<div className="flex min-w-0 shrink-0 items-center gap-3">
							<a
								className="font-pixel group relative inline-flex items-center gap-2.5 leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
								href="/"
								aria-label={brandLabel}
							>
								<svg
									width="24"
									height="24"
									className={cn(
										"shrink-0 text-current transition-[width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
										scrolled ? "size-5" : "size-7 md:size-8"
									)}
									viewBox="0 0 27.8 26.7"
									aria-hidden="true"
								>
									<path
										fill="currentColor"
										d="M0.5,19.4C0.2,19,0,18.7,0,18.2c0-0.4,0.2-0.8,0.5-1.1L17.1,0.5C17.4,0.2,17.8,0,18.2,0c0.4,0,0.8,0.2,1.1,0.5 c0.3,0.3,0.5,0.7,0.5,1.1c0,0.4-0.2,0.8-0.5,1.1L2.7,19.4c-0.3,0.3-0.7,0.5-1.1,0.5C1.2,19.8,0.8,19.7,0.5,19.4z M12.4,25.6 c-0.3,0.3-0.8,0.6-1.3,0.8s-1,0.3-1.5,0.3c-0.5,0-1.1-0.1-1.6-0.3c-0.5-0.2-1.1-0.5-1.5-1l-2.1-2.1c-0.4-0.4-0.6-0.8-0.5-1.2 c0.1-0.4,0.4-0.8,0.9-1.3L20.6,5c0.3-0.3,0.7-0.5,1.1-0.5c0.4,0,0.8,0.2,1.1,0.5c0.3,0.3,0.5,0.7,0.5,1.1c0,0.4-0.2,0.8-0.5,1.1 l-15,15L9,23.4c0.2,0.2,0.4,0.2,0.6,0.2c0.2,0,0.5-0.1,0.7-0.4L25.1,8.4C25.4,8.1,25.8,8,26.2,8c0.4,0,0.8,0.2,1.1,0.5 c0.3,0.3,0.5,0.7,0.5,1.1c0,0.4-0.2,0.8-0.5,1.1L12.4,25.6z"
									/>
								</svg>
								<span
									className={cn(
										"whitespace-nowrap leading-none tracking-[-0.03em] transition-[font-size] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
										scrolled ? "text-sm md:text-base" : "text-lg md:text-2xl"
									)}
								>
									{brandLabel}
								</span>
							</a>
						</div>

						<nav
							className={cn(
								"hidden items-center md:flex",
								scrolled ? "gap-5 lg:gap-6" : "gap-7"
							)}
							aria-label="Main"
						>
							{navLinks.map((link) => (
								<a
									key={link.key}
									href={link.href}
									data-game-nav-link
									data-nav-sweep
									className={cn(
										"label-mono relative py-0.5 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current",
										currentPage === link.key ? "underline decoration-brand decoration-2" : ""
									)}
								>
									{link.text}
								</a>
							))}
						</nav>

						<div className="flex shrink-0 items-center gap-0.5 md:gap-1">
							<button
								type="button"
								onClick={handleRadioToggle}
								aria-expanded={isAudioIslandOpen}
								aria-controls="global-audio-island"
								aria-label={radioAriaLabel}
								title={radioTitle}
								className={cn(
									"relative inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
									isAudioIslandOpen
										? "bg-ink text-paper dark:bg-foreground dark:text-background"
										: isPlaying
											? "bg-ink/10 text-ink hover:bg-ink/15 dark:bg-white/15 dark:text-foreground dark:hover:bg-white/20"
											: scrolled
												? "hover:bg-ink/10 dark:hover:bg-white/10"
												: "hover:bg-ink/10 dark:hover:bg-white/10"
								)}
							>
								{isArticleActive ? (
									<Icons.Headphones className="size-4 shrink-0" aria-hidden="true" />
								) : (
									<Icons.Radio className="size-4 shrink-0" aria-hidden="true" />
								)}
								{(isPlaying || isRadioConnecting) && (
									<span
										className="pointer-events-none absolute top-2 right-2 flex items-center justify-center"
										aria-hidden="true"
									>
										<span
											className={cn(
												"relative inline-flex size-2",
												isArticleActive ? "bg-pink-ink dark:bg-pink" : "bg-tomato"
											)}
										>
											<span
												className={cn(
													"absolute inset-0 opacity-75 motion-safe:animate-ping motion-reduce:hidden",
													isArticleActive ? "bg-pink-ink dark:bg-pink" : "bg-tomato"
												)}
											/>
										</span>
									</span>
								)}
							</button>

							<button
								type="button"
								id="header-docsearch"
								onClick={handleSearchClick}
								className={cn(
									"inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
									scrolled
										? "hover:bg-ink/10 dark:hover:bg-white/10"
										: "hover:bg-ink/10 dark:hover:bg-white/10"
								)}
								title="Search (Ctrl+K)"
								aria-label="Search (Ctrl+K)"
							>
								<Icons.Search className="size-4 shrink-0" aria-hidden="true" />
							</button>
							<span role="status" className={searchStatus ? "absolute right-4 top-full z-50 mt-2 max-w-64 rounded-md border border-border bg-card p-3 text-sm text-card-foreground shadow-sm" : "sr-only"}>
								{searchStatus}
							</span>

							<button
								ref={themeButtonRef}
								type="button"
								onClick={toggleTheme}
								className={cn(
									"inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current",
									scrolled
										? "hover:bg-ink/10 dark:hover:bg-white/10"
										: "hover:bg-ink/10 dark:hover:bg-white/10"
								)}
								title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
								aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
							>
								{theme === "dark" ? (
									<Icons.Moon className="size-4 shrink-0" aria-hidden="true" />
								) : (
									<Icons.Sun className="size-4 shrink-0" aria-hidden="true" />
								)}
							</button>

							<button
								ref={menuButtonRef}
								type="button"
								onClick={() => setIsOpen(!isOpen)}
								className={cn(
									"inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current md:hidden",
									scrolled
										? "hover:bg-ink/10 dark:hover:bg-white/10"
										: "hover:bg-ink/10 dark:hover:bg-white/10"
								)}
								aria-label={isOpen ? "Close menu" : "Open menu"}
								aria-expanded={isOpen}
							>
								{isOpen ? (
									<Icons.X className="size-4 shrink-0" aria-hidden="true" />
								) : (
									<Icons.Menu className="size-4 shrink-0" aria-hidden="true" />
								)}
							</button>
						</div>
					</div>
				</div>
			</div>

			{isOpen && (
				<div className={cn("pointer-events-auto md:hidden", scrolled ? "mx-auto max-w-6xl px-3 sm:px-4" : "container")}>
					<div
						className={cn(
							"on-paper bg-cream mt-2 flex flex-col divide-y-[1.5px] divide-ink overflow-hidden",
							scrolled ? "rounded-2xl border-[1.5px] border-ink shadow-2xl shadow-ink/15" : "hard"
						)}
					>
						<div className="flex items-center gap-3 border-b-[1.5px] border-ink px-2.5 py-1.5">
							<span className="size-2.5 shrink-0 border-[1.5px] border-ink bg-tomato" aria-hidden="true" />
							<span className="stripes h-[11px] flex-1" aria-hidden="true" />
							<span className="font-pixel text-xs leading-none">DIRECTORY</span>
							<span className="stripes h-[11px] flex-1" aria-hidden="true" />
						</div>
						{navLinks.map((link) => (
							<a
								key={link.key}
								href={link.href}
								data-game-nav-link
								onClick={() => setIsOpen(false)}
								className={cn(
									"label-mono flex items-center justify-between px-4 py-3.5 text-ink transition-colors hover:bg-mustard focus-visible:bg-mustard focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ink",
									currentPage === link.key ? "bg-mustard font-bold" : ""
								)}
							>
								<span>{link.text}</span>
								<Icons.ArrowUpRight className="size-3.5 shrink-0" />
							</a>
						))}
					</div>
				</div>
			)}
		</header>
	);
}
