import { useEffect, useState } from "react";
import { HeroVariant1 } from "./variants/HeroVariant1";
import { HeroVariant2 } from "./variants/HeroVariant2";
import { HeroVariant3 } from "./variants/HeroVariant3";
import { HeroVariant4 } from "./variants/HeroVariant4";

export type HeroVariantId = 1 | 2 | 3 | 4;

export interface HeroVariantProps {
	name: string;
	location: string;
	role: string;
	description: string;
	yearsOfExperience: string;
	projectsCount: number;
	awardsCount: number;
	companiesCount: number;
}

const STORAGE_KEY = "hero-variant";

const VARIANT_OPTIONS: ReadonlyArray<{
	id: HeroVariantId;
	shortLabel: string;
	label: string;
}> = [
	{ id: 1, shortLabel: "V1", label: "V1: Klair Dots" },
	{ id: 2, shortLabel: "V2", label: "V2: Poster Split" },
	{ id: 3, shortLabel: "V3", label: "V3: Dark Pixel" },
	{ id: 4, shortLabel: "V4", label: "V4: Blueprint Repel" },
];

function parseVariantId(raw: string | null): HeroVariantId | null {
	if (raw === "1") return 1;
	if (raw === "2") return 2;
	if (raw === "3") return 3;
	if (raw === "4") return 4;
	return null;
}

export function HeroShowcaseSwitcher(props: HeroVariantProps) {
	const [variant, setVariant] = useState<HeroVariantId>(1);

	useEffect(() => {
		const params = new URLSearchParams(window.location.search);
		const fromUrl = parseVariantId(params.get("hero"));
		if (fromUrl !== null) {
			setVariant(fromUrl);
			try {
				window.localStorage.setItem(STORAGE_KEY, String(fromUrl));
			} catch {
				// Ignore storage access restrictions
			}
			return;
		}

		try {
			const fromStorage = parseVariantId(window.localStorage.getItem(STORAGE_KEY));
			if (fromStorage !== null) {
				setVariant(fromStorage);
			}
		} catch {
			// Ignore storage access restrictions
		}
	}, []);

	const selectVariant = (next: HeroVariantId) => {
		setVariant(next);
		try {
			window.localStorage.setItem(STORAGE_KEY, String(next));
		} catch {
			// Ignore storage access restrictions
		}
		try {
			const url = new URL(window.location.href);
			url.searchParams.set("hero", String(next));
			window.history.replaceState(window.history.state, "", url.toString());
		} catch {
			// Ignore history API restrictions
		}
	};

	return (
		<section id="hero" className="relative">
			{variant === 1 && <HeroVariant1 {...props} />}
			{variant === 2 && <HeroVariant2 {...props} />}
			{variant === 3 && <HeroVariant3 {...props} />}
			{variant === 4 && <HeroVariant4 {...props} />}

			{/* Floating variant preview switcher bar (bottom-right of hero) */}
			<div className="pointer-events-none absolute inset-x-0 bottom-3 z-30">
				<div className="container mx-auto flex justify-end px-4">
					<div
						role="tablist"
						aria-label="Hero design variants"
						className="pointer-events-auto inline-flex max-w-full flex-wrap items-center border-[1.5px] border-ink bg-[#17140f]/95 p-1 shadow-[3px_3px_0_var(--ink)] backdrop-blur-xs"
					>
						<span className="label-mono hidden px-2 text-[10px] text-[#f2efe7]/65 md:inline-block">
							HERO
						</span>
						{VARIANT_OPTIONS.map((option) => {
							const active = variant === option.id;
							return (
								<button
									key={option.id}
									type="button"
									role="tab"
									aria-selected={active}
									onClick={() => selectVariant(option.id)}
									className={`cursor-pointer px-2.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-mustard ${
										active
											? "bg-mustard text-ink"
											: "text-[#f2efe7]/80 hover:bg-white/10 hover:text-white"
									}`}
								>
									<span className="sm:hidden">{option.shortLabel}</span>
									<span className="hidden sm:inline">{option.label}</span>
								</button>
							);
						})}
					</div>
				</div>
			</div>
		</section>
	);
}
