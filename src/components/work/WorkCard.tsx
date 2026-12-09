import React, { useEffect, useRef } from "react";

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
}

const MAX_TILT_DEG = 6;
const LIFT_Z_PX = 8;
const PERSPECTIVE_PX = 1000;

function canUseTilt(pointerType: string): boolean {
	if (typeof window === "undefined") return false;
	if (pointerType !== "mouse") return false;
	if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
	if (window.matchMedia("(pointer: coarse)").matches) return false;
	return true;
}

export function WorkCard({ variant, ...props }: WorkCardProps) {
	return variant === "ink" ? <InkWorkCard {...props} /> : <TiltWorkCard {...props} />;
}

function InkWorkCard({
	title,
	position,
	year,
	description,
	tags = [],
	image,
	href,
	className = "",
}: WorkCardProps) {
	return (
		<article
			className={`group text-paper dark:border-paper/60 flex h-full flex-col border-[1.5px] border-[#14120e] bg-[#14120e] shadow-[4px_4px_0_#231e16] dark:shadow-[4px_4px_0_#b0a795] ${className}`}
		>
			<a
				href={href}
				className="focus-visible:outline-foreground flex h-full flex-col no-underline focus-visible:outline-2 focus-visible:outline-offset-4"
			>
				<div className="border-paper/40 flex items-center gap-2.5 border-b-[1.5px] px-3 py-2">
					<span className="border-paper bg-tomato size-2.5 shrink-0 border" aria-hidden="true" />
					<span className="flex-1" aria-hidden="true" />
					{year ? <span className="font-pixel text-xs leading-none">{year}</span> : null}
				</div>
				<div className="border-paper/40 relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b-[1.5px] bg-[#201c15]">
					{image ? (
						<img
							src={image.src}
							alt=""
							width={image.width ?? 800}
							height={image.height ?? 600}
							loading="lazy"
							decoding="async"
							className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 motion-reduce:transition-none"
						/>
					) : (
						<span className="font-pixel text-paper/75 text-xl uppercase" aria-hidden="true">
							{title.slice(0, 3)}
						</span>
					)}
				</div>
				<div className="flex flex-1 flex-col justify-between gap-4 p-5">
					<div>
						{position ? (
							<span className="label-mono border-mustard text-mustard inline-block border px-2 py-0.5">
								{position}
							</span>
						) : null}
						<h3 className="text-paper group-hover:text-mustard group-focus-within:text-mustard mt-2.5 text-2xl font-bold tracking-[-0.03em]">
							{title}
						</h3>
						{description ? (
							<p className="text-paper/80 mt-2 line-clamp-3 text-sm leading-relaxed">
								{description}
							</p>
						) : null}
					</div>
					<div className="border-paper/40 flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] pt-3">
						<ul className="flex flex-wrap gap-1.5" role="list">
							{tags.slice(0, 4).map((tag) => (
								<li
									key={tag}
									className="border-paper/50 text-paper border px-2 py-0.5 font-mono text-[11px]"
								>
									{tag}
								</li>
							))}
						</ul>
						<span className="font-mono text-xs font-bold uppercase group-focus-within:underline group-hover:underline">
							Inspect <span aria-hidden="true">→</span>
						</span>
					</div>
				</div>
			</a>
		</article>
	);
}

const TiltWorkCard: React.FC<WorkCardProps> = ({
	title,
	position,
	year,
	description,
	tags = [],
	image,
	href,
	className = "",
}) => {
	const cardRef = useRef<HTMLElement>(null);
	const glareRef = useRef<HTMLDivElement>(null);
	const rafRef = useRef<number | null>(null);
	const displayTags = tags.slice(0, 4);

	useEffect(() => {
		return () => {
			if (rafRef.current !== null) {
				window.cancelAnimationFrame(rafRef.current);
				rafRef.current = null;
			}
		};
	}, []);

	const handlePointerEnter = (event: React.PointerEvent<HTMLElement>) => {
		if (!canUseTilt(event.pointerType)) return;
		const card = cardRef.current;
		if (!card) return;
		card.style.willChange = "transform";
		card.style.transition =
			"transform 140ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease";
	};

	const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
		if (!canUseTilt(event.pointerType)) return;
		const card = cardRef.current;
		if (!card) return;

		const clientX = event.clientX;
		const clientY = event.clientY;

		if (rafRef.current !== null) {
			window.cancelAnimationFrame(rafRef.current);
		}

		rafRef.current = window.requestAnimationFrame(() => {
			rafRef.current = null;
			const rect = card.getBoundingClientRect();
			if (rect.width === 0 || rect.height === 0) return;

			const relX = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1);
			const relY = Math.min(Math.max((clientY - rect.top) / rect.height, 0), 1);

			const rotateY = (relX - 0.5) * (MAX_TILT_DEG * 2);
			const rotateX = (0.5 - relY) * (MAX_TILT_DEG * 2);

			card.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(${LIFT_Z_PX}px)`;

			const glare = glareRef.current;
			if (glare) {
				const pctX = (relX * 100).toFixed(1);
				const pctY = (relY * 100).toFixed(1);
				glare.style.background = `radial-gradient(circle at ${pctX}% ${pctY}%, rgba(255, 244, 214, 0.14) 0%, rgba(255, 244, 214, 0.04) 36%, transparent 70%)`;
				glare.style.opacity = "1";
			}
		});
	};

	const handlePointerLeave = () => {
		if (rafRef.current !== null) {
			window.cancelAnimationFrame(rafRef.current);
			rafRef.current = null;
		}

		const card = cardRef.current;
		if (card) {
			card.style.transition =
				"transform 520ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease";
			card.style.transform = `perspective(${PERSPECTIVE_PX}px) rotateX(0deg) rotateY(0deg) translateZ(0px)`;
			card.style.willChange = "auto";
		}

		const glare = glareRef.current;
		if (glare) {
			glare.style.opacity = "0";
		}
	};

	return (
		<article
			ref={cardRef}
			onPointerEnter={handlePointerEnter}
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			onPointerCancel={handlePointerLeave}
			className={`group relative flex h-full flex-col border-0 bg-[#17140f] text-white transition-colors duration-200 hover:bg-[#221d16] motion-reduce:transform-none motion-reduce:transition-none dark:bg-[#1e1a13] dark:hover:bg-[#282219] ${className}`}
			style={{ transformStyle: "preserve-3d" }}
		>
			<div
				ref={glareRef}
				aria-hidden="true"
				className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 ease-out motion-reduce:hidden"
			/>
			<a
				href={href}
				className="focus-visible:outline-mustard relative z-0 flex h-full w-full flex-col no-underline focus-visible:outline-2 focus-visible:outline-offset-2"
			>
				<div className="relative aspect-[16/11] w-full overflow-hidden bg-[#110e0a] p-0 sm:aspect-[4/3]">
					{image ? (
						<img
							src={image.src}
							alt={image.alt || title}
							width={image.width ?? 800}
							height={image.height ?? 600}
							loading="lazy"
							decoding="async"
							className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
						/>
					) : (
						<div className="flex h-full w-full items-center justify-center bg-[#221d16]">
							<span className="font-pixel text-2xl tracking-wider text-white/35 uppercase">
								{title.slice(0, 3)}
							</span>
						</div>
					)}
				</div>

				<div className="flex flex-1 flex-col justify-between p-6">
					<div>
						<div className="flex flex-wrap items-center justify-between gap-2">
							{position ? (
								<span className="label-mono text-mustard text-[11px]! uppercase">{position}</span>
							) : null}
							{year ? (
								<span className="font-mono text-xs text-white/60 tabular-nums">{year}</span>
							) : null}
						</div>

						<h3 className="group-hover:text-mustard mt-2 text-2xl font-bold tracking-[-0.03em] text-white transition-colors duration-200">
							{title}
						</h3>

						{description ? (
							<p className="mt-2 line-clamp-3 text-sm leading-relaxed text-white/75">
								{description}
							</p>
						) : null}
					</div>

					<div className="mt-5 flex flex-col gap-5">
						{displayTags.length > 0 ? (
							<div className="flex flex-wrap gap-1.5">
								{displayTags.map((tag) => (
									<span
										key={tag}
										className="bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white/85"
									>
										{tag}
									</span>
								))}
							</div>
						) : null}

						<span className="text-mustard inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider uppercase group-hover:underline">
							<span>Inspect</span>
							<span
								aria-hidden="true"
								className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
							>
								-&gt;
							</span>
						</span>
					</div>
				</div>
			</a>
		</article>
	);
};

export default WorkCard;
