import { PixelDotCanvas } from "../PixelDotCanvas";
import type { HeroVariantProps } from "../HeroShowcaseSwitcher";

export function HeroVariant3({
	name,
	location,
	role,
	description,
	yearsOfExperience,
	projectsCount,
	awardsCount,
	companiesCount,
}: HeroVariantProps) {
	return (
		<div className="relative overflow-hidden bg-[#14110c] pt-28 pb-24 text-[#f2efe7] md:pt-32 md:pb-20">
			{/* Contrasting paper top rail behind fixed Header.tsx (bg-transparent text-ink at scrollY=0) */}
			<div
				className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[5.5rem] border-b-2 border-tomato bg-[#f2efe7] md:h-[6.5rem]"
				aria-hidden="true"
			/>

			{/* Full-bleed luminous tomato & mustard Bayer dithered pixel field */}
			<div className="absolute inset-0 opacity-75">
				<PixelDotCanvas
					color="#ef5b3b"
					secondaryColor="#f4b829"
					cellSize={9}
					shape="square"
					speed={0.85}
					coverage={0.45}
					density={0.65}
					interactiveMode="attract"
					pointerRadius={175}
				/>
			</div>

			{/* Subtle radial vignette to keep editorial copy razor-sharp */}
			<div
				className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(20,17,12,0.28)_0%,rgba(20,17,12,0.88)_78%)]"
				aria-hidden="true"
			/>

			<div className="container relative z-10 mx-auto px-4">
				<h1 className="sr-only">{name}</h1>

				{/* Top studio status bar */}
				<div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
					<div className="flex items-center gap-2.5">
						<span
							className="inline-block size-2 bg-tomato"
							aria-hidden="true"
						/>
						<p className="label-mono text-[#f2efe7]/85">
							STUDIO FIELD // {location}
						</p>
					</div>
					<p className="label-mono text-mustard">
						MAGNETIC DOT MATRIX · CLICK TO PULSE
					</p>
				</div>

				{/* Magnetic "EHSAN" luminous wordmark */}
				<div className="relative my-5 h-[165px] w-full cursor-crosshair select-none sm:h-[225px] md:h-[280px] lg:h-[325px]">
					<PixelDotCanvas
						color="#ef5b3b"
						secondaryColor="#f4b829"
						wordmarkText="EHSAN"
						wordmarkColor="#fff4d6"
						wordmarkAccentColor="#f4b829"
						wordmarkScale={0.9}
						wordmarkYOffset={0.5}
						cellSize={7}
						shape="square"
						speed={0.5}
						coverage={0.18}
						density={0.15}
						interactiveMode="attract"
						pointerRadius={155}
					/>
				</div>

				{/* Crisp editorial copy & borderless dark stats */}
				<div className="grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-7 lg:grid-cols-12">
					<div className="lg:col-span-7">
						<p className="text-balance text-3xl leading-[1.03] font-bold tracking-[-0.04em] text-[#f2efe7] sm:text-4xl md:text-[3.1rem]">
							{role} building web, desktop &amp; audio tools.
						</p>
						<p className="mt-4 max-w-xl text-base leading-relaxed text-[#f2efe7]/80 sm:text-lg">
							{description}
						</p>
						<div className="mt-7 flex flex-wrap gap-3">
							<a href="#selected-work" className="key bg-tomato text-ink">
								See the bench
							</a>
							<a href="/contact" className="key bg-cream text-ink">
								Call the studio
							</a>
						</div>
					</div>

					<dl className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
						<div className="bg-white/[0.05] p-4">
							<dd className="font-pixel text-3xl leading-none text-mustard">
								{yearsOfExperience}
							</dd>
							<dt className="label-mono mt-1.5 text-[#f2efe7]/70">
								Years shipping
							</dt>
						</div>
						<div className="bg-white/[0.05] p-4">
							<dd className="font-pixel text-3xl leading-none text-mustard">
								{projectsCount}
							</dd>
							<dt className="label-mono mt-1.5 text-[#f2efe7]/70">
								Projects shipped
							</dt>
						</div>
						<div className="bg-white/[0.05] p-4">
							<dd className="font-pixel text-3xl leading-none text-tomato">
								{awardsCount}
							</dd>
							<dt className="label-mono mt-1.5 text-[#f2efe7]/70">
								Design awards
							</dt>
						</div>
						<div className="bg-white/[0.05] p-4">
							<dd className="font-pixel text-3xl leading-none text-cream">
								{companiesCount}
							</dd>
							<dt className="label-mono mt-1.5 text-[#f2efe7]/70">
								Teams &amp; studios
							</dt>
						</div>
					</dl>
				</div>
			</div>
		</div>
	);
}
