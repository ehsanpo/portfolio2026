import React, { useMemo, useState, useRef, useEffect } from "react";
import {
	ChevronDown,
	ExternalLink,
	Maximize2,
	Minimize2,
	Music,
	Pause,
	Play,
	Radio,
	SkipBack,
	SkipForward,
	Volume2,
	VolumeX,
} from "lucide-react";
import AudioVisualizer from "@/components/audio/AudioVisualizer";
import CyberShaderVisualizer from "@/components/audio/CyberShaderVisualizer";
import { SHADER_PRESETS } from "@/components/audio/shaderPresets";
import Decorator from "@/components/audio/Decorator";
import {
	AZ_RADIO_TRACK,
	audioManager,
	isLiveRadioTrack,
	MASTER_SKEU_STYLES,
	SOUNDCLOUD_PROFILE_URL,
	SOUNDCLOUD_WIDGET_URL,
	subscribeRadioStreamStatus,
	toggleAzRadioStream,
	type RadioStreamStatus,
} from "@/utils/audioSystem";
import { useAudioStore } from "@/store/useAudioStore";

interface MusicTrack {
	filename: string;
	title: string;
	artist: string;
	src: string;
}

interface LocalMusicPlayerProps {
	tracks?: MusicTrack[];
}

type DeckTab = "studio" | "soundcloud";

const ORBIT_STYLE_ID = "orbit-rings" as const;
const DEFAULT_VISUAL_STYLE = "fractal-continuous-morph" as const;

interface VisualStyleGroup {
	label: string;
	options: { id: string; name: string }[];
}

const VISUAL_STYLE_GROUPS: readonly VisualStyleGroup[] = [
	{
		label: "Fractals",
		options: SHADER_PRESETS.filter((p) => p.category === "Fractal").map((p) => ({
			id: p.id,
			name: p.name,
		})),
	},
	{
		label: "EQ & Spectrum",
		options: SHADER_PRESETS.filter((p) => p.category === "EQ").map((p) => ({
			id: p.id,
			name: p.name,
		})),
	},
	{
		label: "MilkDrop",
		options: SHADER_PRESETS.filter((p) => p.category === "MilkDrop").map((p) => ({
			id: p.id,
			name: p.name,
		})),
	},
	{
		label: "Orbit",
		options: [{ id: ORBIT_STYLE_ID, name: "Orbit Rings" }],
	},
];

const PLAYER_SELECT_STYLES = `
.master-skeu-select {
	appearance: none;
	-webkit-appearance: none;
	border-radius: 12px;
	border: 1px solid rgba(5, 8, 9, 0.16);
	background: linear-gradient(145deg, rgba(255, 255, 255, 0.96), rgba(220, 213, 204, 0.92));
	color: #17140f;
	box-shadow: 0 4px 10px rgba(5, 8, 9, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.75);
	transition: border-color 150ms ease, box-shadow 150ms ease;
	cursor: pointer;
}
.master-skeu-select:focus-visible {
	outline: 2px solid #17140f;
	outline-offset: 2px;
}
.master-skeu-select option,
.master-skeu-select optgroup {
	background-color: #f5f1ea;
	color: #17140f;
}
.dark .master-skeu-select {
	border-color: rgba(255, 255, 255, 0.14);
	background: linear-gradient(145deg, #242424, #141414);
	color: #f2efe7;
	box-shadow: 0 6px 14px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
.dark .master-skeu-select:focus-visible {
	outline-color: #f4b829;
}
.dark .master-skeu-select option,
.dark .master-skeu-select optgroup {
	background-color: #181818;
	color: #f2efe7;
}
`;

const LocalMusicPlayer: React.FC<LocalMusicPlayerProps> = ({ tracks = [] }) => {
	const {
		currentTrack,
		isPlaying,
		playTrack,
		pauseTrack,
		resumeTrack,
		setPlaylist,
		nextTrack,
		prevTrack,
		currentTime,
		duration,
		volume,
		isMuted,
		setVolume,
		setMuted,
		requestSeek,
	} = useAudioStore();

	const [deckTab, setDeckTab] = useState<DeckTab>("studio");
	const [selectedVisualStyle, setSelectedVisualStyle] = useState<string>(DEFAULT_VISUAL_STYLE);
	const [isFullscreen, setIsFullscreen] = useState(false);
	const [radioStatus, setRadioStatus] = useState<RadioStreamStatus>("idle");
	const playerContainerRef = useRef<HTMLDivElement>(null);

	const isLiveStream = isLiveRadioTrack(currentTrack);
	const isOrbitMode = selectedVisualStyle === ORBIT_STYLE_ID;

	useEffect(() => {
		return subscribeRadioStreamStatus(setRadioStatus);
	}, []);

	useEffect(() => {
		const handleFullscreenChange = () => {
			setIsFullscreen(Boolean(document.fullscreenElement));
		};
		document.addEventListener("fullscreenchange", handleFullscreenChange);
		return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
	}, []);

	const toggleFullscreen = async () => {
		if (!playerContainerRef.current) return;
		if (!document.fullscreenElement) {
			try {
				await playerContainerRef.current.requestFullscreen();
			} catch (err) {
				console.error("Fullscreen error:", err);
			}
		} else {
			try {
				await document.exitFullscreen();
			} catch (err) {
				console.error("Exit fullscreen error:", err);
			}
		}
	};

	const storePlaylist = useMemo(
		() =>
			tracks.map((track) => ({
				id: track.src,
				title: track.title,
				artist: track.artist,
				duration: "0:00",
				src: track.src,
			})),
		[tracks]
	);

	const formatTime = (seconds: number) => {
		if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins}:${secs.toString().padStart(2, "0")}`;
	};

	const handleSongSelect = (track: MusicTrack) => {
		audioManager.resume();
		setDeckTab("studio");
		const trackData = {
			id: track.src,
			title: track.title,
			artist: track.artist,
			duration: "0:00",
			src: track.src,
		};

		if (currentTrack?.id === track.src && isPlaying) {
			pauseTrack();
			return;
		}

		if (currentTrack?.id === track.src) {
			resumeTrack();
			return;
		}

		setPlaylist(storePlaylist);
		playTrack(trackData);
	};

	const handleRadioToggle = () => {
		setDeckTab("studio");
		toggleAzRadioStream();
	};

	const handleOpenSoundCloud = () => {
		if (isPlaying) {
			pauseTrack();
		}
		setDeckTab("soundcloud");
	};

	const handlePlayPause = () => {
		audioManager.resume();
		if (deckTab === "soundcloud") {
			setDeckTab("studio");
		}
		if (currentTrack) {
			if (isPlaying) {
				pauseTrack();
			} else {
				resumeTrack();
			}
			return;
		}

		if (tracks.length > 0 && tracks[0]) {
			handleSongSelect(tracks[0]);
		}
	};

	const hasFiniteDuration = !isLiveStream && Number.isFinite(duration) && duration > 0;
	const progress = isLiveStream
		? isPlaying
			? 100
			: 0
		: hasFiniteDuration
			? (currentTime / duration) * 100
			: 0;
	const totalTimeLabel = isLiveStream
		? "LIVE"
		: hasFiniteDuration
			? formatTime(duration)
			: currentTrack?.duration || "0:00";
	const currentTimeLabel = formatTime(currentTime);

	const radioStatusLabel =
		isLiveStream && radioStatus === "connecting"
			? "Connecting…"
			: isLiveStream && radioStatus === "error"
				? "Reconnect"
				: isLiveStream && isPlaying
					? "ON AIR"
					: "24/7 LIVE";

	return (
		<div
			ref={playerContainerRef}
			className={`w-full transition-all duration-300 ${
				isFullscreen
					? "fixed inset-0 z-50 flex h-dvh w-screen max-w-none flex-col justify-between bg-[#06080e] p-4 sm:p-6"
					: ""
			}`}
			data-local-music-player
		>
			<style>{MASTER_SKEU_STYLES + PLAYER_SELECT_STYLES}</style>
			<div className={`master-skeu-panel flex flex-col ${isFullscreen ? "h-full flex-1 p-4 sm:p-6" : "p-4 sm:p-6"}`}>
				{/* Top Hardware Source Mode Switcher */}
				<div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
					<div
						className="master-skeu-inset inline-flex max-w-full flex-wrap items-center gap-1 p-1"
						role="tablist"
						aria-label="Audio source"
					>
						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "studio" && !isLiveStream}
							onClick={() => setDeckTab("studio")}
							className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
								deckTab === "studio" && !isLiveStream
									? "master-skeu-button-primary"
									: "text-[#4a4338] hover:text-[#17140f] dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							}`}
						>
							<Music className="size-3.5" aria-hidden="true" />
							<span>Studio Deck</span>
							<span className="opacity-75">({tracks.length})</span>
						</button>

						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "studio" && isLiveStream}
							onClick={handleRadioToggle}
							className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
								deckTab === "studio" && isLiveStream
									? "master-skeu-button-primary"
									: "text-[#4a4338] hover:text-[#17140f] dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							}`}
						>
							<span
								className={`size-2 rounded-full ${
									isLiveStream && isPlaying
										? "animate-pulse bg-red-600 motion-reduce:animate-none"
										: "bg-tomato"
								}`}
								aria-hidden="true"
							/>
							<span>AZ-Radi0</span>
							<span className="hidden opacity-75 sm:inline">Live</span>
						</button>

						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "soundcloud"}
							onClick={handleOpenSoundCloud}
							className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
								deckTab === "soundcloud"
									? "master-skeu-button-primary"
									: "text-[#4a4338] hover:text-[#17140f] dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							}`}
						>
							<Radio className="size-3.5" aria-hidden="true" />
							<span>SoundCloud</span>
						</button>
					</div>

					<div className="flex items-center gap-2">
						{isLiveStream && (
							<span className="master-skeu-inset inline-flex min-h-[44px] items-center gap-1.5 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase">
								<span
									className={`size-1.5 rounded-full bg-tomato ${
										isPlaying ? "animate-pulse motion-reduce:animate-none" : ""
									}`}
									aria-hidden="true"
								/>
								<span>{radioStatusLabel}</span>
							</span>
						)}
						<button
							type="button"
							onClick={toggleFullscreen}
							className="master-skeu-button flex min-h-[44px] items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[#4a4338] hover:text-[#17140f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							aria-label={isFullscreen ? "Exit fullscreen player" : "Enter fullscreen player"}
							title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Player"}
						>
							{isFullscreen ? (
								<>
									<Minimize2 className="size-3.5" aria-hidden="true" />
									<span className="hidden text-[11px] sm:inline">Exit Full</span>
								</>
							) : (
								<>
									<Maximize2 className="size-3.5" aria-hidden="true" />
									<span className="hidden text-[11px] sm:inline">Full Screen</span>
								</>
							)}
						</button>
					</div>
				</div>

				{deckTab === "soundcloud" ? (
					<div className={`master-skeu-inset relative flex flex-col gap-3 p-4 ${isFullscreen ? "flex-1" : "min-h-[460px]"}`}>
						<div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-2.5 dark:border-white/10">
							<div>
								<p className="font-mono text-xs font-bold tracking-wider uppercase">
									SoundCloud · eprumental
								</p>
								<p className="text-xs text-[#4a4338] dark:text-[#b8b1a5]">
									Browse and stream tracks directly from Ehsan&apos;s SoundCloud catalog.
								</p>
							</div>
							<a
								href={SOUNDCLOUD_PROFILE_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="master-skeu-button inline-flex min-h-[44px] items-center gap-1.5 px-3.5 py-2 font-mono text-[11px] font-semibold text-[#17140f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:text-[#f2efe7]"
							>
								<span>Open Profile</span>
								<ExternalLink className="size-3.5" aria-hidden="true" />
							</a>
						</div>
						<div className="min-h-[380px] flex-1 overflow-hidden rounded-xl border border-black/10 bg-black/5 dark:border-white/10">
							<iframe
								title="Ehsan Pourhadi on SoundCloud"
								width="100%"
								height="420"
								className="h-full min-h-[380px] w-full"
								allow="autoplay"
								src={SOUNDCLOUD_WIDGET_URL}
							/>
						</div>
					</div>
				) : (
					<div className={`flex min-h-0 flex-col gap-4 lg:flex-row ${isFullscreen ? "flex-1" : "lg:h-[580px]"}`}>
						{/* Left - Recessed Visualizer Screen */}
						<div className="master-skeu-inset relative flex min-w-0 flex-1 flex-col overflow-hidden p-4 sm:p-5">
							<div className="pointer-events-none">
								<Decorator isOn={isPlaying} />
							</div>

							{/* Clean Visualizer Header + Tactile Style Dropdown */}
							<div className="relative z-20 mb-3 flex flex-wrap items-center justify-between gap-2.5 border-b border-black/10 pb-2.5 dark:border-white/10">
								<div className="flex items-center gap-2">
									<span
										className={`size-2 rounded-full ${
											isPlaying
												? "animate-pulse bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] motion-reduce:animate-none"
												: "bg-mustard shadow-[0_0_6px_rgba(244,184,41,0.55)]"
										}`}
										aria-hidden="true"
									/>
									<span className="font-mono text-[11px] font-semibold tracking-wider text-[#17140f] uppercase dark:text-[#f2efe7]">
										Visualizer
									</span>
									<span className="font-mono text-[10px] tracking-wider text-[#4a4338] uppercase dark:text-[#b8b1a5]">
										{isPlaying ? "Reactive" : "Ambient"}
									</span>
								</div>

								<div className="flex items-center gap-2">
									<label
										htmlFor="visualizer-style-select"
										className="font-mono text-[11px] font-semibold tracking-wider text-[#4a4338] uppercase dark:text-[#b8b1a5]"
									>
										Style
									</label>
									<div className="relative">
										<select
											id="visualizer-style-select"
											value={selectedVisualStyle}
											onChange={(e) => setSelectedVisualStyle(e.target.value)}
											className="master-skeu-select min-h-[44px] min-w-[180px] py-2 pr-9 pl-3 font-mono text-xs font-semibold sm:min-w-[210px]"
										>
											{VISUAL_STYLE_GROUPS.map((group) => (
												<optgroup key={group.label} label={group.label}>
													{group.options.map((option) => (
														<option key={option.id} value={option.id}>
															{option.name}
														</option>
													))}
												</optgroup>
											))}
										</select>
										<ChevronDown
											className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#4a4338] dark:text-[#b8b1a5]"
											aria-hidden="true"
										/>
									</div>
								</div>
							</div>

							{/* Screen Center Visualizer Render Area */}
							<div className="relative z-10 flex min-h-[260px] flex-1 overflow-hidden rounded-xl border border-black/25 bg-[#05070c] shadow-[inset_0_4px_16px_rgba(0,0,0,0.85)] sm:min-h-[340px] lg:min-h-0">
								{isOrbitMode ? (
									<>
										<AudioVisualizer />
										<div className="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 justify-center">
											<div
												className={`h-24 w-24 rounded-full sm:h-28 sm:w-28 ${
													isPlaying ? "animate-spin motion-reduce:animate-none" : ""
												}`}
												style={{
													animationDuration: "3s",
													background:
														"conic-gradient(from 0deg, hsl(0 0% 8%), hsl(0 0% 15%), hsl(0 0% 8%), hsl(0 0% 12%), hsl(0 0% 8%))",
													boxShadow:
														"0 8px 32px hsl(0 0% 0% / 0.8), inset 0 0 20px hsl(0 0% 0% / 0.5), 0 0 0 4px hsl(0 0% 18%)",
												}}
											>
												<div
													className="flex h-full w-full items-center justify-center rounded-full"
													style={{
														background:
															"radial-gradient(circle at 30% 30%, hsl(0 0% 25%), hsl(0 0% 10%) 60%, hsl(0 0% 5%))",
													}}
												>
													<div
														className="h-9 w-9 rounded-full sm:h-10 sm:w-10"
														style={{
															background: "linear-gradient(145deg, hsl(45 80% 55%), hsl(45 80% 40%))",
															boxShadow: "0 2px 8px hsl(45 100% 50% / 0.4)",
														}}
													>
														<div className="flex h-full w-full items-center justify-center rounded-full">
															<div className="h-3 w-3 rounded-full bg-[#06080e]" />
														</div>
													</div>
												</div>
											</div>
										</div>
									</>
								) : (
									<CyberShaderVisualizer presetId={selectedVisualStyle} />
								)}
							</div>
						</div>

						{/* Right - Live Radio + Local Playlist */}
						<div className="master-skeu-inset flex min-w-0 w-full shrink-0 flex-col lg:w-80 xl:w-96">
							<div className="border-b border-black/10 p-3.5 dark:border-white/10">
								<div className="flex items-center gap-2">
									<Music className="size-4 text-tomato dark:text-mustard" aria-hidden="true" />
									<span className="text-sm font-semibold">Channels &amp; Tracks</span>
									<span className="ml-auto font-mono text-[11px] text-[#4a4338] dark:text-[#b8b1a5]">
										1 live · {tracks.length} tracks
									</span>
								</div>
							</div>

							<div className="flex-1 space-y-1.5 overflow-y-auto p-2.5">
								{/* Pinned Live Radio Channel */}
								<button
									type="button"
									onClick={handleRadioToggle}
									aria-pressed={isLiveStream && isPlaying}
									className={`flex min-h-[52px] w-full items-center gap-3 p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
										isLiveStream ? "master-skeu-list-item-active" : "master-skeu-list-item"
									}`}
								>
									<div
										className={`flex size-8 shrink-0 items-center justify-center rounded-full ${
											isLiveStream ? "master-skeu-button-primary" : "master-skeu-button"
										}`}
									>
										{isLiveStream && isPlaying ? (
											<Pause className="size-3.5" aria-hidden="true" />
										) : (
											<Radio className="size-3.5 text-tomato" aria-hidden="true" />
										)}
									</div>
									<div className="min-w-0 flex-1">
										<p
											className={`truncate text-sm font-semibold ${
												isLiveStream ? "text-[#14120e]" : "text-[#17140f] dark:text-[#f2efe7]"
											}`}
										>
											{AZ_RADIO_TRACK.title}
										</p>
										<p
											className={`truncate text-xs ${
												isLiveStream ? "text-[#14120e]/80" : "text-[#4a4338] dark:text-[#b8b1a5]"
											}`}
										>
											{isLiveStream && radioStatus === "error"
												? "Unavailable. Click to retry"
												: isLiveStream && radioStatus === "connecting"
													? "Connecting to stream…"
													: "192kbps · 24/7 Icecast"}
										</p>
									</div>
									<span
										className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-wider uppercase ${
											isLiveStream && isPlaying
												? "bg-[#14120e] text-mustard"
												: "bg-tomato/15 text-[#9e2b14] dark:text-tomato"
										}`}
									>
										{isLiveStream && isPlaying ? "LIVE" : "RADIO"}
									</span>
								</button>

								<div className="px-1 pt-1.5">
									<p className="font-mono text-[10px] font-semibold tracking-wider text-[#4a4338] uppercase dark:text-[#b8b1a5]">
										Local Tracks
									</p>
								</div>

								{tracks.length === 0 ? (
									<div className="p-4 text-center text-xs text-[#4a4338] dark:text-[#b8b1a5]">
										No local music tracks found
									</div>
								) : (
									tracks.map((song, index) => {
										const isActive = currentTrack?.id === song.src;
										return (
											<button
												key={song.src}
												type="button"
												onClick={() => handleSongSelect(song)}
												aria-pressed={isActive && isPlaying}
												className={`flex min-h-[48px] w-full items-center gap-3 p-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
													isActive ? "master-skeu-list-item-active" : "master-skeu-list-item"
												}`}
											>
												<div
													className={`flex size-7 shrink-0 items-center justify-center rounded-full ${
														isActive ? "master-skeu-button-primary" : "master-skeu-button"
													}`}
												>
													{isActive && isPlaying ? (
														<div className="flex h-3 items-end gap-0.5" aria-hidden="true">
															<div
																className="w-0.5 animate-pulse rounded-full bg-[#14120e] motion-reduce:animate-none"
																style={{ height: "50%" }}
															/>
															<div
																className="w-0.5 animate-pulse rounded-full bg-[#14120e] motion-reduce:animate-none"
																style={{ height: "100%", animationDelay: "0.1s" }}
															/>
															<div
																className="w-0.5 animate-pulse rounded-full bg-[#14120e] motion-reduce:animate-none"
																style={{ height: "60%", animationDelay: "0.2s" }}
															/>
														</div>
													) : (
														<span
															className={`font-mono text-[10px] ${
																isActive
																	? "font-bold text-[#14120e]"
																	: "text-[#4a4338] dark:text-[#b8b1a5]"
															}`}
														>
															{(index + 1).toString().padStart(2, "0")}
														</span>
													)}
												</div>

												<div className="min-w-0 flex-1">
													<p
														className={`truncate text-sm font-medium ${
															isActive ? "text-[#14120e]" : "text-[#17140f] dark:text-[#f2efe7]"
														}`}
													>
														{song.title}
													</p>
													<p
														className={`truncate text-xs ${
															isActive ? "text-[#14120e]/75" : "text-[#4a4338] dark:text-[#b8b1a5]"
														}`}
													>
														{song.artist}
													</p>
												</div>
											</button>
										);
									})
								)}
							</div>
						</div>
					</div>
				)}

				{/* Bottom Hardware Transport Controls */}
				<div className="master-skeu-panel mt-4 p-3.5 sm:p-4">
					<div className="flex flex-col gap-4 lg:flex-row lg:items-center">
						{/* Song Info */}
						<div className="min-w-0 flex-1">
							<div className="master-skeu-inset flex items-center gap-3 p-3">
								<div
									className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
									style={{
										background: "linear-gradient(145deg, hsl(0 0% 15%), hsl(0 0% 8%))",
										boxShadow:
											"inset 0 1px 0 hsl(0 0% 25% / 0.3), 0 2px 4px hsl(0 0% 0% / 0.5)",
									}}
									aria-hidden="true"
								>
									{isLiveStream ? (
										<Radio
											className={`size-5 text-tomato ${
												isPlaying ? "animate-pulse motion-reduce:animate-none" : ""
											}`}
										/>
									) : (
										<div
											className="h-6 w-6 rounded-full"
											style={{
												background:
													"linear-gradient(135deg, hsl(45 80% 55% / 0.45), hsl(215 60% 55% / 0.45))",
											}}
										/>
									)}
								</div>
								<div className="min-w-0">
									<p className="truncate text-sm font-medium text-[#17140f] dark:text-[#f2efe7]">
										{currentTrack?.title || "No track selected"}
									</p>
									<p className="truncate text-xs text-[#4a4338] dark:text-[#b8b1a5]">
										{isLiveStream
											? radioStatus === "connecting"
												? "Connecting to AZ-Radi0…"
												: radioStatus === "error"
													? "Stream unavailable. Press Play to retry"
													: "Absolute Zero 24/7 Live Stream"
											: currentTrack?.artist || "Select a track or tune into AZ-Radi0"}
									</p>
								</div>
							</div>
						</div>

						{/* Playback Controls */}
						<div className="flex items-center justify-center gap-3">
							<button
								type="button"
								onClick={prevTrack}
								disabled={!currentTrack || isLiveStream}
								aria-label="Previous track"
								className="master-skeu-button flex h-11 w-11 items-center justify-center text-[#4a4338] hover:text-[#17140f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							>
								<SkipBack className="h-4 w-4" aria-hidden="true" />
							</button>
							<button
								type="button"
								onClick={handlePlayPause}
								aria-label={isPlaying ? "Pause" : "Play"}
								className={`flex h-14 w-14 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${
									isPlaying ? "master-skeu-button-primary" : "master-skeu-button"
								}`}
							>
								{isPlaying ? (
									<Pause className="h-5 w-5" aria-hidden="true" />
								) : (
									<Play className="ml-0.5 h-5 w-5" aria-hidden="true" />
								)}
							</button>
							<button
								type="button"
								onClick={nextTrack}
								disabled={!currentTrack || isLiveStream}
								aria-label="Next track"
								className="master-skeu-button flex h-11 w-11 items-center justify-center text-[#4a4338] hover:text-[#17140f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current disabled:cursor-not-allowed disabled:opacity-40 dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							>
								<SkipForward className="h-4 w-4" aria-hidden="true" />
							</button>
						</div>

						{/* Progress / Live Signal Bar */}
						<div className="flex min-w-0 flex-1 items-center gap-2 lg:flex-[2]">
							<span className="w-8 text-right font-mono text-[10px] text-[#4a4338] dark:text-[#b8b1a5]">
								{currentTimeLabel}
							</span>
							<div className="master-skeu-track relative h-2 flex-1 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-current">
								<div
									className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-150"
									style={{
										width: `${progress}%`,
										background: isLiveStream
											? "linear-gradient(90deg, #ef5b3b, #f4b829)"
											: "linear-gradient(90deg, hsl(45 80% 50%), hsl(45 80% 60%))",
										boxShadow: isLiveStream
											? "0 0 8px rgba(239, 91, 59, 0.5)"
											: "0 0 8px hsl(45 100% 50% / 0.5)",
									}}
								/>
								{!isLiveStream && (
									<>
										<input
											type="range"
											min="0"
											max="100"
											value={progress}
											onChange={(e) => {
												if (!hasFiniteDuration) return;
												const nextValue = Number(e.target.value);
												requestSeek((nextValue / 100) * duration);
											}}
											aria-label="Seek track"
											className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
										/>
										<div
											className="master-skeu-knob pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2"
											style={{ left: `${progress}%` }}
										/>
									</>
								)}
							</div>
							<span
								className={`w-9 font-mono text-[10px] ${
									isLiveStream
										? "font-bold text-[#9e2b14] dark:text-tomato"
										: "text-[#4a4338] dark:text-[#b8b1a5]"
								}`}
							>
								{totalTimeLabel}
							</span>
						</div>

						{/* Volume */}
						<div className="flex items-center gap-2 lg:w-32">
							<button
								type="button"
								onClick={() => setMuted(!isMuted)}
								aria-label={isMuted ? "Unmute" : "Mute"}
								className="master-skeu-button flex h-11 w-11 shrink-0 items-center justify-center text-[#4a4338] hover:text-[#17140f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current dark:text-[#b8b1a5] dark:hover:text-[#f2efe7]"
							>
								{isMuted || volume === 0 ? (
									<VolumeX className="h-4 w-4" aria-hidden="true" />
								) : (
									<Volume2 className="h-4 w-4" aria-hidden="true" />
								)}
							</button>
							<div className="master-skeu-track relative h-1.5 flex-1 focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-current">
								<div
									className="absolute inset-y-0 left-0 rounded-full bg-[#4a4338]/70 dark:bg-[#b8b1a5]/70"
									style={{ width: `${isMuted ? 0 : volume * 100}%` }}
								/>
								<input
									type="range"
									min="0"
									max="100"
									value={isMuted ? 0 : Math.round(volume * 100)}
									onChange={(e) => {
										setVolume(Number(e.target.value) / 100);
										if (isMuted) setMuted(false);
									}}
									aria-label="Volume"
									className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
								/>
								<div
									className="master-skeu-knob pointer-events-none absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2"
									style={{ left: `${isMuted ? 0 : volume * 100}%` }}
								/>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LocalMusicPlayer;
