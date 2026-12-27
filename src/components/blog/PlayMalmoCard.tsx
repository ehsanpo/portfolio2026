import { ArrowUpRight, Gamepad2, MapPin } from "lucide-react";

export function PlayMalmoCard() {
	return (
		<aside
			aria-label="Play Malmö After Dark v1 top-down prototype"
			className="not-prose my-8 border-[1.5px] border-[var(--card-border)] bg-card p-5 shadow-[4px_4px_0_var(--card-shadow)] sm:p-6"
		>
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<div className="space-y-2">
					<div className="flex flex-wrap items-center gap-2">
						<span className="label-mono inline-flex items-center gap-1.5 border-[1.5px] border-ink bg-mustard px-2 py-0.5 font-bold text-ink">
							<Gamepad2 className="size-3.5" aria-hidden="true" />
							Playable v1 · Top-Down HTML
						</span>
						<span className="label-mono inline-flex items-center gap-1 text-muted-foreground">
							<MapPin className="size-3.5" aria-hidden="true" />
							5.4 × 6.0 km of Malmö
						</span>
					</div>

					<h3 className="text-xl font-bold tracking-tight text-card-foreground sm:text-2xl">
						Malmö After Dark (First Prototype)
					</h3>

					<p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
						Spawn in a car on Larochegatan and cruise from Gamla Staden to Rosengård,
						Pildammsparken, and Hyllie. Runs straight in your browser from one standalone
						HTML file.
					</p>
				</div>

				<a
					href="/play/malmo-after-dark/index.html"
					data-astro-reload
					className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 border-[1.5px] border-ink bg-mustard px-5 py-2.5 font-mono text-xs font-bold tracking-[0.05em] text-ink uppercase shadow-[3px_3px_0_var(--card-shadow)] transition-[transform,box-shadow,background-color] duration-75 hover:bg-pink active:translate-x-[2px] active:translate-y-[2px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none"
				>
					Play in browser
					<ArrowUpRight className="size-4" aria-hidden="true" />
				</a>
			</div>

			<div className="mt-4 flex flex-wrap gap-2 border-t-[1.5px] border-[var(--border)] pt-4 font-mono text-[11px] text-muted-foreground">
				<span className="border border-[var(--border)] bg-background px-2 py-0.5 text-foreground">
					WASD / Arrows · Drive &amp; walk
				</span>
				<span className="border border-[var(--border)] bg-background px-2 py-0.5 text-foreground">
					E · Enter / exit car
				</span>
				<span className="border border-[var(--border)] bg-background px-2 py-0.5 text-foreground">
					Space · Handbrake
				</span>
				<span className="border border-[var(--border)] bg-background px-2 py-0.5 text-foreground">
					M · City map &amp; waypoints
				</span>
				<span className="border border-[var(--border)] bg-background px-2 py-0.5 text-foreground">
					F · Fullscreen
				</span>
			</div>
		</aside>
	);
}
