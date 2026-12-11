import { Headphones, Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAudioStore } from "@/store/useAudioStore";
import { getArticleTrackId, toggleArticleAudio } from "@/utils/audioSystem";

export interface BlogListenButtonProps {
	slug: string;
	title: string;
	src: string;
	durationSeconds: number;
}

function formatDurationLabel(seconds: number): string | null {
	if (!Number.isFinite(seconds) || seconds <= 0) return null;
	if (seconds < 60) {
		return `${Math.max(1, Math.round(seconds))} sec`;
	}
	return `${Math.max(1, Math.round(seconds / 60))} min`;
}

export function BlogListenButton({
	slug,
	title,
	src,
	durationSeconds,
}: BlogListenButtonProps) {
	const trackId = getArticleTrackId(slug);
	const isCurrentArticle = useAudioStore((state) => state.currentTrack?.id === trackId);
	const isPlaying = useAudioStore((state) => state.isPlaying);

	const isActivePlaying = isCurrentArticle && isPlaying;
	const isActivePaused = isCurrentArticle && !isPlaying;
	const durationLabel = formatDurationLabel(durationSeconds);

	const handleClick = () => {
		toggleArticleAudio({ slug, title, src, durationSeconds });
	};

	const ariaLabel = isActivePlaying
		? `Pause narration of ${title} in header player`
		: isActivePaused
			? `Resume narration of ${title} in header player`
			: durationLabel
				? `Listen to ${title} (${durationLabel}) in header player`
				: `Listen to ${title} in header player`;

	return (
		<div className="mb-8 flex flex-wrap items-center gap-3">
			<button
				type="button"
				onClick={handleClick}
				aria-pressed={isActivePlaying}
				aria-label={ariaLabel}
				className={cn(
					"group inline-flex min-h-[44px] cursor-pointer items-center gap-3 rounded-none border-[1.5px] pr-4 font-mono text-xs font-semibold tracking-[0.04em] shadow-[3px_3px_0_var(--card-shadow)] transition-[transform,box-shadow,background-color,color,border-color] duration-75 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none motion-reduce:active:translate-x-0 motion-reduce:active:translate-y-0",
					isActivePlaying
						? "border-ink bg-pink text-ink hover:bg-mustard"
						: "border-[var(--card-border)] bg-card text-card-foreground hover:border-ink hover:bg-mustard hover:text-ink"
				)}
			>
				<span
					className={cn(
						"inline-flex size-11 shrink-0 items-center justify-center border-r-[1.5px] transition-colors duration-75 motion-reduce:transition-none",
						isActivePlaying
							? "border-ink bg-ink text-paper"
							: "border-[var(--card-border)] bg-mustard text-ink group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
					)}
					aria-hidden="true"
				>
					{isActivePlaying ? (
						<Pause className="size-4 fill-current" />
					) : isActivePaused ? (
						<Play className="size-4 translate-x-[1px] fill-current" />
					) : (
						<Headphones className="size-4" />
					)}
				</span>

				<span className="inline-flex items-center gap-2 py-2 uppercase">
					{isActivePlaying && (
						<span
							className="size-2 shrink-0 bg-ink animate-pulse motion-reduce:animate-none"
							aria-hidden="true"
						/>
					)}
					<span>
						{isActivePlaying
							? "Playing in header"
							: isActivePaused
								? "Paused · Resume"
								: "Listen to this article"}
					</span>
					{durationLabel && !isActivePlaying && !isActivePaused && (
						<span className="opacity-75 tabular-nums">· {durationLabel}</span>
					)}
				</span>
			</button>
		</div>
	);
}
