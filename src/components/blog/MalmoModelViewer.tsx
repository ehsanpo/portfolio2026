import { useState } from "react";
import { Box, Eye, Image as ImageIcon, Rotate3d } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShowcaseModel {
	id: string;
	label: string;
	category: "Building" | "Landmark" | "Car" | "Bike";
	tris: string;
	sizeLabel: string;
	fileSize?: string;
	poster: string;
	note: string;
	interactive: boolean;
}

const MODELS: ShowcaseModel[] = [
	{
		id: "skane-corner",
		label: "Skåne Yellow Corner",
		category: "Building",
		tris: "5,352 tris",
		sizeLabel: "11.9 × 13.0 × 16.6 m",
		fileSize: "2.6 MB GLB",
		poster: "/models/malmo-after-dark/posters/skane-corner.jpg",
		note: "Four-story Skåne yellow-brick corner building with a dark slate roof, turret cap, and a warm ground-floor bakery. Built procedurally in Blender from our concept sheet.",
		interactive: true,
	},
	{
		id: "falafel",
		label: "Falafel Nr 1",
		category: "Landmark",
		tris: "910 tris",
		sizeLabel: "10.6 × 10.4 × 8.0 m",
		fileSize: "1.5 MB GLB",
		poster: "/models/malmo-after-dark/posters/falafel.jpg",
		note: "You cannot build Malmö without a proper late-night falafel spot. Low-poly brick shell with a lit green awning and interior glow.",
		interactive: true,
	},
	{
		id: "turning-torso",
		label: "Turning Torso",
		category: "Landmark",
		tris: "3,348 tris",
		sizeLabel: "14.4 × 14.4 × 43.6 m",
		fileSize: "850 KB GLB",
		poster: "/models/malmo-after-dark/posters/turning-torso.jpg",
		note: "Scaled landmark version of Malmö's twisted tower for skyline orientation from Västra Hamnen.",
		interactive: true,
	},
	{
		id: "fiesta",
		label: "Ford Fiesta",
		category: "Car",
		tris: "904 tris",
		sizeLabel: "2.1 × 4.0 × 1.5 m",
		fileSize: "109 KB GLB",
		poster: "/models/malmo-after-dark/posters/fiesta.jpg",
		note: "Lightweight low-poly traffic and getaway car built to stay cheap when dozens of cars are cruising around town.",
		interactive: true,
	},
	{
		id: "bike",
		label: "Vintage Bicycle",
		category: "Bike",
		tris: "49,483 tris",
		sizeLabel: "0.6 × 1.8 × 1.2 m",
		fileSize: "3.6 MB GLB",
		poster: "/models/malmo-after-dark/posters/bike.jpg",
		note: "Classic Swedish step-through bike with a front dynamo lamp and rear rack. Still needs a lower-poly LOD for crowds, because Malmö has roughly ten million of these.",
		interactive: true,
	},
	{
		id: "volvo",
		label: "Volvo 740",
		category: "Car",
		tris: "242,282 tris",
		sizeLabel: "1.9 × 4.3 × 1.4 m",
		poster: "/models/malmo-after-dark/posters/volvo.jpg",
		note: "Mandatory Swedish hero car. Right now it is a 16 MB, 242k-triangle monster, so you get the render here while it waits for a decimation pass.",
		interactive: false,
	},
];

export function MalmoModelViewer() {
	const [selectedId, setSelectedId] = useState<string>(MODELS[0].id);
	const [is3DActive, setIs3DActive] = useState<boolean>(false);

	const active = MODELS.find((m) => m.id === selectedId) ?? MODELS[0];
	const show3D = is3DActive && active.interactive;

	const handleSelect = (model: ShowcaseModel) => {
		setSelectedId(model.id);
		if (!model.interactive) {
			setIs3DActive(false);
		}
	};

	return (
		<section
			aria-label="Interactive 3D model preview"
			className="not-prose my-10 border-[1.5px] border-[var(--card-border)] bg-card shadow-[4px_4px_0_var(--card-shadow)]"
		>
			<div className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] border-[var(--card-border)] bg-muted/60 px-4 py-3">
				<div className="flex items-center gap-2">
					<Box className="size-4 text-brand" aria-hidden="true" />
					<span className="label-mono font-bold text-foreground">
						3D Model Preview · Buildings, Cars &amp; Bike
					</span>
				</div>
				<span className="label-mono text-muted-foreground">
					{active.category} · {active.tris}
				</span>
			</div>

			<div
				role="tablist"
				aria-label="Choose a 3D model to inspect"
				className="flex flex-wrap gap-1.5 border-b-[1.5px] border-[var(--card-border)] p-3"
			>
				{MODELS.map((model) => {
					const isSelected = model.id === active.id;
					return (
						<button
							key={model.id}
							type="button"
							role="tab"
							aria-selected={isSelected}
							onClick={() => handleSelect(model)}
							className={cn(
								"inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border-[1.5px] px-3 py-1.5 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
								isSelected
									? "border-ink bg-mustard text-ink"
									: "border-[var(--card-border)] bg-background text-foreground hover:bg-muted"
							)}
						>
							<span>{model.label}</span>
							{!model.interactive && (
								<span className="text-[10px] uppercase opacity-70">(render)</span>
							)}
						</button>
					);
				})}
			</div>

			<div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a101d]">
				{show3D ? (
					<iframe
						key={active.id}
						src={`/play/malmo-after-dark/viewer.html?model=${encodeURIComponent(active.id)}`}
						title={`Interactive 3D viewer for ${active.label}`}
						className="h-full w-full border-0"
						loading="lazy"
					/>
				) : (
					<div className="relative flex h-full w-full items-center justify-center">
						<img
							src={active.poster}
							alt={`3D render of ${active.label}`}
							className="h-full w-full object-contain"
							loading="lazy"
						/>
						{active.interactive && (
							<button
								type="button"
								onClick={() => setIs3DActive(true)}
								className="absolute right-4 bottom-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 border-[1.5px] border-ink bg-mustard px-4 py-2 font-mono text-xs font-bold tracking-[0.04em] text-ink uppercase shadow-[3px_3px_0_#000] transition-transform hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
							>
								<Rotate3d className="size-4" aria-hidden="true" />
								Inspect in 3D ({active.fileSize})
							</button>
						)}
					</div>
				)}
			</div>

			<div className="flex flex-col gap-3 border-t-[1.5px] border-[var(--card-border)] p-4 sm:flex-row sm:items-center sm:justify-between">
				<div className="min-w-0">
					<p className="font-mono text-xs text-muted-foreground">
						Dimensions: {active.sizeLabel} · {active.tris}
					</p>
					<p className="mt-1 text-sm leading-relaxed text-card-foreground">
						{active.note}
					</p>
				</div>

				{active.interactive && (
					<button
						type="button"
						onClick={() => setIs3DActive((v) => !v)}
						className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-2 border-[1.5px] border-[var(--card-border)] bg-background px-3.5 py-2 font-mono text-xs font-semibold text-foreground uppercase transition-colors hover:border-ink hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						{show3D ? (
							<>
								<ImageIcon className="size-3.5" aria-hidden="true" />
								Show render
							</>
						) : (
							<>
								<Eye className="size-3.5" aria-hidden="true" />
								Load 3D orbit
							</>
						)}
					</button>
				)}
			</div>
		</section>
	);
}
