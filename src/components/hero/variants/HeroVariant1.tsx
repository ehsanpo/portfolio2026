import { PixelDotCanvas } from "../PixelDotCanvas";
import type { HeroVariantProps } from "../HeroShowcaseSwitcher";

export function HeroVariant1({
	name,
	location,
	role,
	description,
	yearsOfExperience,
	projectsCount,
	awardsCount,
}: HeroVariantProps) {
	return (
		<div className="block-tomato relative overflow-hidden pt-24 pb-24 md:pt-28 md:pb-20">
			{/* Subtle drifting Bayer pixel clouds behind the entire poster */}
			<div className="pointer-events-none absolute inset-0 opacity-35">
				<PixelDotCanvas
					color="#231e16"
					secondaryColor="#fff4d6"
					cellSize={12}
					shape="square"
					speed={0.55}
					coverage={0.34}
					density={0.55}
					interactiveMode="glow"
					pointerRadius={160}
				/>
			</div>

			<div className="container relative z-10 mx-auto px-4">
				<h1 className="sr-only">{name}</h1>

				{/* Top editorial index strip */}
				<div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-ink pb-3">
					<p className="label-mono text-ink">/ {location}</p>
					<div className="flex items-center gap-3">
						<p className="label-mono hidden text-ink/80 sm:block">
							HOVER OR CLICK MATRIX
						</p>
						<span className="size-2 bg-ink" aria-hidden="true" />
					</div>
				</div>

				{/* Giant Klair-inspired Interactive Dot-Matrix "EHSAN" Wordmark */}
				<div className="relative my-4 h-[170px] w-full cursor-crosshair select-none sm:h-[230px] md:h-[290px] lg:h-[340px]">
					<PixelDotCanvas
						color="#231e16"
						secondaryColor="#fff4d6"
						wordmarkText="EHSAN"
						wordmarkColor="#231e16"
						wordmarkAccentColor="#fff4d6"
						wordmarkScale={0.92}
						wordmarkYOffset={0.52}
						cellSize={7}
						shape="circle"
						speed={0.4}
						coverage={0.22}
						density={0.18}
						interactiveMode="text-mask"
						pointerRadius={140}
					/>
				</div>

				{/* Editorial bottom split */}
				<div className="grid grid-cols-1 items-end gap-8 border-t-[1.5px] border-ink pt-6 lg:grid-cols-12">
					<div className="lg:col-span-6">
						<p className="text-balance text-3xl leading-[1.03] font-bold tracking-[-0.04em] text-ink sm:text-4xl md:text-[3.1rem]">
							{role} building web, desktop &amp; audio tools.
						</p>
						<p className="mt-4 max-w-xl text-base leading-snug text-ink/90 sm:text-lg">
							{description}
						</p>
					</div>

					<div className="flex flex-col gap-6 lg:col-span-6 lg:items-end">
						<div className="flex flex-wrap gap-3">
							<a href="#selected-work" className="key bg-ink text-cream">
								See the bench
							</a>
							<a href="/contact" className="key bg-cream text-ink">
								Call the studio
							</a>
						</div>

						<dl className="grid w-full grid-cols-3 gap-4 border-t-[1.5px] border-ink pt-4 lg:max-w-lg">
							<div>
								<dd className="font-pixel text-3xl leading-none text-ink sm:text-4xl">
									{yearsOfExperience}
								</dd>
								<dt className="label-mono mt-1 text-ink/80">Years shipping</dt>
							</div>
							<div>
								<dd className="font-pixel text-3xl leading-none text-ink sm:text-4xl">
									{projectsCount}
								</dd>
								<dt className="label-mono mt-1 text-ink/80">Projects</dt>
							</div>
							<div>
								<dd className="font-pixel text-3xl leading-none text-ink sm:text-4xl">
									{awardsCount}
								</dd>
								<dt className="label-mono mt-1 text-ink/80">Awards</dt>
							</div>
						</dl>
					</div>
				</div>
			</div>
		</div>
	);
}
