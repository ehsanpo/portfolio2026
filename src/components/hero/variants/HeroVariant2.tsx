import { PixelDotCanvas } from "../PixelDotCanvas";
import type { HeroVariantProps } from "../HeroShowcaseSwitcher";

export function HeroVariant2({
	name,
	location,
	role,
	description,
	yearsOfExperience,
	projectsCount,
}: HeroVariantProps) {
	return (
		<div className="block-tomato relative overflow-hidden pt-24 pb-24 md:pt-28 md:pb-20">
			{/* Full-bleed reactive Bayer 4x4 pixel clouds across the tomato poster */}
			<div className="absolute inset-0 opacity-40">
				<PixelDotCanvas
					color="#231e16"
					secondaryColor="#fff4d6"
					cellSize={10}
					shape="square"
					speed={0.75}
					coverage={0.44}
					density={0.62}
					interactiveMode="glow"
					pointerRadius={170}
				/>
			</div>

			<div className="container relative z-10 mx-auto px-4">
				<h1 className="sr-only">{name}</h1>

				<div className="grid grid-cols-1 items-center gap-8 pt-4 pb-6 lg:grid-cols-12 lg:gap-10">
					{/* Left 5-col editorial copy */}
					<div className="relative z-10 lg:col-span-5">
						<p className="label-mono mb-3 text-ink">/ {location}</p>
						<p className="text-balance text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-ink md:text-[3.25rem]">
							{role} building web, desktop &amp; audio tools.
						</p>
						<p className="mt-5 max-w-md text-lg leading-snug text-ink/90">
							{description}
						</p>
						<div className="mt-7 flex flex-wrap gap-3">
							<a href="#selected-work" className="key bg-ink text-cream">
								See the bench
							</a>
							<a href="/contact" className="key bg-cream text-ink">
								Call the studio
							</a>
						</div>
						<dl className="mt-8 grid grid-cols-2 gap-4 border-t-[1.5px] border-ink pt-4">
							<div>
								<dd className="font-pixel text-4xl leading-none text-ink">
									{yearsOfExperience}
								</dd>
								<dt className="label-mono mt-1 text-ink/80">
									Years of experience
								</dt>
							</div>
							<div>
								<dd className="font-pixel text-4xl leading-none text-ink">
									{projectsCount}
								</dd>
								<dt className="label-mono mt-1 text-ink/80">
									Projects completed
								</dt>
							</div>
						</dl>
					</div>

					{/* Right 7-col interactive pixel-dot terminal stage */}
					<div className="relative z-10 lg:col-span-7">
						<div className="hard overflow-hidden bg-[#17140f]">
							{/* OS-7 tactile window titlebar */}
							<div className="flex items-center justify-between gap-3 border-b-[1.5px] border-ink bg-cream px-3 py-2 text-ink">
								<div className="flex items-center gap-2">
									<span
										className="inline-block size-3 border-[1.5px] border-ink bg-tomato"
										aria-hidden="true"
									/>
									<span className="font-pixel text-xs tracking-wider uppercase">
										EHSAN.MATRIX // BAYER 4x4
									</span>
								</div>
								<div
									className="stripes hidden h-3 flex-1 sm:block"
									aria-hidden="true"
								/>
								<span className="label-mono text-[10px] text-ink/80">
									LIVE CANVAS
								</span>
							</div>

							{/* Interactive dot-matrix stage */}
							<div className="relative h-[260px] w-full cursor-crosshair sm:h-[320px] md:h-[370px]">
								<PixelDotCanvas
									color="#ef5b3b"
									secondaryColor="#f4b829"
									wordmarkText="EHSAN"
									wordmarkColor="#fff4d6"
									wordmarkAccentColor="#f4b829"
									wordmarkScale={0.86}
									wordmarkYOffset={0.5}
									cellSize={8}
									shape="square"
									speed={0.9}
									coverage={0.46}
									density={0.68}
									interactiveMode="text-mask"
									pointerRadius={135}
								/>
							</div>

							{/* Bottom telemetry bar */}
							<div className="flex flex-wrap items-center justify-between gap-2 border-t-[1.5px] border-ink bg-[#201b14] px-3 py-2 text-[#f2efe7]/80">
								<span className="label-mono text-[10px]">
									SWEEP TO DISPERSE · CLICK FOR SHOCKWAVE
								</span>
								<span className="label-mono text-[10px] text-mustard">
									DITHERED FIELD / 60FPS
								</span>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
