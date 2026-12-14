import Card3D from "@/components/Card3D";

export interface WorkCardImage {
	src: string;
	alt: string;
	width?: number;
	height?: number;
}

export interface WorkCardProps {
	title: string;
	position?: string;
	year?: string;
	description?: string;
	tags?: string[];
	image?: WorkCardImage;
	href: string;
	className?: string;
	variant?: "ink";
	ctaLabel?: string;
}

export function WorkCard({
	title,
	position,
	year,
	description,
	tags = [],
	image,
	href,
	className = "",
	ctaLabel = "View case study",
}: WorkCardProps) {
	const displayTags = tags.slice(0, 4);

	return (
		<Card3D surface="adaptive" intensity={8} className={`h-full ${className}`}>
			<article
				className="flex h-full flex-col bg-card text-ink dark:text-card-foreground"
				style={{ transformStyle: "preserve-3d" }}
			>
				<a
					href={href}
					className="focus-visible:outline-brand dark:focus-visible:outline-mustard flex h-full w-full flex-col no-underline transform-3d focus-visible:outline-2 focus-visible:outline-offset-4"
				>
					<div className="flex items-center justify-between gap-2.5 border-b-[1.5px] border-ink bg-muted px-3 py-2 text-ink dark:border-paper/30 dark:text-card-foreground">
						<span
							className="size-2.5 shrink-0 border-[1.5px] border-ink bg-tomato dark:border-paper/70"
							aria-hidden="true"
						/>
						{year ? <span className="font-pixel text-xs leading-none">{year}</span> : null}
					</div>

					<div
						className="relative aspect-[16/10] w-full overflow-hidden border-b-[1.5px] border-ink bg-cream transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none dark:border-paper/30 dark:bg-muted"
						style={{ transform: "translateZ(calc(var(--hover, 0) * 22px))" }}
					>
						{image ? (
							<img
								src={image.src}
								alt={image.alt || title}
								width={image.width ?? 800}
								height={image.height ?? 600}
								loading="lazy"
								decoding="async"
								className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
							/>
						) : (
							<div className="flex h-full w-full items-center justify-center bg-cream dark:bg-muted">
								<span className="font-pixel text-2xl tracking-wider uppercase text-ink/55 dark:text-card-foreground/60">
									{title.slice(0, 3)}
								</span>
							</div>
						)}
					</div>

					<div
						className="flex flex-1 flex-col justify-between gap-5 p-6"
						style={{ transformStyle: "preserve-3d" }}
					>
						<div style={{ transformStyle: "preserve-3d" }}>
							{position ? (
								<span
									className="label-mono inline-block border-[1.5px] border-ink bg-mustard px-2 py-0.5 text-[10px]! text-ink dark:border-mustard dark:bg-mustard/15 dark:text-mustard"
									style={{ transform: "translateZ(calc(var(--hover, 0) * 28px))" }}
								>
									{position}
								</span>
							) : null}

							<h3
								className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover/card:text-brand dark:text-card-foreground dark:group-hover/card:text-mustard"
								style={{ transform: "translateZ(calc(var(--hover, 0) * 34px))" }}
							>
								{title}
							</h3>

							{description ? (
								<p
									className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"
									style={{ transform: "translateZ(calc(var(--hover, 0) * 24px))" }}
								>
									{description}
								</p>
							) : null}
						</div>

						<div
							className="flex flex-col gap-4 border-t-[1.5px] border-ink/20 pt-4 dark:border-paper/25"
							style={{ transform: "translateZ(calc(var(--hover, 0) * 20px))" }}
						>
							{displayTags.length > 0 ? (
								<div className="flex flex-wrap gap-1.5">
									{displayTags.map((tag) => (
										<span
											key={tag}
											className="border border-ink/45 bg-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink dark:border-paper/35 dark:text-card-foreground"
										>
											{tag}
										</span>
									))}
								</div>
							) : null}

							<div className="flex items-center">
								<span className="inline-flex min-h-[44px] items-center justify-center border-[1.5px] border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-paper shadow-[3px_3px_0_var(--card-shadow)] transition-all duration-150 group-hover/card:-translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:bg-mustard group-hover/card:text-ink motion-reduce:transition-none motion-reduce:group-hover/card:translate-0 dark:border-paper/60 dark:bg-mustard dark:text-ink dark:shadow-[3px_3px_0_var(--paper)] dark:group-hover/card:bg-paper dark:group-hover/card:text-ink">
									{ctaLabel}
								</span>
							</div>
						</div>
					</div>
				</a>
			</article>
		</Card3D>
	);
}

export default WorkCard;
