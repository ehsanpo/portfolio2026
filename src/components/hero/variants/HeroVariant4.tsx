import { useCallback, useState } from "react";
import { PixelDotCanvas } from "../PixelDotCanvas";
import type { HeroVariantProps } from "../HeroShowcaseSwitcher";

export function HeroVariant4({
	name,
	location,
	role,
	description,
	yearsOfExperience,
	projectsCount,
	awardsCount,
}: HeroVariantProps) {
	const [coords, setCoords] = useState<{ x: number; y: number; active: boolean }>({
		x: 0,
		y: 0,
		active: false,
	});

	const handleCoords = useCallback(
		(next: { x: number; y: number; active: boolean }) => {
			setCoords((prev) =>
				prev.x === next.x && prev.y === next.y && prev.active === next.active
					? prev
					: next,
			);
		},
		[],
	);

	return (
		<div className="on-paper relative overflow-hidden bg-[#f2efe7] pt-24 pb-24 text-ink md:pt-28 md:pb-20">
			{/* Top tomato architectural header rule */}
			<div
				className="pointer-events-none absolute inset-x-0 top-0 h-2 bg-tomato"
				aria-hidden="true"
			/>

			{/* Dual-layer architectural dot-grid repulsion wave + Bayer pixel clouds */}
			<div className="absolute inset-0">
				<PixelDotCanvas
					color="#ef5b3b"
					secondaryColor="#231e16"
					gridColor="#231e16"
					showGrid={true}
					cellSize={10}
					shape="cross"
					speed={0.5}
					coverage={0.36}
					density={0.34}
					interactiveMode="repel"
					pointerRadius={165}
					onPointerCoords={handleCoords}
				/>
			</div>

			<div className="container relative z-10 mx-auto px-4">
				<h1 className="sr-only">{name}</h1>

				{/* Architectural registration & live coordinate bar */}
				<div className="flex flex-wrap items-center justify-between gap-2 border-y-[1.5px] border-ink bg-[#f2efe7]/85 px-3 py-2 backdrop-blur-[1px]">
					<div className="flex items-center gap-2.5">
						<span className="size-2.5 bg-tomato" aria-hidden="true" />
						<span className="label-mono text-ink">
							SHEET 01 // {location}
						</span>
					</div>
					<div className="flex items-center gap-4">
						<span className="label-mono text-ink/75">
							{coords.active
								? `X:${String(coords.x).padStart(4, "0")}  Y:${String(coords.y).padStart(4, "0")}`
								: "MOVE POINTER TO REPEL GRID"}
						</span>
						<span className="label-mono hidden bg-tomato px-2 py-0.5 text-ink sm:inline-block">
							REPULSION FIELD
						</span>
					</div>
				</div>

				{/* Oversized Blueprint Display Wordmark with crosshair registration marks */}
				<div className="relative my-6 border-x-[1.5px] border-ink px-4 py-6 sm:px-8 sm:py-10">
					{/* Corner registration ticks */}
					<span
						className="pointer-events-none absolute top-2 left-2 font-mono text-xs text-tomato"
						aria-hidden="true"
					>
						+00.00
					</span>
					<span
						className="pointer-events-none absolute top-2 right-2 font-mono text-xs text-ink/60"
						aria-hidden="true"
					>
						FIG. 04
					</span>
					<span
						className="pointer-events-none absolute bottom-2 left-2 font-mono text-xs text-ink/60"
						aria-hidden="true"
					>
						SCALE 1:1
					</span>
					<span
						className="pointer-events-none absolute right-2 bottom-2 font-mono text-xs text-tomato"
						aria-hidden="true"
					>
						GRID-24
					</span>

					<p
						className="pointer-events-none text-center font-pixel text-[clamp(3.75rem,14vw,11rem)] leading-[0.88] tracking-[-0.04em] text-ink select-none"
						aria-hidden="true"
					>
						EHSAN
					</p>
				</div>

				{/* 12-col editorial poster footer */}
				<div className="grid grid-cols-1 items-end gap-8 border-t-[1.5px] border-ink pt-6 lg:grid-cols-12">
					<div className="bg-[#f2efe7]/85 p-1 lg:col-span-6">
						<p className="text-balance text-3xl leading-[1.03] font-bold tracking-[-0.04em] text-ink sm:text-4xl md:text-[3rem]">
							{role} building web, desktop &amp; audio tools.
						</p>
						<p className="mt-4 max-w-xl text-base leading-snug text-ink/85 sm:text-lg">
							{description}
						</p>
					</div>

					<div className="flex flex-col gap-6 lg:col-span-6 lg:items-end">
						<div className="flex flex-wrap gap-3">
							<a href="#selected-work" className="key bg-tomato text-ink">
								See the bench
							</a>
							<a href="/contact" className="key bg-ink text-cream">
								Call the studio
							</a>
						</div>

						<dl className="grid w-full grid-cols-3 border-[1.5px] border-ink bg-cream lg:max-w-lg">
							<div className="border-r-[1.5px] border-ink p-3 sm:p-4">
								<dd className="font-pixel text-2xl leading-none text-ink sm:text-3xl">
									{yearsOfExperience}
								</dd>
								<dt className="label-mono mt-1 text-[10px] text-ink/75">
									Years
								</dt>
							</div>
							<div className="border-r-[1.5px] border-ink p-3 sm:p-4">
								<dd className="font-pixel text-2xl leading-none text-ink sm:text-3xl">
									{projectsCount}
								</dd>
								<dt className="label-mono mt-1 text-[10px] text-ink/75">
									Projects
								</dt>
							</div>
							<div className="p-3 sm:p-4">
								<dd className="font-pixel text-2xl leading-none text-tomato sm:text-3xl">
									{awardsCount}
								</dd>
								<dt className="label-mono mt-1 text-[10px] text-ink/75">
									Awards
								</dt>
							</div>
						</dl>
					</div>
				</div>
			</div>
		</div>
	);
}
