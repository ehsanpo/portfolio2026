import { useAudioStore } from "@/store/useAudioStore";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import {
	ArrowUpRight,
	ChevronDown,
	Pause,
	Play,
	Radio,
	SkipBack,
	SkipForward,
	Volume2,
	VolumeX,
	X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Pulse } from "@/components/motion/Pulse";
import {
	audioManager,
	AZ_RADIO_TRACK,
	fetchAzRadioNowPlaying,
	isLiveRadioTrack,
	setRadioStreamStatus,
	subscribeRadioStreamStatus,
	toggleAzRadioStream,
	type RadioNowPlaying,
	type RadioStreamStatus,
} from "@/utils/audioSystem";

const SCROLL_THRESHOLD = 24;
const NOW_PLAYING_POLL_MS = 30_000;
const AUDIO_ISLAND_TOGGLE_EVENT = "az-audio-island:toggle";
const AUDIO_ISLAND_SYNC_EVENT = "az-audio-island:sync";
const AUDIO_ISLAND_STATE_EVENT = "az-audio-island:state";

type IslandMode = "minimal" | "full";

interface SiriWaveInstance {
	setAmplitude: (value: number) => void;
	setSpeed: (value: number) => void;
	start: () => void;
	dispose: () => void;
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

const SiriWaveBar = memo(function SiriWaveBar() {
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		let cancelled = false;
		let wave: SiriWaveInstance | null = null;
		let unsubscribe: (() => void) | null = null;
		const prefersReducedMotion =
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches;

		const applyState = (playing: boolean) => {
			if (!wave) return;
			if (prefersReducedMotion) {
				wave.setAmplitude(playing ? 1.5 : 0.12);
				wave.setSpeed(0);
				return;
			}
			wave.setAmplitude(playing ? 10 : 0.12);
			wave.setSpeed(playing ? 0.3 : 0);
		};

		const setup = async () => {
			const container = containerRef.current;
			if (!container) return;

			const { default: SiriWave } = await import("siriwave");
			if (cancelled || !container) return;

			const curveDefinition = [
				{ color: "255,200,2", supportLine: true },
				{ color: "250,34,5" },
				{ color: "0,182,254" },
			];

			wave = new SiriWave({
				container,
				style: "ios9",
				speed: prefersReducedMotion ? 0 : 0.08,
				amplitude: prefersReducedMotion ? 1.5 : 3,
				color: "#facc15",
				autostart: true,
				cover: false,
				width: 84,
				height: 24,
				curveDefinition,
			}) as unknown as SiriWaveInstance;

			wave.start();
			applyState(useAudioStore.getState().isPlaying);
			unsubscribe = useAudioStore.subscribe((state) => {
				applyState(state.isPlaying);
			});
		};

		void setup();

		return () => {
			cancelled = true;
			if (unsubscribe) unsubscribe();
			if (wave) wave.dispose();
		};
	}, []);

	return (
		<div
			ref={containerRef}
			className="relative h-6 w-[84px] shrink-0 overflow-hidden"
			style={{ paddingTop: "4px" }}
			aria-hidden="true"
		/>
	);
});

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

		const handleSync = () => {
			broadcastIslandState(isIslandVisible);
		};

		window.addEventListener(AUDIO_ISLAND_TOGGLE_EVENT, handleToggle);
		window.addEventListener(AUDIO_ISLAND_SYNC_EVENT, handleSync);
		return () => {
			window.removeEventListener(AUDIO_ISLAND_TOGGLE_EVENT, handleToggle);
			window.removeEventListener(AUDIO_ISLAND_SYNC_EVENT, handleSync);
		};
	}, [isLocalPlayerVisible, forceOverLocal, isIslandVisible, broadcastIslandState]);

	useEffect(() => {
		broadcastIslandState(isIslandVisible);
	}, [isIslandVisible, broadcastIslandState]);

	useEffect(() => {
		if (isPlaying && !prevIsPlayingRef.current && !isLocalPlayerVisible) {
			setIsIslandOpen(true);
		}
		prevIsPlayingRef.current = isPlaying;
	}, [isPlaying, isLocalPlayerVisible]);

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
		if (!isIslandVisible && !isLiveStream) return;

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
	}, [isIslandVisible, isLiveStream]);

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
				setRadioStreamStatus("idle");
				const targetUrl = new URL(currentTrack.src, window.location.origin).href;
				if (audio.src !== targetUrl) {
					audio.src = currentTrack.src;
					audio.load();
				}

				if (isPlaying) {
					audioManager.resume();
					audio.play().catch((error: unknown) => {
						console.error("Audio playback failed:", error);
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
	}, [currentTrack, isPlaying, pauseTrack]);

	useEffect(() => {
		if (audioRef.current) {
			audioRef.current.volume = isMuted ? 0 : volume;
		}
	}, [volume, isMuted]);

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
		if (isLiveStream || !Number.isFinite(audio.duration)) {
			setDuration(0);
		} else {
			setDuration(audio.duration);
		}
	};

	const handlePlaying = () => {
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

	const nowPlayingLabel = formatNowPlaying(nowPlaying);
	const displayAsLive = isLiveStream || !currentTrack;
	const hasFiniteDuration = !displayAsLive && Number.isFinite(duration) && duration > 0;
	const progress = displayAsLive
		? isPlaying
			? 100
			: 0
		: hasFiniteDuration
			? Math.min(100, Math.max(0, (currentTime / duration) * 100))
			: 0;
	const totalTimeLabel = displayAsLive
		? "LIVE"
		: hasFiniteDuration
			? formatTime(duration)
			: currentTrack?.duration || "0:00";
	const currentTimeLabel = formatTime(currentTime);
	const canPrev = !displayAsLive && playlist.length > 1 && currentIndex > 0;
	const canNext = !displayAsLive && playlist.length > 1 && currentIndex < playlist.length - 1;

	const liveSubtitle =
		radioStatus === "connecting"
			? "Tuning into AZ-Radi0..."
			: radioStatus === "error"
				? "Stream hiccup: press Play to retry"
				: "AZ-Radi0 · 24/7 AI Radio";

	const displayTitle = displayAsLive
		? (nowPlayingLabel ?? "AZ-Radi0 · 24/7 AI Radio")
		: (currentTrack?.title ?? "AZ-Radi0");

	const displaySubtitle = displayAsLive
		? liveSubtitle
		: (currentTrack?.artist ?? "Portfolio Audio");

	const isFull = mode === "full";

	return (
		<>
			<div
				id="global-audio-island"
				role="region"
				aria-label="Global audio player"
				aria-hidden={!isIslandVisible}
				inert={!isIslandVisible}
				className={cn(
					"pointer-events-none fixed inset-x-0 z-40 overflow-hidden pb-6",
					scrolled
						? "top-[var(--header-dock-top,64px)] px-3 sm:top-[var(--header-dock-top,66px)] sm:px-4 md:top-[var(--header-dock-top,70px)]"
						: "top-[var(--header-dock-top,68px)] md:top-[var(--header-dock-top,76px)]"
				)}
			>
				<div
					className={cn(
						"mx-auto flex justify-center md:justify-end",
						scrolled ? "max-w-6xl px-7 md:px-0 md:pr-8" : "container"
					)}
				>
					<div
						className={cn(
							"w-full max-w-[440px] rounded-none border-x border-b text-ink transition-[transform,opacity,visibility,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:text-foreground",
							scrolled
								? "border-t-0 border-ink/15 bg-paper/85 shadow-2xl shadow-ink/10 backdrop-blur-xl dark:border-white/15 dark:bg-[#0a0907]/85 dark:shadow-black/55"
								: "border-t border-ink/15 bg-paper/95 shadow-xl shadow-ink/10 backdrop-blur-md dark:border-white/15 dark:bg-background/95 dark:shadow-black/50",
							isIslandVisible
								? "pointer-events-auto visible translate-y-0 opacity-100"
								: "pointer-events-none invisible -translate-y-full opacity-0"
						)}
					>
						<div className="flex items-center">
							<button
								type="button"
								onClick={handlePrimaryPlayPause}
								aria-label={isPlaying ? "Pause audio" : "Play audio"}
								className={cn(
									"inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-none border-r border-ink/15 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current dark:border-white/15",
									isPlaying
										? "bg-ink text-paper hover:bg-ink/90 dark:bg-mustard dark:text-ink dark:hover:bg-mustard/90"
										: "bg-ink/5 text-ink hover:bg-ink/10 dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
								)}
							>
								{isPlaying ? (
									<Pause className="size-4 fill-current" aria-hidden="true" />
								) : (
									<Play className="ml-0.5 size-4 fill-current" aria-hidden="true" />
								)}
							</button>

							<div className="flex min-w-0 flex-1 flex-col px-3 py-1">
								<div className="flex items-center gap-1.5">
									{displayAsLive && (
										<span className="inline-flex shrink-0 items-center gap-1 rounded-none border border-tomato/35 bg-tomato/15 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-wider text-tomato uppercase">
											{isPlaying ? (
												<Pulse colorClassName="bg-tomato" />
											) : (
												<span className="size-1.5 rounded-none bg-tomato" aria-hidden="true" />
											)}
											LIVE
										</span>
									)}
									<p className="truncate text-xs font-semibold leading-tight">
										{displayTitle}
									</p>
								</div>
								<p className="truncate font-mono text-[10px] text-ink/70 dark:text-foreground/70">
									{displaySubtitle}
								</p>
							</div>

							<div className="flex shrink-0 items-center border-l border-ink/15 dark:border-white/15">
								<button
									type="button"
									onClick={() => setMode(isFull ? "minimal" : "full")}
									aria-expanded={isFull}
									aria-controls="global-audio-full-drawer"
									aria-label={isFull ? "Collapse audio controls" : "Expand audio controls"}
									title={isFull ? "Minimal controls" : "Full controls"}
									className="inline-flex size-11 cursor-pointer items-center justify-center rounded-none text-ink/80 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current dark:text-foreground/80 dark:hover:bg-white/10 dark:hover:text-foreground"
								>
									<ChevronDown
										className={cn(
											"size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
											isFull && "rotate-180"
										)}
										aria-hidden="true"
									/>
								</button>
								<button
									type="button"
									onClick={handleCloseIsland}
									aria-label="Hide audio player"
									title="Hide player"
									className="inline-flex size-11 cursor-pointer items-center justify-center rounded-none border-l border-ink/15 text-ink/80 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current dark:border-white/15 dark:text-foreground/80 dark:hover:bg-white/10 dark:hover:text-foreground"
								>
									<X className="size-4" aria-hidden="true" />
								</button>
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
								<div
									className={cn(
										"flex flex-col gap-3 border-t border-ink/15 p-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none dark:border-white/15",
										isFull ? "translate-y-0" : "-translate-y-2"
									)}
								>
									<div className="flex items-center justify-between gap-2">
										<div className="flex items-center gap-1.5">
											<button
												type="button"
												onClick={handleSwitchToLiveRadio}
												aria-pressed={isLiveStream && isPlaying}
												className={cn(
													"label-mono inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-none border px-2.5 text-[10px]! transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current",
													isLiveStream
														? "border-tomato/40 bg-tomato/15 text-tomato"
														: "border-ink/15 bg-ink/5 text-ink hover:bg-ink/10 dark:border-white/15 dark:bg-white/5 dark:text-foreground dark:hover:bg-white/10"
												)}
											>
												{isLiveStream && isPlaying ? (
													<Pulse colorClassName="bg-tomato" />
												) : (
													<Radio className="size-3 shrink-0" aria-hidden="true" />
												)}
												<span>AZ-Radi0 Live</span>
											</button>

											<a
												href="/music"
												className="label-mono inline-flex h-9 items-center gap-1 rounded-none border border-ink/15 px-2.5 text-[10px]! text-ink/80 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current dark:border-white/15 dark:text-foreground/80 dark:hover:bg-white/10 dark:hover:text-foreground"
											>
												<span>/music</span>
												<ArrowUpRight className="size-3 shrink-0" aria-hidden="true" />
											</a>
										</div>

										{isIslandVisible && <SiriWaveBar />}
									</div>

									<div className="flex items-center gap-2">
										<span className="w-8 text-right font-mono text-[10px] text-ink/70 dark:text-foreground/70">
											{displayAsLive ? (isPlaying ? "ON" : "OFF") : currentTimeLabel}
										</span>
										<div className="relative h-2 flex-1 rounded-none bg-ink/12 dark:bg-white/15">
											<div
												className={cn(
													"absolute inset-y-0 left-0 rounded-none transition-[width] duration-150 motion-reduce:transition-none",
													displayAsLive ? "bg-tomato" : "bg-mustard"
												)}
												style={{ width: `${progress}%` }}
											/>
											{!displayAsLive && (
												<input
													type="range"
													min="0"
													max="100"
													value={Math.round(progress)}
													onChange={(e) => {
														if (!hasFiniteDuration) return;
														const nextValue = Number(e.target.value);
														requestSeek((nextValue / 100) * duration);
													}}
													aria-label="Seek track"
													className="absolute inset-0 h-full w-full cursor-pointer rounded-none opacity-0"
												/>
											)}
										</div>
										<span
											className={cn(
												"w-10 font-mono text-[10px]",
												displayAsLive
													? "inline-flex items-center justify-end gap-1 font-bold text-tomato"
													: "text-ink/70 dark:text-foreground/70"
											)}
										>
											{displayAsLive && <Radio className="size-2.5 shrink-0" aria-hidden="true" />}
											{totalTimeLabel}
										</span>
									</div>

									<div className="flex items-center justify-between gap-2">
										<div className="flex items-center">
											<button
												type="button"
												onClick={prevTrack}
												disabled={!canPrev}
												aria-label="Previous track"
												className="inline-flex size-11 cursor-pointer items-center justify-center rounded-none border border-ink/15 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/15 dark:text-foreground dark:hover:bg-white/10"
											>
												<SkipBack className="size-4" aria-hidden="true" />
											</button>
											<button
												type="button"
												onClick={nextTrack}
												disabled={!canNext}
												aria-label="Next track"
												className="inline-flex size-11 cursor-pointer items-center justify-center rounded-none border border-l-0 border-ink/15 text-ink transition-colors hover:bg-ink/10 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-35 dark:border-white/15 dark:text-foreground dark:hover:bg-white/10"
											>
												<SkipForward className="size-4" aria-hidden="true" />
											</button>
										</div>

										<div className="flex items-center gap-2">
											<button
												type="button"
												onClick={toggleMute}
												aria-label={isMuted ? "Unmute" : "Mute"}
												className="inline-flex size-11 cursor-pointer items-center justify-center rounded-none border border-ink/15 text-ink/80 transition-colors hover:bg-ink/10 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-current dark:border-white/15 dark:text-foreground/80 dark:hover:bg-white/10 dark:hover:text-foreground"
											>
												{isMuted || volume === 0 ? (
													<VolumeX className="size-4" aria-hidden="true" />
												) : (
													<Volume2 className="size-4" aria-hidden="true" />
												)}
											</button>
											<div className="relative flex h-6 w-24 items-center">
												<div className="relative h-1.5 w-full rounded-none bg-ink/15 dark:bg-white/15">
													<div
														className="absolute inset-y-0 left-0 rounded-none bg-ink dark:bg-foreground"
														style={{ width: `${isMuted ? 0 : Math.round(volume * 100)}%` }}
													/>
												</div>
												<input
													type="range"
													min="0"
													max="100"
													value={isMuted ? 0 : Math.round(volume * 100)}
													onChange={(e) => {
														setMuted(false);
														setVolume(Number(e.target.value) / 100);
													}}
													aria-label="Volume"
													className="absolute inset-0 h-full w-full cursor-pointer rounded-none opacity-0"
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
