import React from "react";
import Card3D from "./Card3D";

interface ProjectCard3DProps {
	image?: {
		src: string;
		alt: string;
		width: number;
		height: number;
	};
	icon?: string;
	title: string;
	description?: string;
	date?: string;
	categories?: string[] | string;
	tags?: string[];
	className?: string;
	glowColor?: string;
	layout?: number;
	href?: string;
	variant?: "default" | "ink";
	ctaLabel?: string;
}

export const ProjectCard3D: React.FC<ProjectCard3DProps> = ({
	image,
	icon,
	title,
	description,
	date,
	categories,
	tags = [],
	className = "",
	glowColor = "rgba(244, 184, 41, 0.24)",
	href,
	ctaLabel = "View project",
}) => {
	const categoryList = Array.isArray(categories) ? categories : categories ? [categories] : [];
	const displayTags = tags.slice(0, 3);

	const isLogoOrCompany =
		image?.src &&
		(image.src.includes("/companies/") ||
			image.src.toLowerCase().includes("logo") ||
			image.src.endsWith(".svg"));

	const CardContent = (
		<div
			className="relative flex h-full w-full flex-col bg-card text-ink dark:text-card-foreground"
			style={{ transformStyle: "preserve-3d", WebkitFontSmoothing: "antialiased" }}
		>
			<div className="flex items-center justify-between gap-2.5 border-b-[1.5px] border-ink bg-muted px-3 py-2 text-ink dark:border-paper/30 dark:text-card-foreground">
				<span
					className="size-2.5 shrink-0 border-[1.5px] border-ink bg-tomato dark:border-paper/70"
					aria-hidden="true"
				/>
				{date && (
					<span className="font-pixel text-xs leading-none text-ink dark:text-card-foreground">
						{date}
					</span>
				)}
			</div>

			<div
				className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b-[1.5px] border-ink bg-cream transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none dark:border-paper/30 dark:bg-muted ${isLogoOrCompany ? "p-6" : "p-0"}`}
				style={{
					transform: "translateZ(calc(var(--hover, 0) * 24px))",
				}}
			>
				{image ? (
					<img
						src={image.src}
						alt={image.alt || title}
						width={image.width}
						height={image.height}
						loading="lazy"
						decoding="async"
						className={
							isLogoOrCompany
								? "max-h-full max-w-full object-contain p-2 transition-transform duration-300 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
								: "h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-105 motion-reduce:transition-none motion-reduce:group-hover/card:scale-100"
						}
					/>
				) : icon ? (
					<div
						className="text-6xl transition-transform duration-300 motion-reduce:transform-none"
						style={{ transform: "translateZ(20px)" }}
					>
						{icon}
					</div>
				) : (
					<div className="font-pixel text-xl uppercase text-ink/55 dark:text-card-foreground/70">
						{title.slice(0, 3)}
					</div>
				)}
			</div>

			<div
				className="flex flex-1 flex-col justify-between gap-4 bg-card p-5 text-ink dark:text-card-foreground"
				style={{ transformStyle: "preserve-3d" }}
			>
				<div style={{ transformStyle: "preserve-3d" }}>
					{categoryList.length > 0 && (
						<div
							className="flex flex-wrap gap-1.5 transition-transform duration-300 motion-reduce:transform-none motion-reduce:transition-none"
							style={{ transform: "translateZ(calc(var(--hover, 0) * 30px))" }}
						>
							{categoryList.slice(0, 2).map((cat, idx) => (
								<span
									key={idx}
									className="label-mono inline-block border-[1.5px] border-ink bg-mustard px-2 py-0.5 text-[10px]! text-ink dark:border-mustard dark:bg-mustard/15 dark:text-mustard"
								>
									{cat}
								</span>
							))}
						</div>
					)}

					<h3
						className="mt-2.5 text-2xl font-bold tracking-[-0.03em] text-ink transition-colors duration-200 group-hover/card:text-brand dark:text-card-foreground dark:group-hover/card:text-mustard"
						style={{
							transform: "translateZ(calc(var(--hover, 0) * 38px))",
							backfaceVisibility: "hidden",
						}}
					>
						{title}
					</h3>

					{description && (
						<p
							className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground transition-transform duration-300 motion-reduce:transform-none"
							style={{
								transform: "translateZ(calc(var(--hover, 0) * 26px))",
							}}
						>
							{description}
						</p>
					)}
				</div>

				<div
					className="mt-4 flex flex-col gap-4 border-t-[1.5px] border-ink/20 pt-4 transition-transform duration-300 motion-reduce:transform-none dark:border-paper/25"
					style={{ transform: "translateZ(calc(var(--hover, 0) * 22px))" }}
				>
					{displayTags.length > 0 && (
						<div className="flex flex-wrap gap-1.5">
							{displayTags.map((tag, idx) => (
								<span
									key={idx}
									className="border border-ink/45 bg-muted px-2 py-0.5 font-mono text-[11px] font-medium text-ink dark:border-paper/35 dark:text-card-foreground"
								>
									{tag}
								</span>
							))}
						</div>
					)}
					<div className="flex items-center">
						<span className="inline-flex min-h-[44px] items-center justify-center border-[1.5px] border-ink bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.1em] text-paper shadow-[3px_3px_0_var(--card-shadow)] transition-all duration-150 group-hover/card:-translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:bg-mustard group-hover/card:text-ink motion-reduce:transition-none motion-reduce:group-hover/card:translate-0 dark:border-paper/60 dark:bg-mustard dark:text-ink dark:shadow-[3px_3px_0_var(--paper)] dark:group-hover/card:bg-paper dark:group-hover/card:text-ink">
							{ctaLabel}
						</span>
					</div>
				</div>
			</div>
		</div>
	);

	return (
		<Card3D
			className={className}
			surface="adaptive"
			glowColor={glowColor}
			intensity={9}
		>
			{href ? (
				<a
					href={href}
					className="focus-visible:outline-brand dark:focus-visible:outline-mustard block h-full w-full no-underline transform-3d focus-visible:outline-2 focus-visible:outline-offset-4"
				>
					{CardContent}
				</a>
			) : (
				CardContent
			)}
		</Card3D>
	);
};

export default ProjectCard3D;
