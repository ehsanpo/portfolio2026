import React from "react";
import Card3D from "@/components/Card3D";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/utils/data";

export type BlogCardTone = "cream" | "mint" | "blush" | "sand" | "paper";

export const BLOG_CARD_TONES: readonly BlogCardTone[] = ["cream", "mint", "blush"];

const TONE_SURFACE_CLASSES: Record<BlogCardTone, string> = {
	cream: "bg-cream hover:bg-muted dark:bg-card dark:hover:bg-muted",
	mint: "bg-mint hover:bg-(--foam-green) dark:bg-card dark:hover:bg-muted",
	blush: "bg-blush hover:bg-pink/100 dark:bg-card dark:hover:bg-muted",
	sand: "bg-(--cuban-sand) hover:bg-cream dark:bg-card dark:hover:bg-muted",
	paper: "bg-paper hover:bg-muted dark:bg-card dark:hover:bg-muted",
};

interface BlogCardProps {
	post: BlogPost;
	featured?: boolean;
	tone?: BlogCardTone;
	className?: string;
}

const formatDate = (dateString: string): string =>
	new Date(dateString).toLocaleDateString("en-US", {
		year: "numeric",
		month: "short",
		day: "numeric",
	});

const sanitize = (text: string): string => text.replace(/\s*[—–]\s*/g, ", ");

export const BlogCard: React.FC<BlogCardProps> = ({
	post,
	featured = false,
	tone = "cream",
	className,
}) => {
	const surfaceClass = TONE_SURFACE_CLASSES[tone];
	const focusRingClass =
		"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1611] dark:focus-visible:outline-mustard";

	return (
		<Card3D
			surface="custom"
			intensity={8}
			className={cn("h-full", featured && "md:col-span-1", className)}
			childClassName={cn(surfaceClass, "text-[#1a1611] dark:text-[#f2efe7]")}
		>
			<article
				className={cn(
					"flex h-full flex-col justify-between transition-colors duration-200 motion-reduce:transition-none",
					surfaceClass,
					"text-[#1a1611] dark:text-[#f2efe7]"
				)}
				style={{ transformStyle: "preserve-3d" }}
			>
				<div style={{ transformStyle: "preserve-3d" }}>
					{post.cover?.src ? (
						<a
							href={`/blog/${post.slug}`}
							className={cn(
								"block overflow-hidden border-b-[1.5px] border-ink bg-ink/10 dark:border-[#f2efe7]/30 dark:bg-background",
								focusRingClass,
								featured
									? "aspect-[16/10] sm:h-64 sm:aspect-auto"
									: "aspect-[16/10] sm:h-52 sm:aspect-auto"
							)}
						>
							<img
								src={post.cover.src}
								alt={sanitize(post.title)}
								width={post.cover.width}
								height={post.cover.height}
								loading="lazy"
								decoding="async"
								className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover/card:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
							/>
						</a>
					) : (
						<a
							href={`/blog/${post.slug}`}
							className={cn(
								"flex items-center justify-center border-b-[1.5px] border-ink bg-ink/10 p-6 text-[#1a1611] dark:border-[#f2efe7]/30 dark:bg-background dark:text-[#f2efe7]/85",
								focusRingClass,
								featured ? "h-64" : "h-52"
							)}
						>
							<span className="font-pixel text-2xl tracking-wider">DISPATCH</span>
						</a>
					)}

					<div className="p-6" style={{ transformStyle: "preserve-3d" }}>
						<div className="mb-3 flex flex-wrap items-center justify-between gap-2">
							<time
								dateTime={post.date}
								className="label-mono text-[#362e22] dark:text-[#d8d0c4]"
							>
								{formatDate(post.date)}
							</time>

							{post.category && post.category.length > 0 && (
								<div className="flex flex-wrap gap-1.5">
									{post.category.slice(0, 2).map((cat) => (
										<span
											key={cat}
											className="label-mono border border-[#1a1611]/25 bg-ink/10 px-2.5 py-0.5 text-[10px] text-[#1a1611] dark:border-[#f2efe7]/25 dark:bg-paper/12 dark:text-[#f2efe7]"
										>
											{cat}
										</span>
									))}
								</div>
							)}
						</div>

						<h3
							className={cn(
								"font-bold tracking-[-0.03em] text-[#1a1611] transition-colors dark:text-[#f2efe7]",
								featured ? "text-xl leading-tight md:text-2xl" : "text-xl leading-snug"
							)}
							style={{ transform: "translateZ(calc(var(--hover, 0) * 28px))" }}
						>
							<a
								href={`/blog/${post.slug}`}
								className={cn(
									"hover:underline hover:decoration-2 hover:underline-offset-4 dark:group-hover/card:text-mustard",
									focusRingClass
								)}
							>
								{sanitize(post.title)}
							</a>
						</h3>

						{post.description && (
							<p
								className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#362e22] dark:text-[#d8d0c4]"
								style={{ transform: "translateZ(calc(var(--hover, 0) * 18px))" }}
							>
								{sanitize(post.description)}
							</p>
						)}
					</div>
				</div>

				<div
					className="flex items-center justify-between px-6 pt-2 pb-6"
					style={{ transform: "translateZ(calc(var(--hover, 0) * 20px))" }}
				>
					<a
						href={`/blog/${post.slug}`}
						className={cn(
							"inline-flex min-h-[44px] items-center justify-center border-[1.5px] border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#f2efe7] shadow-[3px_3px_0_var(--card-shadow)] transition-all duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-mustard hover:text-ink active:translate-x-[2px] active:translate-y-[2px] active:shadow-none motion-reduce:transition-none dark:border-[#f2efe7]/60 dark:bg-mustard dark:text-ink dark:shadow-[3px_3px_0_#f2efe7] dark:hover:bg-[#f2efe7] dark:hover:text-ink",
							focusRingClass
						)}
					>
						Read article
					</a>
				</div>
			</article>
		</Card3D>
	);
};

