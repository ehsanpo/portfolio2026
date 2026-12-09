import React from "react";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/utils/data";

export type BlogCardTone = "cream" | "mint" | "blush" | "sand" | "paper";

const TONE_SURFACE_CLASSES: Record<BlogCardTone, string> = {
	cream: "bg-[#efe6d5] hover:bg-[#e6dac3]",
	mint: "bg-[#93d3b0] hover:bg-[#85caa4]",
	blush: "bg-[#f2c6c2] hover:bg-[#eab8b3]",
	sand: "bg-[#e3d7c1] hover:bg-[#d9cab0]",
	paper: "bg-[#f2efe7] hover:bg-[#e8e4d9]",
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

export const BlogCard: React.FC<BlogCardProps> = ({ post, featured = false, tone, className }) => {
	const isToned = tone !== undefined;
	const focusRingClass = isToned
		? "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#231e16]"
		: "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard";

	return (
		<article
			className={cn(
				"group flex h-full flex-col justify-between transition-colors duration-200",
				isToned
					? cn(TONE_SURFACE_CLASSES[tone], "text-[#231e16]")
					: "bg-[#17140f] text-white hover:bg-[#211c15] dark:bg-[#1e1a13] dark:hover:bg-[#282219]",
				featured && "md:col-span-1",
				className
			)}
		>
			<div>
				{post.cover?.src ? (
					<a
						href={`/blog/${post.slug}`}
						className={cn(
							"block overflow-hidden",
							isToned ? "bg-[#231e16]/10" : "bg-[#110e0a]",
							focusRingClass,
							featured ? "aspect-[16/10] sm:h-64 sm:aspect-auto" : "aspect-[16/10] sm:h-52 sm:aspect-auto"
						)}
					>
						<img
							src={post.cover.src}
							alt={sanitize(post.title)}
							width={post.cover.width}
							height={post.cover.height}
							loading="lazy"
							decoding="async"
							className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
						/>
					</a>
				) : (
					<a
						href={`/blog/${post.slug}`}
						className={cn(
							"flex items-center justify-center p-6",
							isToned ? "bg-[#231e16]/10 text-[#231e16]" : "bg-[#221d16] text-white/80",
							focusRingClass,
							featured ? "h-64" : "h-52"
						)}
					>
						<span className="font-pixel text-2xl tracking-wider">DISPATCH</span>
					</a>
				)}

				<div className="p-6">
					<div className="mb-3 flex flex-wrap items-center justify-between gap-2">
						<time
							dateTime={post.date}
							className={cn("label-mono", isToned ? "text-[#3b3326]" : "text-white/70")}
						>
							{formatDate(post.date)}
						</time>

						{post.category && post.category.length > 0 && (
							<div className="flex flex-wrap gap-1.5">
								{post.category.slice(0, 2).map((cat) => (
									<span
										key={cat}
										className={cn(
											"label-mono px-2.5 py-0.5 text-[10px]",
											isToned ? "bg-[#231e16]/12 text-[#231e16]" : "bg-white/10 text-white/90"
										)}
									>
										{cat}
									</span>
								))}
							</div>
						)}
					</div>

					<h3
						className={cn(
							"font-bold tracking-[-0.03em] transition-colors",
							isToned
								? "text-[#231e16] group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4"
								: "text-white group-hover:text-mustard",
							featured ? "text-xl md:text-2xl leading-tight" : "text-xl leading-snug"
						)}
					>
						<a href={`/blog/${post.slug}`} className={focusRingClass}>
							{sanitize(post.title)}
						</a>
					</h3>

					{post.description && (
						<p
							className={cn(
								"mt-3 line-clamp-3 text-sm leading-relaxed",
								isToned ? "text-[#3b3326]" : "text-white/80"
							)}
						>
							{sanitize(post.description)}
						</p>
					)}
				</div>
			</div>

			<div className="flex items-center justify-between px-6 pb-6 pt-2">
				<a
					href={`/blog/${post.slug}`}
					className={cn(
						"inline-flex min-h-[44px] items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest transition-colors",
						isToned
							? "text-[#231e16] hover:underline hover:decoration-2 hover:underline-offset-4"
							: "text-mustard hover:text-white",
						focusRingClass
					)}
				>
					<span>Read article</span>
					<span
						className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
						aria-hidden="true"
					>
						&rarr;
					</span>
				</a>
			</div>
		</article>
	);
};

