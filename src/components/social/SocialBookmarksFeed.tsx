import { useEffect, useMemo, useRef, useState } from "react";
import {
	ArrowUpRight,
	Check,
	ChevronLeft,
	ChevronRight,
	Copy,
	ExternalLink,
	GitFork,
	Image as ImageIcon,
	Link2,
	Play,
	Search,
	Star,
	Video,
	X,
} from "lucide-react";
import type { SocialPost } from "@/types/social";

interface SocialBookmarksFeedProps {
	posts: SocialPost[];
}

type FeedPlatform = "tiktok" | "github" | "linkedin" | "video" | "image" | "link";
type FilterPlatform = "all" | FeedPlatform;
type SortOption = "newest" | "oldest" | "stars";

const PAGE_SIZE = 18;
const PROFILE_AVATAR = "/img/profile.jpg";

const PLATFORM_LABELS: Record<FeedPlatform, string> = {
	github: "GitHub Stars",
	tiktok: "TikTok",
	linkedin: "LinkedIn",
	video: "Video",
	image: "Images",
	link: "Links",
};

const PLATFORM_BADGE_LABELS: Record<FeedPlatform, string> = {
	github: "GitHub",
	tiktok: "TikTok",
	linkedin: "LinkedIn",
	video: "Video",
	image: "Images",
	link: "Links",
};

const PLATFORM_ORDER: readonly FeedPlatform[] = [
	"tiktok",
	"github",
	"linkedin",
	"video",
	"image",
	"link",
] as const;

function GitHubIcon({ className = "size-4" }: { className?: string }) {
	return (
		<svg
			className={className}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden="true"
		>
			<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
		</svg>
	);
}

function TikTokIcon({ className = "size-4" }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.46 6.27 6.27 0 0 0 1.88-4.48V8.33a8.27 8.27 0 0 0 4.89 1.57V6.69z" />
		</svg>
	);
}

function LinkedInIcon({ className = "size-4" }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
			<path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
		</svg>
	);
}

function PlatformIcon({ platform, className = "size-3.5" }: { platform: FeedPlatform; className?: string }) {
	if (platform === "github") return <GitHubIcon className={className} />;
	if (platform === "tiktok") return <TikTokIcon className={className} />;
	if (platform === "linkedin") return <LinkedInIcon className={className} />;
	if (platform === "video") return <Video className={className} />;
	if (platform === "image") return <ImageIcon className={className} />;
	return <Link2 className={className} />;
}

function getPlatform(post: SocialPost): FeedPlatform {
	if (post.kind === "link" && post.href?.toLowerCase().includes("linkedin.com")) {
		return "linkedin";
	}
	return post.kind;
}

function getAuthorHandle(post: SocialPost, platform: FeedPlatform): string {
	if (platform === "tiktok") {
		const match = post.href?.match(/@([a-zA-Z0-9_.-]+)/);
		return match ? `@${match[1]}` : "@ehsanpourhadi462";
	}
	if (platform === "linkedin") {
		return "in/ehsanp";
	}
	if (platform === "github") {
		return "@ehsanpo";
	}
	return "@ehsanpo";
}

function getActionVerb(platform: FeedPlatform): string {
	if (platform === "github") return "starred a repo";
	if (platform === "tiktok") return "posted a reel";
	if (platform === "linkedin") return "shared on LinkedIn";
	if (platform === "video") return "shared a video";
	if (platform === "image") return "shared a visual";
	return "shared a link";
}

function formatNumber(num: number): string {
	if (num >= 1000) {
		return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`;
	}
	return num.toLocaleString();
}

function formatDate(value?: string): string | null {
	if (!value) return null;
	const parsed = Date.parse(value);
	if (Number.isNaN(parsed)) return value;
	return new Intl.DateTimeFormat("en-GB", {
		day: "2-digit",
		month: "short",
		year: "numeric",
	}).format(new Date(parsed));
}

function getDisplayHost(post: SocialPost): string {
	const rawUrl = post.href || post.repoUrl || post.embedUrl;
	if (!rawUrl) return "ehsan.se";
	try {
		return new URL(rawUrl).hostname.replace(/^www\./, "");
	} catch {
		return "ehsan.se";
	}
}

function getExternalUrl(post: SocialPost): string | null {
	return post.href || post.repoUrl || null;
}

function getPlatformBadgeClasses(platform: FeedPlatform): string {
	if (platform === "tiktok") return "bg-blush text-ink border-ink";
	if (platform === "linkedin") return "bg-cobalt text-ink border-ink";
	if (platform === "github") return "bg-mustard text-ink border-ink";
	if (platform === "video") return "bg-tomato text-ink border-ink";
	return "bg-mint text-ink border-ink";
}

function MediaThumbnail({
	src,
	alt,
	platform,
	className = "h-full w-full object-cover",
}: {
	src?: string;
	alt: string;
	platform: FeedPlatform;
	className?: string;
}) {
	const [failed, setFailed] = useState(false);

	if (!src || failed) {
		return (
			<div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink p-4 text-center text-cream">
				<PlatformIcon platform={platform} className="size-8 opacity-90" />
				<span className="font-mono text-[11px] uppercase tracking-wider opacity-80">
					{PLATFORM_LABELS[platform]}
				</span>
			</div>
		);
	}

	return (
		<img
			src={src}
			alt={alt}
			loading="lazy"
			decoding="async"
			onError={() => setFailed(true)}
			className={className}
		/>
	);
}

function TikTokReelCard({
	post,
	onPreview,
}: {
	post: SocialPost;
	onPreview: (post: SocialPost) => void;
}) {
	const formattedDate = formatDate(post.date);
	const handle = getAuthorHandle(post, "tiktok");

	return (
		<article className="hard group flex flex-col overflow-hidden bg-card text-card-foreground">
			<button
				type="button"
				onClick={() => onPreview(post)}
				className="relative aspect-[9/14] w-full overflow-hidden bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				aria-label={`Play TikTok reel from ${formattedDate ?? "feed"}`}
			>
				<MediaThumbnail
					src={post.mediaUrl}
					alt={`${post.title} (${formattedDate ?? handle})`}
					platform="tiktok"
					className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
				/>

				<div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />

				<div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-1.5 border border-ink bg-blush px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink">
					<TikTokIcon className="size-3" />
					TikTok
				</div>

				<div className="pointer-events-none absolute inset-0 flex items-center justify-center">
					<span className="flex size-12 items-center justify-center border-[1.5px] border-cream bg-ink/80 text-cream shadow-[3px_3px_0_var(--mustard)] transition-transform duration-150 group-hover:scale-110 motion-reduce:transition-none motion-reduce:transform-none">
						<Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
					</span>
				</div>

				<div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 text-cream">
					<p className="truncate font-mono text-[11px] font-medium text-cream/90">{handle}</p>
					{formattedDate ? (
						<p className="font-mono text-[10px] text-cream/75">{formattedDate}</p>
					) : null}
				</div>
			</button>

			<div className="flex items-center justify-between gap-2 border-t-[1.5px] border-[var(--card-border)] bg-card px-2.5 py-2">
				<button
					type="button"
					onClick={() => onPreview(post)}
					className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
				>
					<Play className="size-3.5" aria-hidden="true" />
					Play
				</button>
				{post.href ? (
					<a
						href={post.href}
						target="_blank"
						rel="noopener noreferrer"
						aria-label="Watch on TikTok (opens in new tab)"
						className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border-l-[1.5px] border-[var(--card-border)] pl-2 text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<ExternalLink className="size-4" aria-hidden="true" />
					</a>
				) : null}
			</div>
		</article>
	);
}

function FeedPostCard({
	post,
	copiedSlug,
	onCopyLink,
	onPreviewMedia,
}: {
	post: SocialPost;
	copiedSlug: string | null;
	onCopyLink: (post: SocialPost) => void;
	onPreviewMedia: (post: SocialPost) => void;
}) {
	const platform = getPlatform(post);
	const handle = getAuthorHandle(post, platform);
	const verb = getActionVerb(platform);
	const formattedDate = formatDate(post.date);
	const externalUrl = getExternalUrl(post);
	const host = getDisplayHost(post);
	const isCopied = copiedSlug === post.slug;
	const hasVisualMedia = Boolean(post.mediaUrl || post.poster);
	const isPlayable = platform === "tiktok" || platform === "video";

	return (
		<article className="hard flex h-full flex-col bg-card text-card-foreground">
			<header className="flex items-start justify-between gap-2 border-b border-border px-4 py-3">
				<div className="flex min-w-0 flex-1 items-center gap-2.5">
					<div className="size-9 shrink-0 overflow-hidden border-[1.5px] border-[var(--card-border)] bg-ink">
						<MediaThumbnail
							src={PROFILE_AVATAR}
							alt="Ehsan Pourhadi"
							platform={platform}
							className="h-full w-full object-cover object-top"
						/>
					</div>

					<div className="min-w-0 flex-1">
						<div className="flex items-center gap-1.5">
							<span className="truncate text-sm font-bold tracking-tight text-foreground">
								Ehsan Pourhadi
							</span>
							<span className="hidden truncate font-mono text-[11px] text-muted-foreground sm:inline">
								{handle}
							</span>
						</div>
						<div className="flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] text-muted-foreground">
							<span className="truncate">{verb}</span>
							{formattedDate ? (
								<>
									<span aria-hidden="true">·</span>
									<time dateTime={post.date} className="shrink-0">
										{formattedDate}
									</time>
								</>
							) : null}
						</div>
					</div>
				</div>

				<span
					className={`inline-flex shrink-0 items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${getPlatformBadgeClasses(platform)}`}
				>
					<PlatformIcon platform={platform} className="size-3" />
					{PLATFORM_BADGE_LABELS[platform]}
				</span>
			</header>

			<div className="flex flex-1 flex-col px-4 py-4">
				{platform === "github" ? (
					<div className="flex flex-1 flex-col justify-between border-[1.5px] border-[var(--card-border)] bg-background p-3.5 transition-colors hover:border-foreground">
						<div>
							<div className="flex items-start justify-between gap-2.5">
								<div className="min-w-0 space-y-1">
									<p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
										{host}
									</p>
									<h3 className="break-words text-base leading-snug font-bold tracking-tight text-foreground">
										{externalUrl ? (
											<a
												href={externalUrl}
												target="_blank"
												rel="noopener noreferrer"
												className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
											>
												{post.title}
											</a>
										) : (
											post.title
										)}
									</h3>
								</div>

								{externalUrl ? (
									<a
										href={externalUrl}
										target="_blank"
										rel="noopener noreferrer"
										aria-label={`Open ${post.title} on GitHub`}
										className="inline-flex size-11 shrink-0 items-center justify-center border-[1.5px] border-[var(--card-border)] bg-card text-foreground transition-colors hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
									>
										<ArrowUpRight className="size-4" aria-hidden="true" />
									</a>
								) : null}
							</div>

							{post.caption ? (
								<p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
									{post.caption}
								</p>
							) : null}
						</div>

						<div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-border pt-3 font-mono text-xs">
							{typeof post.stars === "number" ? (
								<span className="inline-flex items-center gap-1.5 border border-border bg-card px-2 py-1 text-foreground">
									<Star className="size-3.5 fill-mustard text-mustard" aria-hidden="true" />
									<span>{formatNumber(post.stars)}</span>
									<span className="text-muted-foreground">stars</span>
								</span>
							) : null}
							{typeof post.forks === "number" && post.forks > 0 ? (
								<span className="inline-flex items-center gap-1.5 border border-border bg-card px-2 py-1 text-foreground">
									<GitFork className="size-3.5 text-muted-foreground" aria-hidden="true" />
									<span>{formatNumber(post.forks)}</span>
									<span className="text-muted-foreground">forks</span>
								</span>
							) : null}
						</div>
					</div>
				) : platform === "tiktok" ? (
					<div className="flex flex-1 flex-col gap-3">
						{post.caption ? (
							<p className="line-clamp-2 text-sm leading-relaxed text-foreground">{post.caption}</p>
						) : null}

						<button
							type="button"
							onClick={() => onPreviewMedia(post)}
							className="group relative mt-auto block w-full overflow-hidden border-[1.5px] border-[var(--card-border)] bg-ink text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
							aria-label={`Play ${post.title} (${formattedDate ?? handle})`}
						>
							<div className="aspect-[4/3] w-full overflow-hidden bg-ink">
								<MediaThumbnail
									src={post.mediaUrl}
									alt={`${post.title} preview`}
									platform="tiktok"
									className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
								/>
							</div>

							<div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40 motion-reduce:transition-none">
								<span className="flex size-12 items-center justify-center border-[1.5px] border-cream bg-ink/85 text-cream shadow-[3px_3px_0_var(--blush)] transition-transform group-hover:scale-110 motion-reduce:transition-none motion-reduce:transform-none">
									<Play className="size-5 translate-x-0.5 fill-current" aria-hidden="true" />
								</span>
							</div>

							<div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5 text-cream">
								<p className="font-mono text-[11px] font-semibold uppercase tracking-wider">
									Play TikTok preview
								</p>
							</div>
						</button>
					</div>
				) : platform === "linkedin" ? (
					<div className="flex flex-1 flex-col gap-3">
						{post.caption ? (
							<p className="line-clamp-2 text-sm leading-relaxed text-foreground">{post.caption}</p>
						) : null}

						<a
							href={externalUrl ?? post.permalink}
							target={externalUrl ? "_blank" : undefined}
							rel={externalUrl ? "noopener noreferrer" : undefined}
							className="group flex flex-1 flex-col overflow-hidden border-[1.5px] border-[var(--card-border)] bg-background transition-colors hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							<div className="aspect-[16/9] w-full overflow-hidden bg-ink">
								<MediaThumbnail
									src={post.mediaUrl || PROFILE_AVATAR}
									alt="Ehsan Pourhadi LinkedIn profile preview"
									platform="linkedin"
									className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
								/>
							</div>

							<div className="flex flex-1 flex-col justify-between gap-3 p-3.5">
								<div className="space-y-1">
									<span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider opacity-75">
										<LinkedInIcon className="size-3.5" />
										{host}
									</span>
									<h3 className="text-base leading-snug font-bold tracking-tight">
										Ehsan Pourhadi — {post.title}
									</h3>
									<p className="line-clamp-2 text-sm leading-relaxed opacity-85">
										Full-Stack Developer, Technical Lead, AI Workflows &amp; Music Producer.
									</p>
								</div>

								<span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider">
									{post.ctaLabel || "Open LinkedIn"}
									<ArrowUpRight className="size-4" aria-hidden="true" />
								</span>
							</div>
						</a>
					</div>
				) : (
					<div className="flex flex-1 flex-col gap-3">
						<h3 className="break-words text-base leading-snug font-bold tracking-tight text-foreground">
							{post.title}
						</h3>
						{post.caption ? (
							<p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
								{post.caption}
							</p>
						) : null}
						{hasVisualMedia ? (
							<div className="mt-auto overflow-hidden border-[1.5px] border-[var(--card-border)] bg-ink">
								<div className="aspect-video w-full overflow-hidden">
									<MediaThumbnail
										src={post.poster || post.mediaUrl}
										alt={post.title}
										platform={platform}
										className="h-full w-full object-cover"
									/>
								</div>
							</div>
						) : null}
					</div>
				)}
			</div>

			<footer className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border px-3 py-2">
				<div className="flex items-center gap-1">
					<button
						type="button"
						onClick={() => onCopyLink(post)}
						className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						{isCopied ? (
							<>
								<Check className="size-3.5 text-brand" aria-hidden="true" />
								<span>Copied</span>
							</>
						) : (
							<>
								<Copy className="size-3.5" aria-hidden="true" />
								<span>Share</span>
							</>
						)}
					</button>

					{isPlayable ? (
						<button
							type="button"
							onClick={() => onPreviewMedia(post)}
							className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 font-mono text-xs font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							<Play className="size-3.5" aria-hidden="true" />
							<span>Play</span>
						</button>
					) : null}
				</div>

				{externalUrl ? (
					<a
						href={externalUrl}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 px-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						<span>{post.ctaLabel || `Open ${PLATFORM_BADGE_LABELS[platform]}`}</span>
						<ExternalLink className="size-3.5" aria-hidden="true" />
					</a>
				) : null}
			</footer>
		</article>
	);
}

function SocialProfileBar({
	totalCount,
	platformCounts,
	linkedinPost,
	selectedPlatform,
}: {
	totalCount: number;
	platformCounts: Map<FeedPlatform, number>;
	linkedinPost: SocialPost | undefined;
	selectedPlatform: FilterPlatform;
}) {
	const showPinnedLinkedIn = Boolean(linkedinPost && selectedPlatform !== "linkedin");

	return (
		<aside
			className={`grid grid-cols-1 gap-5 ${showPinnedLinkedIn ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]" : ""}`}
			aria-label="Profile"
		>
			<div className="hard flex flex-col justify-between gap-4 bg-card p-4 text-card-foreground sm:flex-row sm:items-center sm:p-5">
				<div className="flex min-w-0 items-center gap-3.5">
					<div className="size-12 shrink-0 overflow-hidden border-[1.5px] border-[var(--card-border)] bg-ink">
						<MediaThumbnail
							src={PROFILE_AVATAR}
							alt="Ehsan Pourhadi"
							platform="linkedin"
							className="h-full w-full object-cover object-top"
						/>
					</div>
					<div className="min-w-0">
						<div className="flex flex-wrap items-baseline gap-x-2">
							<h2 className="truncate text-base font-bold tracking-tight text-foreground">
								Ehsan Pourhadi
							</h2>
							<p className="font-mono text-xs text-muted-foreground">@ehsanpo</p>
						</div>
						<p className="mt-1 text-sm leading-snug text-muted-foreground">
							Full-stack engineer, AI workflow builder, and music producer. Live stream of reels,
							starred repos, and links.
						</p>
					</div>
				</div>

				<dl className="grid shrink-0 grid-cols-3 gap-2 text-center sm:w-[228px]">
					<div className="border border-border bg-background px-2 py-2">
						<dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
							Posts
						</dt>
						<dd className="mt-0.5 font-mono text-sm font-bold text-foreground">{totalCount}</dd>
					</div>
					<div className="border border-border bg-background px-2 py-2">
						<dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
							TikTok
						</dt>
						<dd className="mt-0.5 font-mono text-sm font-bold text-foreground">
							{platformCounts.get("tiktok") ?? 0}
						</dd>
					</div>
					<div className="border border-border bg-background px-2 py-2">
						<dt className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
							Stars
						</dt>
						<dd className="mt-0.5 font-mono text-sm font-bold text-foreground">
							{platformCounts.get("github") ?? 0}
						</dd>
					</div>
				</dl>
			</div>

			{showPinnedLinkedIn && linkedinPost ? (
				<a
					href={linkedinPost.href ?? linkedinPost.permalink}
					target={linkedinPost.href ? "_blank" : undefined}
					rel={linkedinPost.href ? "noopener noreferrer" : undefined}
					className="hard group flex flex-col justify-between gap-3 bg-card p-4 text-card-foreground transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:flex-row sm:items-center sm:p-5"
				>
					<div className="flex min-w-0 items-center gap-3.5">
						<div className="size-12 shrink-0 overflow-hidden border-[1.5px] border-[var(--card-border)] bg-ink">
							<MediaThumbnail
								src={linkedinPost.mediaUrl || PROFILE_AVATAR}
								alt="Ehsan Pourhadi on LinkedIn"
								platform="linkedin"
								className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:transform-none"
							/>
						</div>
						<div className="min-w-0">
							<div className="flex items-center gap-2">
								<span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-foreground">
									<LinkedInIcon className="size-3" />
									LinkedIn
								</span>
								<span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
									· Pinned
								</span>
							</div>
							<p className="mt-0.5 truncate text-sm font-bold tracking-tight text-foreground group-hover:underline">
								Ehsan Pourhadi · in/ehsanp
							</p>
							{linkedinPost.caption ? (
								<p className="mt-0.5 line-clamp-1 text-xs text-muted-foreground">
									{linkedinPost.caption}
								</p>
							) : null}
						</div>
					</div>

					<span className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 border-[1.5px] border-ink bg-cobalt px-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-ink transition-colors group-hover:bg-mustard">
						{linkedinPost.ctaLabel || "Open LinkedIn"}
						<ExternalLink className="size-3.5" aria-hidden="true" />
					</span>
				</a>
			) : null}
		</aside>
	);
}

function MediaPreviewModal({
	post,
	posts,
	onClose,
	onSelect,
}: {
	post: SocialPost;
	posts: SocialPost[];
	onClose: () => void;
	onSelect: (next: SocialPost) => void;
}) {
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);
	const currentIndex = posts.findIndex((item) => item.id === post.id);
	const prevPost = currentIndex > 0 ? posts[currentIndex - 1] : undefined;
	const nextPost =
		currentIndex !== -1 && currentIndex < posts.length - 1 ? posts[currentIndex + 1] : undefined;
	const formattedDate = formatDate(post.date);

	useEffect(() => {
		const previousFocus =
			document.activeElement instanceof HTMLElement ? document.activeElement : null;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		closeButtonRef.current?.focus();

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			} else if (event.key === "ArrowLeft" && prevPost) {
				onSelect(prevPost);
			} else if (event.key === "ArrowRight" && nextPost) {
				onSelect(nextPost);
			}
		};

		window.addEventListener("keydown", onKeyDown);
		return () => {
			window.removeEventListener("keydown", onKeyDown);
			document.body.style.overflow = previousOverflow;
			previousFocus?.focus();
		};
	}, [nextPost, onClose, onSelect, prevPost]);

	return (
		<div
			role="dialog"
			aria-modal="true"
			aria-label={`${post.title} preview`}
			className="fixed inset-0 z-[200] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
			onClick={onClose}
		>
			<div
				className="hard relative flex max-h-[92dvh] w-full max-w-[440px] flex-col overflow-hidden bg-ink text-cream"
				onClick={(event) => event.stopPropagation()}
			>
				<div className="flex items-center justify-between gap-2 border-b border-cream/20 px-4 py-2.5">
					<div className="min-w-0">
						<p className="truncate font-mono text-xs font-semibold uppercase tracking-wider text-blush">
							{getAuthorHandle(post, getPlatform(post))}
						</p>
						{formattedDate ? (
							<p className="font-mono text-[11px] text-cream/75">{formattedDate}</p>
						) : null}
					</div>

					<div className="flex items-center gap-1">
						{prevPost ? (
							<button
								type="button"
								onClick={() => onSelect(prevPost)}
								aria-label="Previous reel"
								className="inline-flex size-11 items-center justify-center border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard"
							>
								<ChevronLeft className="size-5" aria-hidden="true" />
							</button>
						) : null}
						{nextPost ? (
							<button
								type="button"
								onClick={() => onSelect(nextPost)}
								aria-label="Next reel"
								className="inline-flex size-11 items-center justify-center border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard"
							>
								<ChevronRight className="size-5" aria-hidden="true" />
							</button>
						) : null}
						<button
							ref={closeButtonRef}
							type="button"
							onClick={onClose}
							aria-label="Close preview"
							className="inline-flex size-11 items-center justify-center border border-cream/25 text-cream transition-colors hover:bg-tomato hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard"
						>
							<X className="size-5" aria-hidden="true" />
						</button>
					</div>
				</div>

				<div className="relative aspect-[9/16] max-h-[68dvh] w-full bg-black">
					{post.embedUrl ? (
						<iframe
							src={post.embedUrl}
							title={post.title}
							className="h-full w-full border-0 bg-black"
							allow="autoplay; fullscreen"
							allowFullScreen
							loading="lazy"
						/>
					) : post.kind === "video" && post.mediaUrl ? (
						<video
							src={post.mediaUrl}
							poster={post.poster}
							controls
							playsInline
							className="h-full w-full object-contain"
						/>
					) : (
						<MediaThumbnail
							src={post.mediaUrl || post.poster}
							alt={post.title}
							platform={getPlatform(post)}
							className="h-full w-full object-contain"
						/>
					)}
				</div>

				<div className="flex items-center justify-between gap-3 border-t border-cream/20 px-4 py-3">
					<span className="font-mono text-xs text-cream/75">
						{currentIndex !== -1 ? `${currentIndex + 1} / ${posts.length}` : post.title}
					</span>
					{post.href ? (
						<a
							href={post.href}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex min-h-[44px] items-center gap-2 border border-ink bg-mustard px-4 font-mono text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard"
						>
							<TikTokIcon className="size-3.5" />
							{post.ctaLabel || "Watch on TikTok"}
							<ExternalLink className="size-3.5" aria-hidden="true" />
						</a>
					) : null}
				</div>
			</div>
		</div>
	);
}

export default function SocialBookmarksFeed({ posts }: SocialBookmarksFeedProps) {
	const [query, setQuery] = useState("");
	const [selectedPlatform, setSelectedPlatform] = useState<FilterPlatform>("all");
	const [sortBy, setSortBy] = useState<SortOption>("newest");
	const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
	const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
	const [previewPost, setPreviewPost] = useState<SocialPost | null>(null);

	const platformCounts = useMemo(() => {
		const counts = new Map<FeedPlatform, number>();
		for (const post of posts) {
			const platform = getPlatform(post);
			counts.set(platform, (counts.get(platform) ?? 0) + 1);
		}
		return counts;
	}, [posts]);

	const availablePlatforms = useMemo(
		() => PLATFORM_ORDER.filter((platform) => (platformCounts.get(platform) ?? 0) > 0),
		[platformCounts]
	);

	const tiktokPosts = useMemo(
		() => posts.filter((post) => getPlatform(post) === "tiktok"),
		[posts]
	);

	const linkedinPost = useMemo(
		() => posts.find((post) => getPlatform(post) === "linkedin"),
		[posts]
	);

	const filteredPosts = useMemo(() => {
		const trimmed = query.trim().toLowerCase();

		const matching = posts.filter((post) => {
			const platform = getPlatform(post);
			if (selectedPlatform !== "all" && platform !== selectedPlatform) {
				return false;
			}
			if (!trimmed) return true;

			const haystack = [
				post.title,
				post.caption,
				post.href ?? "",
				post.repoUrl ?? "",
				post.owner ?? "",
				post.repoName ?? "",
				PLATFORM_LABELS[platform],
			]
				.join(" ")
				.toLowerCase();

			return haystack.includes(trimmed);
		});

		const sorted = [...matching];
		sorted.sort((a, b) => {
			if (sortBy === "stars") {
				const starDiff = (b.stars ?? -1) - (a.stars ?? -1);
				if (starDiff !== 0) return starDiff;
			}
			const dateA = a.date ? Date.parse(a.date) : 0;
			const dateB = b.date ? Date.parse(b.date) : 0;
			const safeA = Number.isNaN(dateA) ? 0 : dateA;
			const safeB = Number.isNaN(dateB) ? 0 : dateB;
			if (sortBy === "oldest") {
				return safeA - safeB;
			}
			return safeB - safeA;
		});

		return sorted;
	}, [posts, query, selectedPlatform, sortBy]);

	const visiblePosts = useMemo(
		() => filteredPosts.slice(0, visibleLimit),
		[filteredPosts, visibleLimit]
	);

	const handleCopyLink = (post: SocialPost) => {
		if (typeof window === "undefined") return;
		const url = post.href || `${window.location.origin}${post.permalink}`;
		navigator.clipboard
			?.writeText(url)
			.then(() => {
				setCopiedSlug(post.slug);
				window.setTimeout(() => {
					setCopiedSlug((current) => (current === post.slug ? null : current));
				}, 2000);
			})
			.catch(() => {});
	};

	const resetFilters = () => {
		setQuery("");
		setSelectedPlatform("all");
		setSortBy("newest");
		setVisibleLimit(PAGE_SIZE);
	};

	if (posts.length === 0) {
		return (
			<div className="hard bg-card p-8 text-center text-card-foreground">
				<p className="font-mono text-sm font-semibold">No social posts published yet.</p>
			</div>
		);
	}

	const remainingCount = Math.max(0, filteredPosts.length - visiblePosts.length);
	const showReelsShowcase =
		selectedPlatform === "all" && query.trim().length === 0 && tiktokPosts.length > 0;
	const modalPlaylist =
		previewPost && getPlatform(previewPost) === "tiktok" ? tiktokPosts : filteredPosts;

	return (
		<div className="space-y-8">
			<div className="space-y-3 border-b border-border pb-4">
				<div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by platform">
					<button
						type="button"
						aria-pressed={selectedPlatform === "all"}
						onClick={() => {
							setSelectedPlatform("all");
							setVisibleLimit(PAGE_SIZE);
						}}
						className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-[1.5px] px-3.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
							selectedPlatform === "all"
								? "border-ink bg-mustard text-ink"
								: "border-[var(--card-border)] bg-card text-foreground hover:bg-mustard hover:text-ink"
						}`}
					>
						<span>All</span>
						<span className="opacity-75">{posts.length}</span>
					</button>

					{availablePlatforms.map((platform) => {
						const count = platformCounts.get(platform) ?? 0;
						const isActive = selectedPlatform === platform;
						return (
							<button
								key={platform}
								type="button"
								aria-pressed={isActive}
								onClick={() => {
									setSelectedPlatform(platform);
									setVisibleLimit(PAGE_SIZE);
								}}
								className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-[1.5px] px-3.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
									isActive
										? "border-ink bg-mustard text-ink"
										: "border-[var(--card-border)] bg-card text-foreground hover:bg-mustard hover:text-ink"
								}`}
							>
								<PlatformIcon platform={platform} className="size-3.5" />
								<span>{PLATFORM_LABELS[platform]}</span>
								<span className="opacity-75">{count}</span>
							</button>
						);
					})}
				</div>

				<div className="flex flex-col gap-3 sm:flex-row sm:items-center">
					<div className="relative min-w-0 flex-1">
						<Search
							className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
							aria-hidden="true"
						/>
						<input
							type="search"
							value={query}
							onChange={(event) => {
								setQuery(event.target.value);
								setVisibleLimit(PAGE_SIZE);
							}}
							aria-label="Search social feed"
							placeholder="Search posts, repos, TikToks, or links..."
							className="flex h-11 w-full border-[1.5px] border-[var(--card-border)] bg-card pr-11 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						/>
						{query.length > 0 ? (
							<button
								type="button"
								onClick={() => setQuery("")}
								aria-label="Clear search"
								className="absolute top-1/2 right-0 flex size-11 -translate-y-1/2 items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
							>
								<X className="size-4" aria-hidden="true" />
							</button>
						) : null}
					</div>

					<div className="flex items-center justify-between gap-3 sm:justify-end">
						<label htmlFor="social-feed-sort" className="sr-only">
							Sort feed
						</label>
						<select
							id="social-feed-sort"
							value={sortBy}
							onChange={(event) => setSortBy(event.target.value as SortOption)}
							className="h-11 border-[1.5px] border-[var(--card-border)] bg-card px-3 font-mono text-xs font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
						>
							<option value="newest">Newest first</option>
							<option value="oldest">Oldest first</option>
							<option value="stars">Most starred</option>
						</select>

						<p className="shrink-0 font-mono text-xs text-muted-foreground">
							{filteredPosts.length} {filteredPosts.length === 1 ? "post" : "posts"}
						</p>
					</div>
				</div>
			</div>

			<SocialProfileBar
				totalCount={posts.length}
				platformCounts={platformCounts}
				linkedinPost={linkedinPost}
				selectedPlatform={selectedPlatform}
			/>

			<div className="min-w-0 space-y-8">
				{showReelsShowcase ? (
					<section aria-label="Latest TikTok reels" className="space-y-4">
						<div className="flex items-center justify-between border-t-[1.5px] border-foreground pt-3">
							<h2 className="label-mono flex items-center gap-2 text-foreground">
								<TikTokIcon className="size-3.5" />
								/ Latest TikTok Reels
							</h2>
							<button
								type="button"
								onClick={() => {
									setSelectedPlatform("tiktok");
									setVisibleLimit(PAGE_SIZE);
								}}
								className="inline-flex min-h-[44px] items-center gap-1 px-2 font-mono text-xs font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
							>
								All {tiktokPosts.length} reels
								<ArrowUpRight className="size-3.5" aria-hidden="true" />
							</button>
						</div>

						<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
							{tiktokPosts.slice(0, 4).map((post) => (
								<TikTokReelCard key={post.id} post={post} onPreview={setPreviewPost} />
							))}
						</div>
					</section>
				) : null}

				<section aria-label="Social activity stream" className="space-y-5">
					<div className="flex items-center justify-between border-t-[1.5px] border-foreground pt-3">
						<h2 className="label-mono text-foreground">
							/ {selectedPlatform === "all" ? "Activity Stream" : PLATFORM_LABELS[selectedPlatform]}
						</h2>
						<span className="font-mono text-xs text-muted-foreground">
							Showing {visiblePosts.length} of {filteredPosts.length}
						</span>
					</div>

					{filteredPosts.length === 0 ? (
						<div className="hard bg-card p-8 text-center text-card-foreground">
							<p className="font-mono text-sm font-semibold">No matching posts found.</p>
							<p className="mt-1 text-sm text-muted-foreground">
								Try clearing your search query or switching to another platform.
							</p>
							<button
								type="button"
								onClick={resetFilters}
								className="key mt-5 bg-ink text-cream"
							>
								Reset filters
							</button>
						</div>
					) : selectedPlatform === "tiktok" ? (
						<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
							{visiblePosts.map((post) => (
								<TikTokReelCard key={post.id} post={post} onPreview={setPreviewPost} />
							))}
						</div>
					) : (
						<div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
							{visiblePosts.map((post) => (
								<FeedPostCard
									key={post.id}
									post={post}
									copiedSlug={copiedSlug}
									onCopyLink={handleCopyLink}
									onPreviewMedia={setPreviewPost}
								/>
							))}
						</div>
					)}

					{remainingCount > 0 ? (
						<div className="flex justify-center pt-2">
							<button
								type="button"
								onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
								className="key min-h-[44px] bg-card text-foreground"
							>
								Load more posts ({remainingCount} remaining)
							</button>
						</div>
					) : null}
				</section>
			</div>

			{previewPost ? (
				<MediaPreviewModal
					post={previewPost}
					posts={modalPlaylist}
					onClose={() => setPreviewPost(null)}
					onSelect={setPreviewPost}
				/>
			) : null}
		</div>
	);
}
