import React, {
	memo,
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
	type KeyboardEvent as ReactKeyboardEvent,
	type MouseEvent as ReactMouseEvent,
	type PointerEvent as ReactPointerEvent,
} from "react";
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
import { cn } from "@/lib/utils";
import {
	AZ_RADIO_TRACK,
	audioManager,
	isLiveRadioTrack,
	SOUNDCLOUD_PROFILE_URL,
	SOUNDCLOUD_WIDGET_URL,
	subscribeRadioStreamStatus,
	toggleAzRadioStream,
	type RadioStreamStatus,
} from "@/utils/audioSystem";
import { useAudioStore } from "@/store/useAudioStore";
import { playDeckClick } from "@/utils/deckClickSfx";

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
type BayViewMode = "visual" | "tape";

const ORBIT_STYLE_ID = "orbit-rings" as const;
const DEFAULT_VISUAL_STYLE = "fractal-continuous-morph" as const;
const SEEK_SEGMENTS = 28;
const SKIP_SECONDS = 15;

const TAPE_SPEC_CLASSES = ["C60", "EX60", "CrO2", "HF"] as const;

interface DeckTapeReelSvgProps {
	isPlaying: boolean;
}

const DeckTapeReelSvg = memo(function DeckTapeReelSvg({ isPlaying }: DeckTapeReelSvgProps) {
	return (
		<svg
			viewBox="0 0 64 64"
			className="audio-deck-reel size-[58px] shrink-0 sm:size-[74px]"
			style={{
				animationDuration: "3.2s",
				animationPlayState: isPlaying ? "running" : "paused",
			}}
			aria-hidden="true"
		>
			<circle cx="32" cy="32" r="30" fill="#1b1814" stroke="#4d473e" strokeWidth="1.5" />
			<circle cx="32" cy="32" r="24" fill="#100e0b" stroke="#6f685d" strokeWidth="1.1" />
			<g stroke="#c4bcb0" strokeWidth="2.2" strokeLinecap="round">
				<line x1="32" y1="10" x2="32" y2="18.5" />
				<line x1="32" y1="45.5" x2="32" y2="54" />
				<line x1="12.9" y1="21" x2="20.3" y2="25.2" />
				<line x1="43.7" y1="38.8" x2="51.1" y2="43" />
				<line x1="51.1" y1="21" x2="43.7" y2="25.2" />
				<line x1="20.3" y1="38.8" x2="12.9" y2="43" />
			</g>
			<circle cx="32" cy="32" r="12.5" fill="#26221d" stroke="#bdb5a8" strokeWidth="1.4" />
			<g fill="#ebe5db">
				<rect x="30.4" y="21.4" width="3.2" height="4.2" rx="0.6" />
				<rect x="30.4" y="38.4" width="3.2" height="4.2" rx="0.6" />
				<rect x="21.4" y="30.4" width="4.2" height="3.2" rx="0.6" />
				<rect x="38.4" y="30.4" width="4.2" height="3.2" rx="0.6" />
				<rect x="23.9" y="24.2" width="3" height="3" rx="0.5" transform="rotate(45 25.4 25.7)" />
				<rect x="37.1" y="36.8" width="3" height="3" rx="0.5" transform="rotate(45 38.6 38.3)" />
			</g>
			<circle cx="32" cy="32" r="5.5" fill="#090807" stroke="#6e675c" strokeWidth="1" />
		</svg>
	);
});

interface LoadedCassetteDeckProps {
	title: string | null;
	artist: string | null;
	isPlaying: boolean;
	isLiveStream: boolean;
	radioStatus: RadioStreamStatus;
	tapeSpec: string;
}

const LoadedCassetteDeck = memo(function LoadedCassetteDeck({
	title,
	artist,
	isPlaying,
	isLiveStream,
	radioStatus,
	tapeSpec,
}: LoadedCassetteDeckProps) {
	const hasTape = Boolean(title);
	const labelTitle = isLiveStream
		? "AZ-RADI0 · LIVE STREAM"
		: hasTape
			? title
			: "NO TAPE LOADED";
	const labelSubtitle = isLiveStream
		? radioStatus === "connecting"
			? "Connecting to FM 98.4 Icecast stream…"
			: radioStatus === "error"
				? "Stream unavailable · Press Play to retry"
				: "FM 98.4 · Absolute Zero 24/7 Broadcast"
		: hasTape
			? artist || "Studio Recording"
			: "Select a cassette spine from the rack";

	const specLeft = isLiveStream ? "FM 98.4" : "SIDE A";
	const specCenter = isLiveStream ? "BROADCAST CARTRIDGE" : "TYPE II CrO2 · HIGH BIAS 70µs";
	const specRight = isLiveStream ? "LIVE" : tapeSpec;

	return (
		<div className="relative z-10 flex h-full w-full items-center justify-center p-3 sm:p-5">
			<div
				className="audio-deck-cassette flex w-full max-w-[540px] flex-col justify-between gap-2.5 p-3 sm:gap-3 sm:p-4"
				data-cassette-shell
			>
				<span
					aria-hidden="true"
					className="audio-deck-cassette-screw absolute top-2.5 left-2.5"
				/>
				<span
					aria-hidden="true"
					className="audio-deck-cassette-screw absolute top-2.5 right-2.5"
				/>
				<span
					aria-hidden="true"
					className="audio-deck-cassette-screw absolute bottom-2.5 left-2.5"
				/>
				<span
					aria-hidden="true"
					className="audio-deck-cassette-screw absolute right-2.5 bottom-2.5"
				/>

				<div className="mx-3 mt-0.5 flex items-center justify-between font-mono text-[9px] font-bold tracking-[0.14em] text-[#a89f91] uppercase">
					<span>{specRight}</span>
					<span className="hidden sm:inline">{specCenter}</span>
					<span>AZ-DECK</span>
				</div>

				<div className="audio-deck-jcard mx-1.5 overflow-hidden rounded-[5px] px-3 py-2 sm:mx-2 sm:px-4 sm:py-2.5">
					<div className="flex items-center justify-between gap-2 border-b border-[#18120c]/15 pb-1 font-mono text-[9px] font-bold tracking-[0.12em] text-[#4a4136] uppercase">
						<span className="inline-flex items-center gap-1.5">
							<span
								className={cn(
									"inline-block rounded-[2px] px-1.5 py-0.5 text-[8px] font-extrabold",
									isLiveStream
										? "bg-[#9e2b0e] text-[#f5f0e6]"
										: "bg-[#18120c] text-[#f5f0e6]"
								)}
							>
								{specLeft}
							</span>
							<span>{isLiveStream ? "STEREO" : "TYPE II CrO2"}</span>
						</span>
						<span className="tabular-nums">{specRight}</span>
					</div>

					<div className="mt-1.5 min-w-0">
						<p className="truncate font-mono text-xs font-extrabold tracking-tight text-[#18120c] sm:text-sm">
							{labelTitle}
						</p>
						<p className="mt-0.5 truncate font-mono text-[11px] font-medium text-[#4a4136]">
							{labelSubtitle}
						</p>
					</div>

					<div className="mt-2 flex h-[3px] w-full overflow-hidden rounded-full bg-[#18120c]/10">
						<span className="w-1/4 bg-[#9e2b0e]" />
						<span className="w-1/4 bg-[#f08e3a]" />
						<span className="w-1/4 bg-[#f4b829]" />
						<span className="w-1/4 bg-[#41538f]" />
					</div>
				</div>

				<div className="audio-deck-cassette-window mx-2 flex min-h-[108px] items-center justify-between px-4 py-3 sm:mx-4 sm:min-h-[126px] sm:px-8">
					<div
						aria-hidden="true"
						className="pointer-events-none absolute inset-x-10 top-1/2 h-[28px] -translate-y-1/2 rounded-[3px] opacity-90 sm:inset-x-16 sm:h-[34px]"
						style={{
							background:
								"linear-gradient(180deg, #33291f 0%, #17120d 50%, #2a2118 100%)",
							boxShadow:
								"inset 0 1px 0 rgba(255,255,255,0.08), 0 2px 6px rgba(0,0,0,0.8)",
						}}
					/>

					<div className="relative z-10 flex items-center justify-center rounded-full bg-[#1d1712] p-1 shadow-[0_0_0_5px_rgba(38,30,22,0.85),inset_0_2px_4px_rgba(0,0,0,0.9)]">
						<DeckTapeReelSvg isPlaying={isPlaying} />
					</div>

					<div className="relative z-10 flex flex-col items-center gap-1 rounded-[4px] bg-[#0b0a08]/90 px-2.5 py-1.5 shadow-[inset_0_1px_3px_rgba(0,0,0,0.9)]">
						<div className="flex items-center gap-1.5 font-mono text-[8px] font-bold tracking-[0.14em] text-[#a89f91] tabular-nums">
							<span>100</span>
							<span className="h-1.5 w-px bg-[#6e675c]" />
							<span>50</span>
							<span className="h-1.5 w-px bg-[#6e675c]" />
							<span>0</span>
						</div>
						<span
							className={cn(
								"font-mono text-[9px] font-bold tracking-[0.18em] uppercase",
								isPlaying
									? isLiveStream
										? "text-[#f2674f]"
										: "text-[#f08e3a]"
									: "text-[#a89f91]"
							)}
						>
							{isPlaying ? "RUN" : hasTape ? "PAUSE" : "STBY"}
						</span>
					</div>

					<div className="relative z-10 flex items-center justify-center rounded-full bg-[#1d1712] p-1 shadow-[0_0_0_3px_rgba(38,30,22,0.75),inset_0_2px_4px_rgba(0,0,0,0.9)]">
						<DeckTapeReelSvg isPlaying={isPlaying} />
					</div>
				</div>

				<div className="mx-auto flex w-[76%] items-center justify-center">
					<div
						aria-hidden="true"
						className="audio-deck-cassette-rail flex h-7 w-full items-center justify-between px-6 sm:h-8 sm:px-10"
					>
						<span className="size-2.5 rounded-full bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.12)]" />
						<span className="h-2.5 w-5 rounded-[2px] bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.1)]" />
						<span className="h-2.5 w-5 rounded-[2px] bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.1)]" />
						<span className="size-2.5 rounded-full bg-[#090807] shadow-[inset_0_1px_2px_rgba(0,0,0,0.95),0_1px_0_rgba(255,255,255,0.12)]" />
					</div>
				</div>
			</div>
		</div>
	);
});

const SpinePlayBadge = memo(function SpinePlayBadge({ isPlaying }: { isPlaying: boolean }) {
	return (
		<span
			className={cn(
				"inline-flex shrink-0 items-center gap-1 rounded-[2px] bg-[#f08e3a] px-1.5 py-0.5 font-mono text-[9px] font-black tracking-[0.08em] text-[#18120c] uppercase",
				isPlaying && "shadow-[0_0_8px_rgba(240,142,58,0.85)]"
			)}
		>
			<span
				aria-hidden="true"
				className={cn(
					"size-1.5 rounded-full bg-[#18120c]",
					isPlaying && "animate-pulse motion-reduce:animate-none"
				)}
			/>
			<span>{isPlaying ? "PLAY" : "LOAD"}</span>
		</span>
	);
});

interface RadioCartridgeSpineProps {
	isLiveStream: boolean;
	isPlaying: boolean;
	radioStatus: RadioStreamStatus;
	onToggle: () => void;
}

const RadioCartridgeSpine = memo(function RadioCartridgeSpine({
	isLiveStream,
	isPlaying,
	radioStatus,
	onToggle,
}: RadioCartridgeSpineProps) {
	const subtitle =
		isLiveStream && radioStatus === "error"
			? "Unavailable · Click to retry"
			: isLiveStream && radioStatus === "connecting"
				? "Connecting to stream…"
				: "192kbps · 24/7 Icecast";

	return (
		<div className="audio-deck-slot">
			<button
				type="button"
				onClick={onToggle}
				aria-pressed={isLiveStream && isPlaying}
				className={cn(
					"audio-deck-spine min-h-[48px] cursor-pointer",
					isLiveStream && "audio-deck-spine-live-active"
				)}
			>
				<span className="audio-deck-spine-radio relative flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5">
					<span
						aria-hidden="true"
						className="h-7 w-[3px] shrink-0 rounded-full bg-[#d4411f]"
					/>

					<span className="flex shrink-0 flex-col items-start leading-none">
						<span className="font-mono text-[8.5px] font-bold tracking-[0.12em] text-[#f2a896] uppercase">
							FM 98.4
						</span>
						<span className="mt-0.5 font-mono text-[7.5px] font-semibold tracking-[0.14em] text-[#c7beb0] uppercase">
							STEREO
						</span>
					</span>

					<span className="min-w-0 flex-1 border-l border-white/15 pl-2">
						<span className="block truncate font-mono text-xs font-extrabold tracking-[0.06em] text-[#f5f0e6] uppercase leading-tight">
							{AZ_RADIO_TRACK.title}
						</span>
						<span className="block truncate font-mono text-[9.5px] font-medium text-[#d4cabd] leading-tight">
							{subtitle}
						</span>
					</span>

					<span
						className={cn(
							"inline-flex shrink-0 items-center gap-1 rounded-[2px] px-1.5 py-0.5 font-mono text-[9px] font-black tracking-[0.08em] uppercase",
							isLiveStream && isPlaying
								? "bg-[#b52e12] text-[#f5f0e6] shadow-[0_0_8px_rgba(212,65,31,0.75)]"
								: "border border-[#d4411f]/75 bg-[#2a231e] text-[#f5f0e6]"
						)}
					>
						<span
							aria-hidden="true"
							className={cn(
								"size-1.5 rounded-full bg-[#f5f0e6]",
								isLiveStream && isPlaying && "animate-pulse motion-reduce:animate-none"
							)}
						/>
						<span>LIVE</span>
					</span>
				</span>
			</button>
		</div>
	);
});

interface CassetteSpineItemProps {
	song: MusicTrack;
	index: number;
	isActive: boolean;
	isPlaying: boolean;
	onSelect: (track: MusicTrack) => void;
}

const CassetteSpineItem = memo(function CassetteSpineItem({
	song,
	index,
	isActive,
	isPlaying,
	onSelect,
}: CassetteSpineItemProps) {
	const styleVariant = index % 5;
	const trackNumber = (index + 1).toString().padStart(2, "0");
	const isTrackPlaying = isActive && isPlaying;

	return (
		<div className="audio-deck-slot">
			<button
				type="button"
				onClick={() => onSelect(song)}
				aria-pressed={isTrackPlaying}
				data-spine-style={styleVariant}
				className={cn(
					"audio-deck-spine min-h-[46px] cursor-pointer",
					isActive && "audio-deck-spine-active"
				)}
			>
				{styleVariant === 0 && (
					<span className="audio-deck-spine-paper-0 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5">
						<span className="min-w-0 flex-1">
							<span className="block truncate font-sans text-[12px] font-black tracking-[0.04em] text-[#8c1d0a] uppercase leading-tight [text-shadow:1px_1px_0_rgba(24,18,12,0.28)]">
								{song.title}
							</span>
							<span className="mt-0.5 block truncate font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#241e11] uppercase leading-tight">
								{song.artist}
							</span>
						</span>
						{isActive ? (
							<SpinePlayBadge isPlaying={isTrackPlaying} />
						) : (
							<span className="flex shrink-0 flex-col items-end leading-none">
								<span className="font-mono text-[7.5px] font-bold tracking-[0.1em] text-[#2c2516] uppercase tabular-nums">
									AZ-{trackNumber}
								</span>
								<span className="mt-0.5 font-mono text-[10px] font-black tracking-[0.06em] text-[#18120c] uppercase tabular-nums">
									VOL. {trackNumber}
								</span>
							</span>
						)}
					</span>
				)}

				{styleVariant === 1 && (
					<span className="audio-deck-spine-paper-1 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2 py-1.5">
						<span className="flex w-[38px] shrink-0 flex-col items-start leading-none">
							<span className="font-mono text-[7.5px] font-bold tracking-[0.06em] text-[#453f37] uppercase tabular-nums">
								AZT {trackNumber}
							</span>
							<span className="mt-0.5 border border-[#453f37]/60 px-0.5 font-mono text-[6.5px] font-bold tracking-[0.06em] text-[#453f37] uppercase">
								CrO2
							</span>
						</span>

						<span className="min-w-0 flex-1 text-center">
							<span className="block truncate font-sans text-[11.5px] font-black tracking-[0.05em] text-[#b52e12] uppercase leading-tight">
								{song.title}
							</span>
							<span className="mt-0.5 block truncate font-mono text-[9px] font-semibold tracking-[0.08em] text-[#332d26] uppercase leading-tight">
								{song.artist}
							</span>
						</span>

						{isActive ? (
							<SpinePlayBadge isPlaying={isTrackPlaying} />
						) : (
							<span
								aria-hidden="true"
								className="grid w-[22px] shrink-0 grid-cols-2 place-items-center gap-[3px]"
							>
								<span className="size-1.5 rounded-full bg-[#231e18]" />
								<span className="size-1.5 rounded-full bg-[#231e18]" />
								<span className="size-1.5 rounded-full bg-[#231e18]" />
								<span className="size-1.5 rounded-full bg-[#231e18]" />
							</span>
						)}
					</span>
				)}

				{styleVariant === 2 && (
					<span className="audio-deck-spine-paper-2 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5">
						<span className="min-w-0 flex-1">
							<span className="block truncate font-serif text-[12px] font-bold tracking-[0.04em] text-[#f7f5ee] uppercase leading-tight">
								{song.title}
							</span>
							<span className="mt-0.5 block truncate font-mono text-[9px] font-medium tracking-[0.06em] text-[#e6f4ec] uppercase leading-tight">
								{song.artist}
							</span>
						</span>

						{isActive ? (
							<SpinePlayBadge isPlaying={isTrackPlaying} />
						) : (
							<span className="flex shrink-0 flex-col items-center border border-[#f7f5ee]/85 px-1.5 py-0.5 leading-none">
								<span className="font-mono text-[8px] font-black tracking-[0.1em] text-[#f7f5ee] uppercase">
									AZC
								</span>
								<span className="mt-0.5 font-mono text-[7.5px] font-bold tracking-[0.08em] text-[#e6f4ec] tabular-nums">
									{trackNumber}
								</span>
							</span>
						)}
					</span>
				)}

				{styleVariant === 3 && (
					<span className="audio-deck-spine-paper-3 flex min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 py-1.5">
						<span
							aria-hidden="true"
							className="h-6 w-[2px] shrink-0 bg-[#f4ecd8]/75"
						/>
						<span className="min-w-0 flex-1">
							<span className="block truncate font-serif text-[11.5px] font-bold tracking-[0.09em] text-[#f4ecd8] uppercase leading-tight">
								{song.title}
							</span>
							<span className="mt-0.5 block truncate font-serif text-[10.5px] italic text-[#e5d5ad] leading-tight">
								{song.artist}
							</span>
						</span>

						{isActive ? (
							<SpinePlayBadge isPlaying={isTrackPlaying} />
						) : (
							<span className="shrink-0 border-l border-[#f4ecd8]/30 pl-1.5 font-mono text-[8px] font-bold tracking-[0.12em] text-[#e5decb] uppercase tabular-nums">
								AZ-{trackNumber}
							</span>
						)}
					</span>
				)}

				{styleVariant === 4 && (
					<span className="audio-deck-spine-paper-4 relative flex min-w-0 flex-1 items-center gap-2 overflow-hidden rounded-[2px] px-2.5 py-1.5">
						<span className="relative z-10 min-w-0 flex-1">
							<span className="block truncate font-serif text-[11.5px] font-bold tracking-[0.04em] text-[#18120c] uppercase leading-tight">
								{song.title}
							</span>
							<span className="mt-0.5 block truncate font-serif text-[10.5px] italic text-[#3b2b22] leading-tight">
								{song.artist}
							</span>
						</span>

						<span
							aria-hidden="true"
							className="pointer-events-none flex h-10 shrink-0 items-stretch gap-1 -skew-x-18 opacity-90"
						>
							<span className="w-[6px] bg-[#c93818]" />
							<span className="w-[6px] bg-[#e0a214]" />
						</span>

						{isActive ? (
							<SpinePlayBadge isPlaying={isTrackPlaying} />
						) : (
							<span className="relative z-10 shrink-0 font-mono text-[8px] font-extrabold tracking-[0.08em] text-[#18120c] uppercase tabular-nums">
								TC {trackNumber}
							</span>
						)}
					</span>
				)}
			</button>
		</div>
	);
});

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

interface LocalSegmentedSeekBarProps {
	canSeek: boolean;
	isLive: boolean;
	isPlaying: boolean;
	progress: number;
	currentTime: number;
	duration: number;
	currentTimeLabel: string;
	totalTimeLabel: string;
	onSeek: (nextSeconds: number) => void;
}

const LocalSegmentedSeekBar = memo(function LocalSegmentedSeekBar({
	canSeek,
	isLive,
	isPlaying,
	progress,
	currentTime,
	duration,
	currentTimeLabel,
	totalTimeLabel,
	onSeek,
}: LocalSegmentedSeekBarProps) {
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
		<div className="flex min-w-0 flex-1 items-center gap-2 lg:flex-[1.6]">
			<span className="w-9 shrink-0 text-right font-mono text-[10px] font-semibold text-[var(--deck-ink-muted)] tabular-nums">
				{isLive ? (isPlaying ? "ON" : "OFF") : currentTimeLabel}
			</span>

			<div
				ref={trackRef}
				role="slider"
				tabIndex={canSeek ? 0 : -1}
				aria-label="Seek track"
				aria-valuemin={0}
				aria-valuemax={Math.round(Number.isFinite(duration) ? duration : 0)}
				aria-valuenow={Math.round(Number.isFinite(currentTime) ? currentTime : 0)}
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
					"audio-deck-well audio-deck-focus flex h-11 min-w-0 flex-1 touch-none items-center gap-[2px] rounded-[6px] px-2 py-2.5 select-none",
					canSeek ? "cursor-pointer" : "cursor-default opacity-80"
				)}
			>
				{Array.from({ length: SEEK_SEGMENTS }, (_, idx) => {
					const active = idx < litSegments;
					return (
						<span
							key={idx}
							className={cn(
								"h-full flex-1 rounded-[2px] transition-colors duration-100 motion-reduce:transition-none",
								active
									? isLive
										? "bg-tomato/90"
										: "bg-[#f08e3a]"
									: "bg-black/25 dark:bg-white/10"
							)}
						/>
					);
				})}
			</div>

			<span
				className={cn(
					"w-9 shrink-0 font-mono text-[10px] font-semibold tabular-nums",
					isLive ? "text-brand dark:text-tomato" : "text-[var(--deck-ink-muted)]"
				)}
			>
				{totalTimeLabel}
			</span>
		</div>
	);
});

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
	const [bayView, setBayView] = useState<BayViewMode>("tape");
	const [selectedVisualStyle, setSelectedVisualStyle] = useState<string>(DEFAULT_VISUAL_STYLE);
	const [isFullscreen, setIsFullscreen] = useState(false);
	const [radioStatus, setRadioStatus] = useState<RadioStreamStatus>("idle");
	const playerContainerRef = useRef<HTMLDivElement>(null);

	const isLiveStream = isLiveRadioTrack(currentTrack);
	const isOrbitMode = selectedVisualStyle === ORBIT_STYLE_ID;

	const activeTrackIndex = useMemo(() => {
		if (!currentTrack || isLiveStream) return -1;
		return tracks.findIndex((song) => song.src === currentTrack.id);
	}, [currentTrack, isLiveStream, tracks]);

	const activeTapeSpec =
		activeTrackIndex >= 0
			? (TAPE_SPEC_CLASSES[activeTrackIndex % TAPE_SPEC_CLASSES.length] ?? "EX60")
			: "EX60";

	const bayBiasPlateLabel = isLiveStream
		? "FM 98.4 · LIVE"
		: currentTrack
			? `TYPE II CrO2 · ${activeTapeSpec}`
			: "DECK READY";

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

	const handleSongSelect = useCallback(
		(track: MusicTrack) => {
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
		},
		[currentTrack?.id, isPlaying, pauseTrack, playTrack, resumeTrack, setPlaylist, storePlaylist]
	);

	const handleRadioToggle = useCallback(() => {
		setDeckTab("studio");
		toggleAzRadioStream();
	}, []);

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

	const lcdStatusBadge = isLiveStream
		? radioStatus === "connecting"
			? "TUNING"
			: radioStatus === "error"
				? "RETRY"
				: "FM LIVE"
		: isPlaying
			? "STUDIO · PLAY"
			: currentTrack
				? "STUDIO · PAUSE"
				: "STANDBY";

	const volumePercent = isMuted ? 0 : Math.round(volume * 100);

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

	return (
		<div
			ref={playerContainerRef}
			className={cn(
				"audio-deck w-full transition-all duration-300 motion-reduce:transition-none",
				isFullscreen &&
					"fixed inset-0 z-50 flex h-dvh w-screen max-w-none flex-col justify-between bg-[#0e0d0b] p-3 sm:p-5"
			)}
			data-local-music-player
		>
			<div
				onClickCapture={handleDeckClickCapture}
				className={cn(
					"audio-deck-chassis flex flex-col p-3 sm:p-4",
					isFullscreen && "h-full flex-1"
				)}
			>
				<div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5">
					<div
						className="audio-deck-well inline-flex max-w-full flex-wrap items-center gap-1 rounded-[7px] p-1"
						role="tablist"
						aria-label="Audio source"
					>
						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "studio" && !isLiveStream}
							onClick={() => setDeckTab("studio")}
							className={cn(
								"audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase",
								deckTab === "studio" && !isLiveStream && "audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60"
							)}
						>
							<Music
								className={cn(
									"size-3.5",
									deckTab === "studio" && !isLiveStream && "text-brand dark:text-[#f08e3a]"
								)}
								aria-hidden="true"
							/>
							<span>Studio Deck</span>
							<span className="text-[var(--deck-ink-muted)] tabular-nums">({tracks.length})</span>
						</button>

						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "studio" && isLiveStream}
							onClick={handleRadioToggle}
							className={cn(
								"audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase",
								deckTab === "studio" && isLiveStream && "audio-deck-key-active ring-1 ring-inset ring-tomato/60"
							)}
						>
							<span
								className={cn(
									"size-2 rounded-full",
									isLiveStream && isPlaying
										? "animate-pulse bg-tomato shadow-[0_0_6px_rgba(242,103,79,0.85)] motion-reduce:animate-none"
										: "bg-brand dark:bg-tomato"
								)}
								aria-hidden="true"
							/>
							<span>AZ-Radi0</span>
							<span className="hidden text-[var(--deck-ink-muted)] sm:inline">Live</span>
						</button>

						<button
							type="button"
							role="tab"
							aria-selected={deckTab === "soundcloud"}
							onClick={handleOpenSoundCloud}
							className={cn(
								"audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase",
								deckTab === "soundcloud" && "audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60"
							)}
						>
							<Radio
								className={cn(
									"size-3.5",
									deckTab === "soundcloud" && "text-brand dark:text-[#f08e3a]"
								)}
								aria-hidden="true"
							/>
							<span>SoundCloud</span>
						</button>
					</div>

					<div className="flex items-center gap-2">
						{isLiveStream && (
							<span className="audio-deck-lcd inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3 py-1 font-mono text-[10px] font-bold tracking-[0.1em] uppercase">
								<span
									className={cn(
										"relative z-10 size-1.5 rounded-full bg-[#18120c]",
										isPlaying && "animate-pulse motion-reduce:animate-none"
									)}
									aria-hidden="true"
								/>
								<span className="relative z-10">{radioStatusLabel}</span>
							</span>
						)}
						<button
							type="button"
							onClick={toggleFullscreen}
							className="audio-deck-key flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-[6px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase"
							aria-label={isFullscreen ? "Exit fullscreen player" : "Enter fullscreen player"}
							title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Player"}
						>
							{isFullscreen ? (
								<>
									<Minimize2 className="size-3.5" aria-hidden="true" />
									<span className="hidden sm:inline">Exit Full</span>
								</>
							) : (
								<>
									<Maximize2 className="size-3.5" aria-hidden="true" />
									<span className="hidden sm:inline">Full Screen</span>
								</>
							)}
						</button>
					</div>
				</div>

				{deckTab === "soundcloud" ? (
					<div
						className={cn(
							"audio-deck-well relative flex flex-col gap-3 rounded-[8px] p-3 sm:p-4",
							isFullscreen ? "flex-1" : "min-h-[460px]"
						)}
					>
						<div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 pb-2.5 dark:border-white/10">
							<div>
								<p className="font-mono text-xs font-bold tracking-wider text-[var(--deck-ink)] uppercase">
									SoundCloud · eprumental
								</p>
								<p className="text-xs text-[var(--deck-ink-muted)]">
									Browse and stream tracks directly from Ehsan&apos;s SoundCloud catalog.
								</p>
							</div>
							<a
								href={SOUNDCLOUD_PROFILE_URL}
								target="_blank"
								rel="noopener noreferrer"
								className="audio-deck-key inline-flex min-h-[44px] items-center gap-1.5 rounded-[6px] px-3.5 py-2 font-mono text-[11px] font-semibold tracking-wider uppercase"
							>
								<span>Open Profile</span>
								<ExternalLink className="size-3.5" aria-hidden="true" />
							</a>
						</div>
						<div className="audio-deck-window min-h-[380px] flex-1">
							<iframe
								title="Ehsan Pourhadi on SoundCloud"
								width="100%"
								height="420"
								className="relative z-10 h-full min-h-[380px] w-full"
								allow="autoplay"
								src={SOUNDCLOUD_WIDGET_URL}
							/>
						</div>
					</div>
				) : (
					<div
						className={cn(
							"flex min-h-0 flex-col gap-3.5 lg:flex-row",
							isFullscreen ? "flex-1" : "lg:h-[580px]"
						)}
					>
						<div className="audio-deck-well relative flex min-w-0 flex-1 flex-col overflow-hidden rounded-[8px] p-2.5 sm:p-3">
						
							<div className="relative z-20 mb-2.5 flex flex-wrap items-center justify-between gap-2.5 border-b border-black/10 pb-2.5 dark:border-white/10">
								<div className="flex flex-wrap items-center gap-2">
									<div
										className="audio-deck-well inline-flex items-center gap-1 rounded-[7px] p-1"
										role="tablist"
										aria-label="Deck bay view"
									>
										<button
											type="button"
											role="tab"
											aria-selected={bayView === "tape"}
											onClick={() => setBayView("tape")}
											className={cn(
												"audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] uppercase",
												bayView === "tape" &&
													"audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60"
											)}
										>
											<span
												className={cn(
													"size-1.5 rounded-full",
													bayView === "tape" && isPlaying
														? "animate-pulse bg-[#f08e3a] shadow-[0_0_6px_rgba(240,142,58,0.85)] motion-reduce:animate-none"
														: bayView === "tape"
															? "bg-[#f08e3a]"
															: "bg-black/25 dark:bg-white/25"
												)}
												aria-hidden="true"
											/>
											<span>TAPE</span>
										</button>
										<button
											type="button"
											role="tab"
											aria-selected={bayView === "visual"}
											onClick={() => setBayView("visual")}
											className={cn(
												"audio-deck-key inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 font-mono text-[11px] font-bold tracking-[0.1em] uppercase",
												bayView === "visual" &&
													"audio-deck-key-active ring-1 ring-inset ring-[#f08e3a]/60"
											)}
										>
											<span
												className={cn(
													"size-1.5 rounded-full",
													bayView === "visual" && isPlaying
														? "animate-pulse bg-[#f08e3a] shadow-[0_0_6px_rgba(240,142,58,0.85)] motion-reduce:animate-none"
														: bayView === "visual"
															? "bg-[#f08e3a]"
															: "bg-black/25 dark:bg-white/25"
												)}
												aria-hidden="true"
											/>
											<span>VISUAL</span>
										</button>
									</div>

									<span className="hidden font-mono text-[10px] font-semibold tracking-wider text-[var(--deck-ink-muted)] uppercase sm:inline">
										{bayView === "visual"
											? isPlaying
												? "Reactive"
												: "Ambient"
											: isPlaying
												? "Deck Running"
												: "Deck Standby"}
									</span>
								</div>

								{bayView === "visual" ? (
									<div className="flex min-w-0 items-center gap-2">
										<label
											htmlFor="visualizer-style-select"
											className="shrink-0 font-mono text-[10px] font-bold tracking-[0.12em] text-[var(--deck-ink-muted)] uppercase"
										>
											Style
										</label>
										<div className="relative min-w-0">
											<select
												id="visualizer-style-select"
												value={selectedVisualStyle}
												onChange={(e) => setSelectedVisualStyle(e.target.value)}
												className="audio-deck-select min-h-[44px] w-full min-w-[160px] py-2 pr-9 pl-3 font-mono text-xs font-semibold sm:w-auto sm:min-w-[210px]"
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
												className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[var(--deck-ink-muted)]"
												aria-hidden="true"
											/>
										</div>
									</div>
								) : (
									<div
										className="audio-deck-bias-plate inline-flex min-h-[44px] items-center gap-2 rounded-[6px] px-3 py-1.5 font-mono text-[10px] font-bold tracking-[0.12em] uppercase"
										aria-live="polite"
									>
										<span
											aria-hidden="true"
											className={cn(
												"size-1.5 shrink-0 rounded-full",
												isLiveStream
													? "bg-tomato"
													: currentTrack
														? "bg-[#f08e3a]"
														: "bg-black/30 dark:bg-white/25"
											)}
										/>
										<span>{bayBiasPlateLabel}</span>
									</div>
								)}
							</div>

							<div className="audio-deck-window relative z-10 flex min-h-[280px] flex-1 sm:min-h-[340px] lg:min-h-0">
								{bayView === "tape" ? (
									<LoadedCassetteDeck
										title={currentTrack?.title ?? null}
										artist={currentTrack?.artist ?? null}
										isPlaying={isPlaying}
										isLiveStream={isLiveStream}
										radioStatus={radioStatus}
										tapeSpec={activeTapeSpec}
									/>
								) : isOrbitMode ? (
									<>
										<AudioVisualizer />
										<div className="pointer-events-none absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 justify-center">
											<div
												className={cn(
													"h-24 w-24 rounded-full sm:h-28 sm:w-28",
													isPlaying && "animate-spin motion-reduce:animate-none"
												)}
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
															background: "linear-gradient(145deg, #f2933f, #cf661d)",
															boxShadow: "0 2px 8px rgba(240, 142, 58, 0.45)",
														}}
													>
														<div className="flex h-full w-full items-center justify-center rounded-full">
															<div className="h-3 w-3 rounded-full bg-[#18120c]" />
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

						<div className="audio-deck-well flex min-w-0 w-full shrink-0 flex-col overflow-hidden rounded-[8px] lg:w-80 xl:w-96">
							<div className="border-b border-black/10 px-3.5 py-3 dark:border-white/10">
								<div className="flex items-center gap-2">
									<Music className="size-4 text-brand dark:text-tomato" aria-hidden="true" />
									<span className="font-mono text-xs font-bold tracking-[0.08em] text-[var(--deck-ink)] uppercase">
										Cassette Rack
									</span>
									<span className="ml-auto font-mono text-[10px] font-semibold text-[var(--deck-ink-muted)] tabular-nums">
										1 live · {tracks.length} tapes
									</span>
								</div>
							</div>

							<div className="audio-deck-rack flex-1 overflow-x-hidden overflow-y-auto py-1">
								<RadioCartridgeSpine
									isLiveStream={isLiveStream}
									isPlaying={isPlaying}
									radioStatus={radioStatus}
									onToggle={handleRadioToggle}
								/>

								{tracks.length === 0 ? (
									<div className="m-2 rounded-[4px] bg-[#1b1814] p-4 text-center font-mono text-xs text-[#a89f91]">
										No local music tracks found
									</div>
								) : (
									tracks.map((song, index) => (
										<CassetteSpineItem
											key={song.src}
											song={song}
											index={index}
											isActive={currentTrack?.id === song.src}
											isPlaying={isPlaying}
											onSelect={handleSongSelect}
										/>
									))
								)}
							</div>
						</div>
					</div>
				)}

				<div className="mt-3.5 flex flex-col gap-3 lg:flex-row lg:items-center">
					<div className="audio-deck-lcd flex min-w-0 flex-1 flex-col justify-center rounded-[6px] px-3 py-2">
						<div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[9px] font-bold tracking-[0.1em] text-[#18120c] uppercase tabular-nums">
							<span className="inline-flex min-w-0 items-center gap-1.5 truncate">
								<span
									aria-hidden="true"
									className={cn(
										"size-1.5 shrink-0 rounded-full",
										isPlaying ? "bg-[#18120c]" : "bg-[#18120c]/35"
									)}
								/>
								<span className="truncate">{lcdStatusBadge}</span>
							</span>
							<span className="shrink-0">
								{isLiveStream ? "FM 98.4" : `${currentTimeLabel}/${totalTimeLabel}`}
							</span>
						</div>
						<p className="relative z-10 mt-0.5 truncate font-mono text-xs font-bold leading-tight text-[#18120c]">
							{currentTrack?.title || "No track selected"}
						</p>
						<p className="relative z-10 truncate font-mono text-[11px] font-normal leading-tight text-[#18120c]">
							{isLiveStream
								? radioStatus === "connecting"
									? "Connecting to AZ-Radi0…"
									: radioStatus === "error"
										? "Stream unavailable. Press Play to retry"
										: "Absolute Zero 24/7 Live Stream"
								: currentTrack?.artist || "Select a track or tune into AZ-Radi0"}
						</p>
					</div>

					<div className="audio-deck-well flex shrink-0 items-center justify-center gap-1 rounded-[7px] p-1">
						<button
							type="button"
							onClick={prevTrack}
							disabled={!currentTrack || isLiveStream}
							aria-label="Previous track"
							className="audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] disabled:cursor-not-allowed disabled:opacity-40"
						>
							<SkipBack className="size-4" aria-hidden="true" />
						</button>
						<button
							type="button"
							onClick={handlePlayPause}
							aria-label={isPlaying ? "Pause" : "Play"}
							className={cn(
								"audio-deck-key relative inline-flex h-11 min-w-[54px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] px-3",
								isPlaying && "audio-deck-key-active ring-1 ring-inset ring-tomato/55"
							)}
						>
							<span
								aria-hidden="true"
								className={cn(
									"absolute top-1.5 right-1.5 size-1.5 rounded-full transition-colors motion-reduce:transition-none",
									isPlaying
										? isLiveStream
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
						</button>
						<button
							type="button"
							onClick={nextTrack}
							disabled={!currentTrack || isLiveStream}
							aria-label="Next track"
							className="audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px] disabled:cursor-not-allowed disabled:opacity-40"
						>
							<SkipForward className="size-4" aria-hidden="true" />
						</button>
					</div>

					<LocalSegmentedSeekBar
						canSeek={hasFiniteDuration}
						isLive={isLiveStream}
						isPlaying={isPlaying}
						progress={progress}
						currentTime={currentTime}
						duration={duration}
						currentTimeLabel={currentTimeLabel}
						totalTimeLabel={totalTimeLabel}
						onSeek={requestSeek}
					/>

					<div className="audio-deck-well flex shrink-0 items-center gap-1.5 rounded-[7px] p-1 lg:w-40">
						<button
							type="button"
							onClick={() => setMuted(!isMuted)}
							aria-label={isMuted ? "Unmute" : "Mute"}
							aria-pressed={isMuted}
							data-deck-unmute={isMuted ? "true" : undefined}
							className={cn(
								"audio-deck-key inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[6px]",
								isMuted && "audio-deck-key-active"
							)}
						>
							{isMuted || volume === 0 ? (
								<VolumeX className="size-4" aria-hidden="true" />
							) : (
								<Volume2 className="size-4" aria-hidden="true" />
							)}
						</button>
						<div className="relative flex h-11 min-w-[64px] flex-1 items-center px-1.5">
							<input
								type="range"
								min={0}
								max={100}
								value={volumePercent}
								onChange={(e) => {
									setVolume(Number(e.target.value) / 100);
									if (isMuted) setMuted(false);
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
	);
};

export default LocalMusicPlayer;
