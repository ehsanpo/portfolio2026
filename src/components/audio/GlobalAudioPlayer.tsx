import { useAudioStore } from "@/store/useAudioStore";
import {
	memo,
	useCallback,
	useEffect,
	useRef,
	useState,
	type KeyboardEvent as ReactKeyboardEvent,
	type MouseEvent as ReactMouseEvent,
	type PointerEvent as ReactPointerEvent,
	type ReactNode,
} from "react";
import {
	ArrowUpRight,
	ChevronDown,
	Pause,
	Play,
	Radio,
	RotateCcw,
	RotateCw,
	SkipBack,
	SkipForward,
	Volume2,
	VolumeX,
	X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
	ARTICLE_PLAYBACK_RATES,
	AUDIO_ISLAND_OPEN_EVENT,
	AUDIO_ISLAND_STATE_EVENT,
	AUDIO_ISLAND_SYNC_EVENT,
	AUDIO_ISLAND_TOGGLE_EVENT,
	audioManager,
	AZ_RADIO_TRACK,
	fetchAzRadioNowPlaying,
	isArticleTrack,
	isLiveRadioTrack,
	setRadioStreamStatus,
	subscribeRadioStreamStatus,
	toggleAzRadioStream,
	type RadioNowPlaying,
	type RadioStreamStatus,
} from "@/utils/audioSystem";
import { playDeckClick } from "@/utils/deckClickSfx";

const SCROLL_THRESHOLD = 24;
const NOW_PLAYING_POLL_MS = 30_000;
const SKIP_SECONDS = 15;
const SEEK_SEGMENTS = 24;
const TUNER_MARKS = [88, 92, 98, 104, 108] as const;

type IslandMode = "minimal" | "full";

interface AudioIslandOpenDetail {
	mode?: IslandMode;
}

function getRequestedIslandMode(event: Event): IslandMode | null {
	if (!(event instanceof CustomEvent) || typeof event.detail !== "object" || event.detail === null) {
		return null;
	}
	const mode = (event.detail as AudioIslandOpenDetail).mode;
	return mode === "minimal" || mode === "full" ? mode : null;
}

function formatNowPlaying(track: RadioNowPlaying | null): string | null {
	if (!track) return null;
	if (track.artist && track.title) return `${track.artist} · ${track.title}`;
	return track.title || track.artist || null;
}

function formatTime(seconds: number): string {
	if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
	const mins = Math.floor(seconds / 60);
	const secs = Math.floor(seconds % 60);
	return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface TelescopingAntennaProps {
	extended: boolean;
}

const TelescopingAntenna = memo(function TelescopingAntenna({ extended }: TelescopingAntennaProps) {
	return (
		<div
			aria-hidden="true"
			className="pointer-events-none absolute right-4 bottom-[calc(100%-2px)] z-0 flex flex-col items-center"
		>
			<div
				className={cn(
					"flex origin-bottom rotate-[9deg] flex-col items-center transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
					extended ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0"
				)}
			>
				<span
					className="block size-[6px] rounded-full shadow-[0_1px_2px_rgba(0,0,0,0.55)]"
					style={{
						background:
							"radial-gradient(circle at 35% 30%, #ffffff 0%, #d4d0c7 48%, #5e5a52 100%)",
					}}
				/>
				<span
					className="block h-[14px] w-[1.5px] shadow-[1px_0_2px_rgba(0,0,0,0.35)]"
					style={{
						background:
							"linear-gradient(90deg, #6e6a62 0%, #f7f5f0 38%, #aba69d 68%, #47443e 100%)",
					}}
				/>
				<span
					className="block h-[12px] w-[2.5px] shadow-[1px_0_2px_rgba(0,0,0,0.4)]"
					style={{
						background:
							"linear-gradient(90deg, #635f58 0%, #f0ede6 36%, #9e9990 66%, #3f3c37 100%)",
					}}
				/>
				<span
					className="block h-[10px] w-[3.5px] shadow-[1px_0_2px_rgba(0,0,0,0.45)]"
					style={{
						background:
							"linear-gradient(90deg, #57534d 0%, #e7e3db 36%, #8f8a81 66%, #35322e 100%)",
					}}
				/>
			</div>
			<span
				className="block h-[5px] w-[10px] rounded-t-[2px] shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_1px_2px_rgba(0,0,0,0.5)]"
				style={{
					background:
						"linear-gradient(90deg, #5e5a53 0%, #dfdbd2 35%, #9c978e 70%, #3d3a35 100%)",
				}}
			/>
		</div>
	);
});

interface TapeReelSvgProps {
	isPlaying: boolean;
	spinDurationSec: number;
}

const TapeReelSvg = memo(function TapeReelSvg({ isPlaying, spinDurationSec }: TapeReelSvgProps) {
	return (
		<svg
			viewBox="0 0 36 36"
			className="audio-deck-reel size-[34px] shrink-0"
			style={{
				animationDuration: `${spinDurationSec}s`,
				animationPlayState: isPlaying ? "running" : "paused",
			}}
			aria-hidden="true"
		>
			<circle cx="18" cy="18" r="16" fill="#1e1b17" stroke="#575148" strokeWidth="1.2" />
			<circle cx="18" cy="18" r="12.5" fill="#12100d" stroke="#787166" strokeWidth="0.9" />
			<g stroke="#c4bcb0" strokeWidth="1.4" strokeLinecap="round">
				<line x1="18" y1="6.5" x2="18" y2="11" />
				<line x1="18" y1="25" x2="18" y2="29.5" />
				<line x1="8" y1="12.2" x2="12" y2="14.5" />
				<line x1="24" y1="21.5" x2="28" y2="23.8" />
				<line x1="28" y1="12.2" x2="24" y2="14.5" />
				<line x1="12" y1="21.5" x2="8" y2="23.8" />
			</g>
			<circle cx="18" cy="18" r="6.2" fill="#2a2621" stroke="#b5ada0" strokeWidth="1" />
			<g fill="#e5dfd5">
				<rect x="17.1" y="12.6" width="1.8" height="2.4" rx="0.4" />
				<rect x="17.1" y="21" width="1.8" height="2.4" rx="0.4" />
				<rect x="12.6" y="17.1" width="2.4" height="1.8" rx="0.4" />
				<rect x="21" y="17.1" width="2.4" height="1.8" rx="0.4" />
			</g>
			<circle cx="18" cy="18" r="2.8" fill="#0d0c0a" />
		</svg>
	);
});

interface CassetteBayProps {
	isPlaying: boolean;
	playbackRate: number;
	isArticle: boolean;
}

const CassetteBay = memo(function CassetteBay({
	isPlaying,
	playbackRate,
	isArticle,
}: CassetteBayProps) {
	const safeRate = Number.isFinite(playbackRate) && playbackRate > 0 ? playbackRate : 1;
	const spinDurationSec = Number((3.2 / safeRate).toFixed(2));

	return (
		<div
			className="audio-deck-bay flex h-[58px] w-full items-center justify-between rounded-[6px] px-3 py-1.5 select-none"
			aria-hidden="true"
		>
			<div className="relative flex h-full w-full items-center justify-between rounded-[4px] bg-[#1a1714] px-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.85)]">
				<span className="absolute top-1 left-2 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#a89f91]">
					{isArticle ? "EX60 · VOICE" : "EX60 · CrO2"}
				</span>
				<span className="absolute top-1 right-2 font-mono text-[8px] font-semibold tracking-[0.14em] text-[#a89f91]">
					AZ-00
				</span>

				<span className="size-1.5 rounded-full bg-[#2e2a24] shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)]" />

				<div className="relative mx-2 mt-2 flex flex-1 items-center justify-center gap-5 rounded-[4px] bg-[#0b0a08] px-3 py-0.5 shadow-[inset_0_1px_4px_rgba(0,0,0,0.9)]">
					<div
						className="pointer-events-none absolute inset-x-10 top-1/2 h-[14px] -translate-y-1/2 rounded-[2px] opacity-85"
						style={{
							background:
								"linear-gradient(180deg, #2b231b 0%, #16110d 50%, #261f18 100%)",
						}}
					/>
					<div className="relative z-10">
						<TapeReelSvg isPlaying={isPlaying} spinDurationSec={spinDurationSec} />
					</div>
					<div className="relative z-10 flex flex-col items-center gap-0.5">
						<span className="h-[1px] w-7 bg-[#635b50]/65" />
						<span className="font-mono text-[7px] tracking-[0.18em] text-[#b3aa9c]">
							{isPlaying ? "RUN" : "STBY"}
						</span>
						<span className="h-[1px] w-7 bg-[#635b50]/65" />
					</div>
					<div className="relative z-10">
						<TapeReelSvg isPlaying={isPlaying} spinDurationSec={spinDurationSec} />
					</div>
				</div>

				<span className="size-1.5 rounded-full bg-[#2e2a24] shadow-[inset_0_1px_1px_rgba(0,0,0,0.8)]" />
			</div>
		</div>
	);
});

interface TunerBayProps {
	radioStatus: RadioStreamStatus;
	isPlaying: boolean;
}

const TunerBay = memo(function TunerBay({ radioStatus, isPlaying }: TunerBayProps) {
	const needleLeftPercent =
		radioStatus === "connecting" ? 38 : radioStatus === "error" ? 22 : 54;
	const activeBars =
		radioStatus === "live"
			? 4
			: radioStatus === "connecting"
				? 2
				: radioStatus === "error"
					? 1
					: isPlaying
						? 3
						: 0;
	const statusTag =
		radioStatus === "live"
			? "STEREO"
			: radioStatus === "connecting"
				? "SYNC"
				: radioStatus === "error"
					? "ERR"
					: "STBY";

	return (
		<div
			className="audio-deck-bay flex h-[58px] w-full items-center gap-3 rounded-[6px] px-3 py-1.5 select-none"
			aria-hidden="true"
		>
			<div className="relative flex h-full min-w-0 flex-1 flex-col justify-between py-0.5">
				<div className="flex items-center justify-between font-mono text-[9px] font-semibold tracking-wider text-[#e5dfd3] tabular-nums">
					{TUNER_MARKS.map((freq) => (
						<span key={freq}>{freq}</span>
					))}
					<span className="text-[8px] text-[#a89f91]">MHz</span>
				</div>

				<div className="relative flex h-5 items-end justify-between">
					{Array.from({ length: 21 }, (_, idx) => (
						<span
							key={idx}
							className={cn(
								"w-[1px] rounded-full",
								idx % 5 === 0 ? "h-3.5 bg-[#d8d1c4]/85" : "h-2 bg-[#8f877a]/55"
							)}
						/>
					))}

					<div
						className="pointer-events-none absolute top-0 bottom-0 w-[2px] -translate-x-1/2 rounded-full bg-tomato transition-[left] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
						style={{
							left: `${needleLeftPercent}%`,
							boxShadow:
								radioStatus === "live" || isPlaying
									? "0 0 8px 1px rgba(242, 103, 79, 0.85)"
									: "0 0 3px rgba(242, 103, 79, 0.45)",
						}}
					/>
				</div>
			</div>

			<div className="flex h-full shrink-0 flex-col items-end justify-between border-l border-white/10 pl-2.5 py-0.5">
				<span
					className={cn(
						"font-mono text-[8px] font-bold tracking-[0.14em]",
						radioStatus === "error"
							? "text-tomato"
							: radioStatus === "live"
								? "text-mustard"
								: "text-[#b5ada0]"
					)}
				>
					{statusTag}
				</span>

				<div className="flex items-end gap-[3px]">
					{[8, 12, 16, 20].map((barHeight, idx) => {
						const lit = idx < activeBars;
						return (
							<span
								key={barHeight}
								className={cn(
									"w-[4px] rounded-[1px] transition-colors duration-200",
									lit && radioStatus === "error"
										? "bg-tomato"
										: lit
											? "bg-[#f08e3a]"
											: "bg-white/12",
									lit && radioStatus === "connecting" && "audio-deck-signal-pulse"
								)}
								style={{ height: `${barHeight}px` }}
							/>
						);
					})}
				</div>
			</div>
		</div>
	);
});

interface SegmentedSeekBarProps {
	canSeek: boolean;
	isLive: boolean;
	isArticle: boolean;
	isPlaying: boolean;
	progress: number;
	currentTime: number;
	duration: number;
	currentTimeLabel: string;
	totalTimeLabel: string;
	onSeek: (nextSeconds: number) => void;
}

const SegmentedSeekBar = memo(function SegmentedSeekBar({
	canSeek,
	isLive,
	isArticle,
	isPlaying,
	progress,
	currentTime,
	duration,
	currentTimeLabel,
	totalTimeLabel,
	onSeek,
}: SegmentedSeekBarProps) {
	const trackRef = useRef<HTMLDivElement | null>(null);
	const draggingRef = useRef(false);

	const seekFromClientX = useCallback(
		(clientX: number) => {
			if (!canSeek || !trackRef.current || duration <= 0) return;
			const rect = trackRef.current.getBoundingClientRect();
			if (rect.width <= 0) return;
			const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
			onSeek(ratio * duration);
		},
		[canSeek, duration, onSeek]
	);

	const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (!canSeek) return;
		draggingRef.current = true;
		event.currentTarget.setPointerCapture(event.pointerId);
		seekFromClientX(event.clientX);
	};

	const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (!draggingRef.current || !canSeek) return;
		seekFromClientX(event.clientX);
	};

	const handlePointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
		if (!draggingRef.current) return;
		draggingRef.current = false;
		if (event.currentTarget.hasPointerCapture(event.pointerId)) {
			event.currentTarget.releasePointerCapture(event.pointerId);
		}
	};

	const handleKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
		if (!canSeek || duration <= 0) return;
		let delta: number | null = null;
		let absolute: number | null = null;

		switch (event.key) {
			case "ArrowLeft":
			case "ArrowDown":
				delta = -5;
				break;
			case "ArrowRight":
			case "ArrowUp":
				delta = 5;
				break;
			case "PageDown":
				delta = -SKIP_SECONDS;
				break;
			case "PageUp":
				delta = SKIP_SECONDS;
				break;
			case "Home":
				absolute = 0;
				break;
			case "End":
				absolute = duration;
				break;
			default:
				return;
		}

		event.preventDefault();
		const next =
			absolute !== null
				? absolute
				: Math.min(duration, Math.max(0, currentTime + (delta ?? 0)));
		onSeek(next);
	};

	const litSegments = isLive
		? isPlaying
			? SEEK_SEGMENTS
			: 0
		: Math.round((progress / 100) * SEEK_SEGMENTS);

	return (
		<div className="flex h-[26px] items-center gap-2">
			<span className="w-8 shrink-0 text-right font-mono text-[10px] font-semibold text-[var(--deck-ink-muted)] tabular-nums">
				{isLive ? (isPlaying ? "ON" : "OFF") : currentTimeLabel}
			</span>

			<div
				ref={trackRef}
				role="slider"
				tabIndex={canSeek ? 0 : -1}
				aria-label={isArticle ? "Seek article narration" : "Seek track"}
				aria-valuemin={0}
				aria-valuemax={Math.round(duration)}
				aria-valuenow={Math.round(currentTime)}
				aria-valuetext={
					isLive
						? isPlaying
							? "Live radio stream active"
							: "Live radio paused"
						: `${currentTimeLabel} of ${totalTimeLabel}`
				}
				aria-disabled={!canSeek}
				onPointerDown={handlePointerDown}
				onPointerMove={handlePointerMove}
				onPointerUp={handlePointerUp}
				onPointerCancel={handlePointerUp}
				onKeyDown={handleKeyDown}
				className={cn(
					"audio-deck-well audio-deck-focus flex h-[22px] min-w-0 flex-1 touch-none items-center gap-[2px] rounded-[5px] px-1.5 py-1 select-none",
					canSeek ? "cursor-pointer" : "cursor-default opacity-80"
				)}
			>
				{Array.from({ length: SEEK_SEGMENTS }, (_, idx) => {
					const active = idx < litSegments;
					return (
						<span
							key={idx}
							className={cn(
								"h-full flex-1 rounded-[2px] transition-colors duration-100",
								active
									? isLive
										? "bg-tomato/85"
										: isArticle
											? "bg-pink-ink dark:bg-pink"
											: "bg-[#f08e3a]"
									: "bg-black/25 dark:bg-white/10"
							)}
						/>
					);
				})}
			</div>

			<span
				className={cn(
					"w-9 shrink-0 text-right font-mono text-[10px] font-semibold tabular-nums",
					isLive ? "text-brand dark:text-tomato" : "text-[var(--deck-ink-muted)]"
				)}
			>
				{totalTimeLabel}
			</span>
		</div>
	);
});

interface DeckKeyProps {
	onClick: () => void;
	disabled?: boolean;
	active?: boolean;
	ariaLabel: string;
	ariaPressed?: boolean;
	ariaExpanded?: boolean;
	ariaControls?: string;
	title?: string;
	dataDeckUnmute?: boolean;
	className?: string;
	children: ReactNode;
}

function DeckKey({
	onClick,
	disabled = false,
	active = false,
	ariaLabel,
	ariaPressed,
	ariaExpanded,
	ariaControls,
	title,
	dataDeckUnmute = false,
	className,
	children,
}: DeckKeyProps) {
	return (
		<button
			type="button"
			onClick={onClick}
			disabled={disabled}
			aria-label={ariaLabel}
			aria-pressed={ariaPressed}
			aria-expanded={ariaExpanded}
			aria-controls={ariaControls}
			title={title}
			data-deck-unmute={dataDeckUnmute ? "true" : undefined}
			className={cn(
				"audio-deck-key relative inline-flex h-11 min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] font-mono text-[10px] font-semibold disabled:cursor-not-allowed disabled:opacity-40",
				active && "ring-1 ring-inset ring-tomato/55",
				className
			)}
		>
			{children}
		</button>
	);
}

export function GlobalAudioPlayer() {
	const currentTrack = useAudioStore((state) => state.currentTrack);
	const isPlaying = useAudioStore((state) => state.isPlaying);
	const playTrack = useAudioStore((state) => state.playTrack);
	const pauseTrack = useAudioStore((state) => state.pauseTrack);
	const resumeTrack = useAudioStore((state) => state.resumeTrack);
	const nextTrack = useAudioStore((state) => state.nextTrack);
	const prevTrack = useAudioStore((state) => state.prevTrack);
	const playlist = useAudioStore((state) => state.playlist);
	const currentIndex = useAudioStore((state) => state.currentIndex);
	const volume = useAudioStore((state) => state.volume);
	const isMuted = useAudioStore((state) => state.isMuted);
	const setVolume = useAudioStore((state) => state.setVolume);
	const setMuted = useAudioStore((state) => state.setMuted);
	const playbackRate = useAudioStore((state) => state.playbackRate);
	const setPlaybackRate = useAudioStore((state) => state.setPlaybackRate);
	const audioError = useAudioStore((state) => state.audioError);
	const setAudioError = useAudioStore((state) => state.setAudioError);
	const currentTime = useAudioStore((state) => state.currentTime);
	const duration = useAudioStore((state) => state.duration);
	const setCurrentTime = useAudioStore((state) => state.setCurrentTime);
	const setDuration = useAudioStore((state) => state.setDuration);
	const seekVersion = useAudioStore((state) => state.seekVersion);
	const seekTime = useAudioStore((state) => state.seekTime);
	const requestSeek = useAudioStore((state) => state.requestSeek);

	const [isIslandOpen, setIsIslandOpen] = useState(false);
	const [mode, setMode] = useState<IslandMode>("minimal");
	const [scrolled, setScrolled] = useState(false);
	const [isLocalPlayerVisible, setIsLocalPlayerVisible] = useState(false);
	const [forceOverLocal, setForceOverLocal] = useState(false);
	const [radioStatus, setRadioStatus] = useState<RadioStreamStatus>("idle");
	const [nowPlaying, setNowPlaying] = useState<RadioNowPlaying | null>(null);

	const audioRef = useRef<HTMLAudioElement | null>(null);
	const intersectionRef = useRef<IntersectionObserver | null>(null);
	const mutationRef = useRef<MutationObserver | null>(null);
	const reconnectTimerRef = useRef<number | null>(null);
	const reconnectAttemptedRef = useRef(false);
	const prevIsPlayingRef = useRef(false);

	const isLiveStream = isLiveRadioTrack(currentTrack);
	const isArticle = isArticleTrack(currentTrack);
	const isIslandVisible = isIslandOpen && (!isLocalPlayerVisible || forceOverLocal);

	const broadcastIslandState = useCallback((open: boolean) => {
		window.dispatchEvent(
			new CustomEvent(AUDIO_ISLAND_STATE_EVENT, { detail: { open } })
		);
	}, []);

	useEffect(() => {
		return subscribeRadioStreamStatus(setRadioStatus);
	}, []);

	useEffect(() => {
		const handleScroll = () => {
			setScrolled(window.scrollY > SCROLL_THRESHOLD);
		};
		handleScroll();
		window.addEventListener("scroll", handleScroll, { passive: true });
		document.addEventListener("astro:after-swap", handleScroll);
		return () => {
			window.removeEventListener("scroll", handleScroll);
			document.removeEventListener("astro:after-swap", handleScroll);
		};
	}, []);

	useEffect(() => {
		const handleToggle = () => {
			setIsIslandOpen((prev) => {
				const currentlyVisible = prev && (!isLocalPlayerVisible || forceOverLocal);
				if (currentlyVisible) {
					setForceOverLocal(false);
					return false;
				}
				const state = useAudioStore.getState();
				if (!state.currentTrack) {
					toggleAzRadioStream();
				}
				if (isLocalPlayerVisible) {
					setForceOverLocal(true);
				}
				return true;
			});
		};

		const handleOpen = (event: Event) => {
			const requestedMode = getRequestedIslandMode(event);
			if (requestedMode) {
				setMode(requestedMode);
			}
			if (isLocalPlayerVisible) {
				setForceOverLocal(true);
			}
			setIsIslandOpen(true);
		};

		const handleSync = () => {
			broadcastIslandState(isIslandVisible);
		};

		window.addEventListener(AUDIO_ISLAND_TOGGLE_EVENT, handleToggle);
		window.addEventListener(AUDIO_ISLAND_OPEN_EVENT, handleOpen);
		window.addEventListener(AUDIO_ISLAND_SYNC_EVENT, handleSync);
		return () => {
			window.removeEventListener(AUDIO_ISLAND_TOGGLE_EVENT, handleToggle);
			window.removeEventListener(AUDIO_ISLAND_OPEN_EVENT, handleOpen);
			window.removeEventListener(AUDIO_ISLAND_SYNC_EVENT, handleSync);
		};
	}, [isLocalPlayerVisible, forceOverLocal, isIslandVisible, broadcastIslandState]);

	useEffect(() => {
		broadcastIslandState(isIslandVisible);
	}, [isIslandVisible, broadcastIslandState]);

	useEffect(() => {
		if (isPlaying && !prevIsPlayingRef.current) {
			if (isArticle) {
				setMode("full");
				if (isLocalPlayerVisible) {
					setForceOverLocal(true);
				}
				setIsIslandOpen(true);
			} else if (!isLocalPlayerVisible) {
				setIsIslandOpen(true);
			}
		}
		prevIsPlayingRef.current = isPlaying;
	}, [isPlaying, isArticle, isLocalPlayerVisible]);

	useEffect(() => {
		if (!isIslandVisible) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				setIsIslandOpen(false);
				setForceOverLocal(false);
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => window.removeEventListener("keydown", handleKeyDown);
	}, [isIslandVisible]);

	useEffect(() => {
		if (!isLiveStream && !(isIslandVisible && !currentTrack)) return;

		let isMounted = true;
		let intervalId: number | null = null;
		let activeController: AbortController | null = null;

		const poll = async () => {
			activeController?.abort();
			const controller = new AbortController();
			activeController = controller;

			const data = await fetchAzRadioNowPlaying(controller.signal);
			if (!isMounted || controller.signal.aborted) return;
			setNowPlaying(data);
		};

		const startPolling = () => {
			if (intervalId !== null) return;
			void poll();
			intervalId = window.setInterval(() => {
				if (!document.hidden) {
					void poll();
				}
			}, NOW_PLAYING_POLL_MS);
		};

		const stopPolling = () => {
			if (intervalId !== null) {
				window.clearInterval(intervalId);
				intervalId = null;
			}
			activeController?.abort();
			activeController = null;
		};

		const handleVisibilityChange = () => {
			if (document.hidden) {
				stopPolling();
			} else {
				startPolling();
			}
		};

		if (!document.hidden) {
			startPolling();
		}

		document.addEventListener("visibilitychange", handleVisibilityChange);
		return () => {
			isMounted = false;
			stopPolling();
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		};
	}, [isIslandVisible, isLiveStream, currentTrack]);

	useEffect(() => {
		const clearReconnectTimer = () => {
			if (reconnectTimerRef.current !== null) {
				window.clearTimeout(reconnectTimerRef.current);
				reconnectTimerRef.current = null;
			}
		};

		const audio = audioRef.current;
		if (!audio) return;

		audioManager.connectSource(audio);
		clearReconnectTimer();

		if (currentTrack && currentTrack.src) {
			const live = isLiveRadioTrack(currentTrack);

			if (live) {
				audio.playbackRate = 1;
				if (isPlaying) {
					reconnectAttemptedRef.current = false;
					setRadioStreamStatus("connecting");
					audioManager.resume();
					if (audio.src !== currentTrack.src || audio.readyState === 0) {
						audio.src = currentTrack.src;
						audio.load();
					}
					audio.play().catch((error: unknown) => {
						console.error("AZ-Radi0 playback failed:", error);
						setRadioStreamStatus("error");
						pauseTrack();
					});
				} else {
					audio.pause();
					audio.removeAttribute("src");
					audio.load();
					setRadioStreamStatus("idle");
				}
			} else {
				const article = isArticleTrack(currentTrack);
				setRadioStreamStatus("idle");
				const targetUrl = new URL(currentTrack.src, window.location.origin).href;
				if (audio.src !== targetUrl) {
					audio.src = currentTrack.src;
					audio.load();
				}
				audio.playbackRate = article ? useAudioStore.getState().playbackRate : 1;

				if (isPlaying) {
					audioManager.resume();
					audio.play().catch((error: unknown) => {
						if (error instanceof DOMException && error.name === "AbortError") {
							return;
						}
						console.error("Audio playback failed:", error);
						if (article) {
							setAudioError("Playback could not start. Press Play to retry.");
						}
						pauseTrack();
					});
				} else {
					audio.pause();
				}
			}
		} else {
			audio.pause();
			audio.removeAttribute("src");
			audio.load();
			setRadioStreamStatus("idle");
		}

		return clearReconnectTimer;
	}, [currentTrack, isPlaying, pauseTrack, setAudioError]);

	useEffect(() => {
		if (audioRef.current) {
			audioRef.current.volume = isMuted ? 0 : volume;
		}
	}, [volume, isMuted]);

	useEffect(() => {
		if (audioRef.current) {
			audioRef.current.playbackRate = isArticle ? playbackRate : 1;
		}
	}, [playbackRate, isArticle]);

	useEffect(() => {
		const audio = audioRef.current;
		if (!audio || isLiveStream) return;
		if (!Number.isFinite(seekTime)) return;
		if (seekVersion === 0) return;

		const clamped =
			Number.isFinite(audio.duration) && audio.duration > 0
				? Math.min(Math.max(seekTime, 0), audio.duration)
				: Math.max(seekTime, 0);
		audio.currentTime = clamped;
	}, [seekVersion, seekTime, isLiveStream]);

	useEffect(() => {
		const attachObserver = () => {
			if (intersectionRef.current) {
				intersectionRef.current.disconnect();
				intersectionRef.current = null;
			}

			const target = document.querySelector("[data-local-music-player]");
			if (!target) {
				setIsLocalPlayerVisible(false);
				setForceOverLocal(false);
				return false;
			}

			intersectionRef.current = new IntersectionObserver(
				(entries) => {
					const visible = entries.some((entry) => entry.isIntersecting);
					setIsLocalPlayerVisible(visible);
					if (!visible) setForceOverLocal(false);
				},
				{ threshold: 0.2 }
			);
			intersectionRef.current.observe(target);
			return true;
		};

		const ensureObserver = () => {
			if (attachObserver()) return;
			if (mutationRef.current) mutationRef.current.disconnect();
			mutationRef.current = new MutationObserver(() => {
				if (attachObserver()) {
					mutationRef.current?.disconnect();
					mutationRef.current = null;
				}
			});
			mutationRef.current.observe(document.body, { childList: true, subtree: true });
		};

		ensureObserver();
		const handleAfterSwap = () => ensureObserver();
		document.addEventListener("astro:after-swap", handleAfterSwap);

		return () => {
			document.removeEventListener("astro:after-swap", handleAfterSwap);
			intersectionRef.current?.disconnect();
			mutationRef.current?.disconnect();
		};
	}, []);

	const handleTimeUpdate = () => {
		if (audioRef.current && Number.isFinite(audioRef.current.currentTime)) {
			setCurrentTime(audioRef.current.currentTime);
		}
	};

	const handleLoadedMetadata = () => {
		const audio = audioRef.current;
		if (!audio) return;
		audio.playbackRate = isArticle ? playbackRate : 1;
		if (isLiveStream || !Number.isFinite(audio.duration) || audio.duration <= 0) {
			if (!isArticle) setDuration(0);
		} else {
			setDuration(audio.duration);
		}
	};

	const handlePlaying = () => {
		if (audioRef.current) {
			audioRef.current.playbackRate = isArticle ? playbackRate : 1;
		}
		setAudioError(null);
		if (isLiveStream) {
			reconnectAttemptedRef.current = false;
			setRadioStreamStatus("live");
		}
	};

	const handleWaiting = () => {
		if (isLiveStream && isPlaying) {
			setRadioStreamStatus("connecting");
		}
	};

	const handleError = () => {
		const audio = audioRef.current;
		if (isArticle && isPlaying) {
			setAudioError("Article audio failed to load. Press Play to retry.");
			pauseTrack();
			return;
		}
		if (!isLiveStream || !isPlaying || !audio || !currentTrack?.src) return;

		if (!reconnectAttemptedRef.current) {
			reconnectAttemptedRef.current = true;
			setRadioStreamStatus("connecting");
			if (reconnectTimerRef.current !== null) {
				window.clearTimeout(reconnectTimerRef.current);
			}
			reconnectTimerRef.current = window.setTimeout(() => {
				if (!useAudioStore.getState().isPlaying || !audioRef.current) return;
				audioRef.current.src = currentTrack.src ?? "";
				audioRef.current.load();
				audioRef.current.play().catch(() => {
					setRadioStreamStatus("error");
					pauseTrack();
				});
			}, 2000);
			return;
		}

		setRadioStreamStatus("error");
		pauseTrack();
	};

	const handleEnded = () => {
		if (isLiveStream) {
			handleError();
			return;
		}
		if (isArticle) {
			pauseTrack();
			setCurrentTime(0);
			if (audioRef.current) {
				audioRef.current.currentTime = 0;
			}
			return;
		}
		nextTrack();
	};

	const handlePrimaryPlayPause = () => {
		audioManager.resume();
		if (!currentTrack) {
			toggleAzRadioStream();
			return;
		}
		if (isPlaying) {
			pauseTrack();
		} else {
			if (isLiveStream) setRadioStreamStatus("connecting");
			resumeTrack();
		}
	};

	const handleSwitchToLiveRadio = () => {
		audioManager.resume();
		if (isLiveStream) {
			if (isPlaying) {
				pauseTrack();
			} else {
				setRadioStreamStatus("connecting");
				resumeTrack();
			}
			return;
		}
		setRadioStreamStatus("connecting");
		playTrack(AZ_RADIO_TRACK);
	};

	const handleCloseIsland = () => {
		setIsIslandOpen(false);
		setForceOverLocal(false);
	};

	const toggleMute = () => {
		setMuted(!isMuted);
	};

	const handleDeckClickCapture = useCallback(
		(event: ReactMouseEvent<HTMLDivElement>) => {
			const target = event.target;
			if (!(target instanceof Element)) return;
			const button = target.closest("button:not(:disabled)");
			if (!button) return;
			const isUnmuting = button.getAttribute("data-deck-unmute") === "true";
			playDeckClick({ muted: isUnmuting ? false : isMuted });
		},
		[isMuted]
	);

	const handleSkip = (deltaSeconds: number) => {
		if (displayAsLive) return;
		const maxTime = effectiveDuration;
		const nextTime =
			maxTime > 0
				? Math.min(maxTime, Math.max(0, currentTime + deltaSeconds))
				: Math.max(0, currentTime + deltaSeconds);
		requestSeek(nextTime);
	};

	const handleCyclePlaybackRate = () => {
		const currentIdx = ARTICLE_PLAYBACK_RATES.indexOf(
			playbackRate as (typeof ARTICLE_PLAYBACK_RATES)[number]
		);
		const nextIdx = currentIdx === -1 ? 0 : (currentIdx + 1) % ARTICLE_PLAYBACK_RATES.length;
		const nextRate = ARTICLE_PLAYBACK_RATES[nextIdx] ?? 1;
		setPlaybackRate(nextRate);
	};

	const nowPlayingLabel = formatNowPlaying(nowPlaying);
	const displayAsLive = isLiveStream || !currentTrack;
	const effectiveDuration = isArticle
		? duration > 0
			? duration
			: (currentTrack?.durationSeconds ?? 0)
		: duration;
	const hasFiniteDuration =
		!displayAsLive && Number.isFinite(effectiveDuration) && effectiveDuration > 0;
	const clampedCurrentTime = hasFiniteDuration
		? Math.min(Math.max(0, currentTime), effectiveDuration)
		: Math.max(0, currentTime);
	const progress = displayAsLive
		? isPlaying
			? 100
			: 0
		: hasFiniteDuration
			? Math.min(100, Math.max(0, (clampedCurrentTime / effectiveDuration) * 100))
			: 0;
	const totalTimeLabel = displayAsLive
		? "LIVE"
		: hasFiniteDuration
			? formatTime(effectiveDuration)
			: currentTrack?.duration || "0:00";
	const currentTimeLabel = formatTime(clampedCurrentTime);
	const canPrev = !displayAsLive && !isArticle && playlist.length > 1 && currentIndex > 0;
	const canNext =
		!displayAsLive && !isArticle && playlist.length > 1 && currentIndex < playlist.length - 1;

	const lcdStatusBadge = displayAsLive
		? radioStatus === "connecting"
			? "TUNING"
			: radioStatus === "error"
				? "RETRY"
				: "FM LIVE"
		: isArticle
			? `ART · ${playbackRate}x`
			: "TAPE";

	const lcdReadoutRight = displayAsLive
		? "98.4"
		: `${currentTimeLabel}/${totalTimeLabel}`;

	const lcdPrimaryLine = audioError
		? audioError
		: displayAsLive
			? (nowPlayingLabel ?? "AZ-Radi0 · 24/7 AI Radio")
			: (currentTrack?.title ?? "AZ-Radi0");

	const isFull = mode === "full";
	const volumePercent = isMuted ? 0 : Math.round(volume * 100);

	return (
		<>
			<div
				id="global-audio-island"
				role="region"
				aria-label="Global audio player"
				aria-hidden={!isIslandVisible}
				inert={!isIslandVisible}
				className={cn(
					"pointer-events-none fixed inset-x-0 z-40 overflow-visible pb-6",
					scrolled
						? "top-[var(--header-dock-top,64px)] px-3 sm:top-[var(--header-dock-top,66px)] sm:px-4 md:top-[var(--header-dock-top,70px)]"
						: "top-[var(--header-dock-top,68px)] px-3 sm:px-4 md:top-[var(--header-dock-top,76px)]"
				)}
			>
				<div
					className={cn(
						"mx-auto flex justify-center md:justify-end",
						scrolled ? "max-w-6xl md:pr-8" : "container"
					)}
				>
					<div
						className={cn(
							"audio-deck relative w-full max-w-[420px] pt-1 transition-[transform,opacity,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
							isIslandVisible
								? "pointer-events-auto visible translate-y-0 opacity-100"
								: "pointer-events-none invisible -translate-y-[calc(100%+16px)] opacity-0"
						)}
					>
						<TelescopingAntenna extended={displayAsLive && isIslandVisible} />

						<div
							className="audio-deck-chassis relative z-10 w-full"
							onClickCapture={handleDeckClickCapture}
						>
							<div className="flex h-[52px] items-center gap-1.5 px-1.5 py-1">
								<DeckKey
									onClick={handlePrimaryPlayPause}
									ariaLabel={isPlaying ? "Pause audio" : "Play audio"}
									active={isPlaying}
									className="size-11"
								>
									<span
										aria-hidden="true"
										className={cn(
											"absolute top-1.5 right-1.5 size-1.5 rounded-full transition-colors",
											isPlaying
												? displayAsLive
													? "bg-tomato shadow-[0_0_5px_rgba(242,103,79,0.9)]"
													: "bg-[#f08e3a] shadow-[0_0_5px_rgba(240,142,58,0.85)]"
												: "bg-black/20 dark:bg-white/15"
										)}
									/>
									{isPlaying ? (
										<Pause className="size-4 fill-current" aria-hidden="true" />
									) : (
										<Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
									)}
								</DeckKey>

								<div className="audio-deck-lcd flex h-[44px] min-w-0 flex-1 flex-col justify-center rounded-[5px] px-2.5 py-1">
									<div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[9px] font-bold tracking-[0.08em] uppercase tabular-nums">
										<span className="inline-flex min-w-0 items-center gap-1 truncate">
											<span
												aria-hidden="true"
												className={cn(
													"size-1.5 shrink-0 rounded-full",
													isPlaying ? "bg-[#18120c]" : "bg-[#18120c]/35"
												)}
											/>
											<span className="truncate">{lcdStatusBadge}</span>
										</span>
										<span className="shrink-0">{lcdReadoutRight}</span>
									</div>
									<p className="relative z-10 truncate font-mono text-[11px] font-bold leading-tight tracking-[-0.01em] text-[#18120c]">
										{lcdPrimaryLine}
									</p>
								</div>

								<div className="flex shrink-0 items-center gap-1">
									<DeckKey
										onClick={() => setMode(isFull ? "minimal" : "full")}
										ariaExpanded={isFull}
										ariaControls="global-audio-full-drawer"
										ariaLabel={isFull ? "Collapse audio deck" : "Expand audio deck"}
										title={isFull ? "Collapse deck" : "Expand deck"}
										className="size-11"
									>
										<ChevronDown
											className={cn(
												"size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
												isFull && "rotate-180"
											)}
											aria-hidden="true"
										/>
									</DeckKey>
									<DeckKey
										onClick={handleCloseIsland}
										ariaLabel="Hide audio player"
										title="Hide player"
										className="size-11"
									>
										<X className="size-4" aria-hidden="true" />
									</DeckKey>
								</div>
							</div>

							<div
								id="global-audio-full-drawer"
								aria-hidden={!isFull}
								inert={!isFull}
								className={cn(
									"grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
									isFull ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
								)}
							>
								<div className="overflow-hidden">
									<div className="flex flex-col gap-1.5 px-1.5 pt-1 pb-1.5">
										{displayAsLive ? (
											<TunerBay radioStatus={radioStatus} isPlaying={isPlaying} />
										) : (
											<CassetteBay
												isPlaying={isPlaying}
												playbackRate={isArticle ? playbackRate : 1}
												isArticle={isArticle}
											/>
										)}

										<SegmentedSeekBar
											canSeek={hasFiniteDuration}
											isLive={displayAsLive}
											isArticle={isArticle}
											isPlaying={isPlaying}
											progress={progress}
											currentTime={clampedCurrentTime}
											duration={effectiveDuration}
											currentTimeLabel={currentTimeLabel}
											totalTimeLabel={totalTimeLabel}
											onSeek={requestSeek}
										/>

										<div className="audio-deck-well flex items-center gap-1 rounded-[7px] p-1">
											{isArticle ? (
												<>
													<DeckKey
														onClick={() => handleSkip(-SKIP_SECONDS)}
														ariaLabel={`Skip back ${SKIP_SECONDS} seconds`}
														className="flex-col gap-0.5 px-1"
													>
														<RotateCcw className="size-3.5" aria-hidden="true" />
														<span className="text-[8px] leading-none">-15</span>
													</DeckKey>
													<DeckKey
														onClick={handlePrimaryPlayPause}
														ariaLabel={isPlaying ? "Pause article" : "Play article"}
														active={isPlaying}
													>
														{isPlaying ? (
															<Pause className="size-3.5 fill-current" aria-hidden="true" />
														) : (
															<Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
														)}
													</DeckKey>
													<DeckKey
														onClick={() => handleSkip(SKIP_SECONDS)}
														ariaLabel={`Skip forward ${SKIP_SECONDS} seconds`}
														className="flex-col gap-0.5 px-1"
													>
														<RotateCw className="size-3.5" aria-hidden="true" />
														<span className="text-[8px] leading-none">+15</span>
													</DeckKey>
													<DeckKey
														onClick={handleCyclePlaybackRate}
														ariaLabel={`Playback speed ${playbackRate}x, activate to cycle`}
														title="Cycle playback speed"
														className="px-1 text-[10px] tabular-nums"
													>
														{playbackRate}x
													</DeckKey>
													<DeckKey
														onClick={handleSwitchToLiveRadio}
														ariaLabel="Back to Radio"
														title="Back to Radio"
														className="flex-col gap-0.5 px-1"
													>
														<Radio className="size-3.5 text-brand dark:text-tomato" aria-hidden="true" />
														<span className="text-[8px] leading-none">FM</span>
													</DeckKey>
												</>
											) : (
												<>
													<DeckKey
														onClick={prevTrack}
														disabled={!canPrev}
														ariaLabel="Previous track"
													>
														<SkipBack className="size-3.5" aria-hidden="true" />
													</DeckKey>
													<DeckKey
														onClick={handlePrimaryPlayPause}
														ariaLabel={isPlaying ? "Pause audio" : "Play audio"}
														active={isPlaying}
													>
														{isPlaying ? (
															<Pause className="size-3.5 fill-current" aria-hidden="true" />
														) : (
															<Play className="ml-0.5 size-3.5 fill-current" aria-hidden="true" />
														)}
													</DeckKey>
													<DeckKey
														onClick={nextTrack}
														disabled={!canNext}
														ariaLabel="Next track"
													>
														<SkipForward className="size-3.5" aria-hidden="true" />
													</DeckKey>
													<DeckKey
														onClick={handleSwitchToLiveRadio}
														ariaLabel="AZ-Radi0 Live"
														ariaPressed={isLiveStream && isPlaying}
														active={isLiveStream}
														title="AZ-Radi0 Live"
														className="flex-col gap-0.5 px-1"
													>
														<Radio
															className={cn("size-3.5", isLiveStream && "text-brand dark:text-tomato")}
															aria-hidden="true"
														/>
														<span className="text-[8px] leading-none">FM</span>
													</DeckKey>
													<a
														href="/music"
														aria-label="Open music page"
														title="Open /music"
														className="audio-deck-key inline-flex h-11 min-w-[44px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-[6px] px-1 font-mono text-[8px] font-semibold leading-none"
													>
														<ArrowUpRight className="size-3.5" aria-hidden="true" />
														<span>MUS</span>
													</a>
												</>
											)}

											<DeckKey
												onClick={toggleMute}
												ariaLabel={isMuted ? "Unmute" : "Mute"}
												ariaPressed={isMuted}
												dataDeckUnmute={isMuted}
											>
												{isMuted || volume === 0 ? (
													<VolumeX className="size-3.5" aria-hidden="true" />
												) : (
													<Volume2 className="size-3.5" aria-hidden="true" />
												)}
											</DeckKey>

											<div className="relative flex h-11 min-w-[38px] flex-1 items-center px-1">
												<input
													type="range"
													min={0}
													max={100}
													value={volumePercent}
													onChange={(event) => {
														setMuted(false);
														setVolume(Number(event.target.value) / 100);
													}}
													aria-label="Volume"
													className="peer absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
												/>
												<div className="pointer-events-none relative h-2 w-full overflow-hidden rounded-full bg-black/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.45)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--deck-focus)] dark:bg-black/60">
													<div
														className="absolute inset-y-0 left-0 rounded-full bg-[#f08e3a]"
														style={{ width: `${volumePercent}%` }}
													/>
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<audio
				ref={audioRef}
				crossOrigin="anonymous"
				onTimeUpdate={handleTimeUpdate}
				onLoadedMetadata={handleLoadedMetadata}
				onPlaying={handlePlaying}
				onWaiting={handleWaiting}
				onError={handleError}
				onEnded={handleEnded}
			/>
		</>
	);
}
