import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useReducedMotion } from "motion/react";
import { Radar } from "react-chartjs-2";
import {
	Chart as ChartJS,
	Filler,
	LineElement,
	PointElement,
	RadialLinearScale,
	Tooltip,
	type ChartOptions,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

interface RoleCompetency {
	name: string;
	level: number;
}

interface PortfolioExample {
	href: string;
	title: string;
	context: string;
	image?: string;
}

export interface RoleData {
	title: string;
	slug: string;
	track: string;
	label: string;
	description: string;
	image: string;
	imageTone: "dark" | "paper";
	focus: readonly string[];
	competencies: RoleCompetency[];
	portfolioExamples: PortfolioExample[];
}

const CENTER_X = 160;
const CENTER_Y = 148;
const RADIUS = 102;
const TURN = 360 / 7;
const VERTICES = Array.from({ length: 7 }, (_, index) => {
	const angle = (index * TURN * Math.PI) / 180;
	return {
		x: CENTER_X + RADIUS * Math.sin(angle),
		y: CENTER_Y - RADIUS * Math.cos(angle),
	};
});

export function InteractiveRolesExplorer({ roles }: { roles: readonly RoleData[] }) {
	const [selectedIndex, setSelectedIndex] = useState(0);
	const [bearing, setBearing] = useState(0);
	const buttons = useRef<Array<HTMLButtonElement | null>>([]);
	const role = roles[selectedIndex];
	if (!role) return null;

	function pointAt(index: number) {
		setBearing((previous) => {
			const target = index * TURN;
			return target + 360 * Math.round((previous - target) / 360);
		});
	}

	function select(index: number) {
		setSelectedIndex(index);
		pointAt(index);
	}

	function handleKeys(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		const nextByKey: Record<string, number | undefined> = {
			ArrowRight: (index + 1) % roles.length,
			ArrowDown: (index + 1) % roles.length,
			ArrowLeft: (index - 1 + roles.length) % roles.length,
			ArrowUp: (index - 1 + roles.length) % roles.length,
			Home: 0,
			End: roles.length - 1,
		};
		const next = nextByKey[event.key];
		if (typeof next !== "number") return;
		event.preventDefault();
		select(next);
		buttons.current[next]?.focus();
	}

	return (
		<>
			<div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-10">
				<div className="mx-auto w-full max-w-[20rem] min-w-0 px-3 lg:sticky lg:top-28 lg:px-1">
					<div className="border-border mb-3 flex items-center justify-between border-b pb-2">
						<span className="label-mono text-[color:var(--muted-foreground)]">/ Select role</span>
						<span className="font-mono text-[11px] font-semibold text-[color:var(--muted-foreground)]">
							{String(selectedIndex + 1).padStart(2, "0")} / {String(roles.length).padStart(2, "0")}
						</span>
					</div>
					<div
						className="relative aspect-[16/15]"
						role="radiogroup"
						aria-label="Roles"
						onPointerLeave={() => pointAt(selectedIndex)}
					>
						<svg viewBox="0 0 320 300" className="block size-full" aria-hidden="true">
							<g fill="none" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.32">
								<polygon points={VERTICES.map(({ x, y }) => `${x},${y}`).join(" ")} />
								{VERTICES.map(({ x, y }) => (
									<line key={`${x},${y}`} x1={CENTER_X} y1={CENTER_Y} x2={x} y2={y} />
								))}
							</g>
							<g
								className="origin-[50%_49.333333%] transition-transform duration-300 ease-out motion-reduce:transition-none"
								style={{ transform: `rotate(${bearing}deg)` }}
							>
								<line
									x1={CENTER_X}
									y1={CENTER_Y}
									x2={CENTER_X}
									y2={CENTER_Y - RADIUS}
									className="stroke-shadow-blue dark:stroke-mint"
									strokeWidth="2.5"
								/>
							</g>
							<circle cx={CENTER_X} cy={CENTER_Y} r="5.5" fill="currentColor" />
							<circle cx={CENTER_X} cy={CENTER_Y} r="2.2" className="fill-background" />
						</svg>
						{roles.map((entry, index) => {
							const vertex = VERTICES[index];
							if (!vertex) return null;
							const selected = index === selectedIndex;
							const labelAbove = index === 0 || index === 1 || index === 6;
							return (
								<button
									key={entry.slug}
									ref={(node) => {
										buttons.current[index] = node;
									}}
									type="button"
									role="radio"
									aria-label={`${entry.label}: ${entry.title}`}
									aria-checked={selected}
									aria-controls="role-detail"
									tabIndex={selected ? 0 : -1}
									className="group focus-visible:outline-shadow-blue dark:focus-visible:outline-mint absolute grid size-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
									style={{ left: `${vertex.x / 3.2}%`, top: `${vertex.y / 3}%` }}
									onClick={() => select(index)}
									onKeyDown={(event) => handleKeys(event, index)}
									onPointerEnter={(event) => {
										if (event.pointerType === "mouse") pointAt(index);
									}}
									onPointerLeave={(event) => {
										if (event.pointerType === "mouse") pointAt(selectedIndex);
									}}
								>
									<span
										aria-hidden="true"
										className={`grid size-7 place-items-center rounded-full border font-mono text-[11px] leading-none font-semibold transition-colors ${
											selected
												? "border-ink bg-mint text-ink ring-foreground ring-offset-background ring-1 ring-offset-2"
												: "border-muted-foreground bg-background text-foreground group-hover:border-ink group-hover:bg-cobalt group-hover:text-ink"
										}`}
									>
										{String(index + 1).padStart(2, "0")}
									</span>
									<span
										className={`absolute left-1/2 -translate-x-1/2 text-xs font-semibold whitespace-nowrap ${
											labelAbove ? "bottom-[calc(50%+19px)]" : "top-[calc(50%+19px)]"
										} ${selected ? "text-foreground" : "text-[color:var(--muted-foreground)]"}`}
									>
										{entry.label}
									</span>
								</button>
							);
						})}
					</div>
					<p className="mt-3 text-center font-mono text-[11px] text-[color:var(--muted-foreground)]">
						Click a point or use arrow keys
					</p>
				</div>

				<article
					id="role-detail"
					className="border-ink min-w-0 border-[1.5px] bg-[#14120e] text-[#f2efe7] shadow-[4px_4px_0_var(--card-shadow)] dark:border-[#f2efe7]/40 dark:bg-[#1c1812] dark:shadow-[4px_4px_0_var(--card-shadow)]"
					aria-labelledby="role-title"
				>
					<header className="flex items-center justify-between gap-3 border-b-[1.5px] border-[#342e24] bg-[#1e1a14] px-5 py-2.5 dark:border-[#f2efe7]/25 dark:bg-[#252018]">
						<div className="flex items-center gap-2.5">
							<span className="bg-mustard size-2 shrink-0" aria-hidden="true" />
							<span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#f4b829] uppercase">
								Role {String(selectedIndex + 1).padStart(2, "0")} · {role.label}
							</span>
						</div>
						<span className="font-mono text-[11px] tracking-[0.08em] text-[#c8bfae] uppercase">
							{role.track}
						</span>
					</header>

					<div className="grid gap-6 p-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-center sm:p-6 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-7 lg:p-7">
						<div
							className={`mx-auto aspect-square w-full max-w-[13rem] overflow-hidden border-[1.5px] border-[#4a4134] shadow-[4px_4px_0_#000000] sm:mx-0 dark:border-[#f2efe7]/35 ${
								role.imageTone === "paper" ? "bg-[#efe6d5] p-2.5" : "bg-black"
							}`}
						>
							{role.slug === "ai-operator" ? (
								<AiOperatorMascot />
							) : (
								<img
									src={role.image}
									alt={`${role.title} illustration`}
									width={512}
									height={512}
									decoding="async"
									className="block size-full object-contain"
								/>
							)}
						</div>

						<div className="min-w-0">
							<h2
								id="role-title"
								className="font-sans text-3xl leading-tight font-bold tracking-[-0.04em] text-[#f2efe7] xl:text-4xl"
							>
								{role.title}
							</h2>
							<p className="mt-3 max-w-prose text-base leading-relaxed text-[#e8e2d6]">
								{role.description}
							</p>
							<ul aria-label="Focus areas" className="mt-4 flex flex-wrap gap-2">
								{role.focus.map((area) => (
									<li
										key={area}
										className="border border-[#4a4134] bg-[#1e1a14] px-2.5 py-1 font-mono text-xs text-[#e8e2d6] dark:border-[#5c5142] dark:bg-[#252018]"
									>
										{area}
									</li>
								))}
							</ul>
							<a
								href={`/roles/${role.slug}`}
								aria-label={`Explore role: ${role.title}`}
								className="key bg-mustard text-ink hover:bg-mint focus-visible:outline-mint mt-5 min-h-[47px] border-[#f4b829] no-underline shadow-[3px_3px_0_#000000] hover:border-[#93d3b0] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none"
							>
								<span>Explore role</span>
								<span aria-hidden="true">→</span>
							</a>
						</div>
					</div>

					{role.competencies.length > 0 ? (
						<div className="border-t-[1.5px] border-[#342e24] bg-[#100e0b] px-5 py-5 sm:px-6 lg:px-7 dark:border-[#f2efe7]/20 dark:bg-[#17140f]">
							<CompetencyRadar competencies={role.competencies} />
						</div>
					) : null}
				</article>
			</div>

			{role.portfolioExamples.length > 0 ? (
				<section
					className="border-border mx-auto mt-10 max-w-6xl border-t-[1.5px] pt-8 sm:mt-12 sm:pt-10"
					aria-labelledby="role-work-title"
				>
					<div className="flex flex-wrap items-baseline justify-between gap-2">
						<h3
							id="role-work-title"
							className="font-sans text-2xl font-bold tracking-[-0.04em] sm:text-3xl"
						>
							Selected work
						</h3>
						<span className="label-mono text-[color:var(--muted-foreground)]">
							{role.portfolioExamples.length} featured
						</span>
					</div>
					<ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
						{role.portfolioExamples.map((example) => (
							<li key={example.href} className="min-w-0">
								<a
									href={example.href}
									className="group border-ink focus-visible:outline-mustard flex h-full min-h-20 min-w-0 items-center gap-4 border-[1.5px] bg-[#14120e] p-4 text-[#f2efe7] no-underline shadow-[4px_4px_0_var(--card-shadow)] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-[#f4b829] hover:bg-[#1e1a14] focus-visible:outline-2 focus-visible:outline-offset-2 motion-reduce:transition-none dark:border-[#f2efe7]/40 dark:bg-[#1c1812] dark:shadow-[4px_4px_0_var(--card-shadow)] dark:hover:border-[#f4b829] dark:hover:bg-[#252018]"
								>
									{example.image ? (
										<img
											src={example.image}
											alt=""
											width={64}
											height={64}
											decoding="async"
											className="size-16 shrink-0 border-[1.5px] border-[#4a4134] object-cover dark:border-[#f2efe7]/30"
										/>
									) : null}
									<span className="min-w-0 flex-1">
										<span className="block font-mono text-[11px] tracking-[0.06em] text-[#c8bfae] uppercase">
											{example.context}
										</span>
										<span className="mt-1 block font-sans text-base leading-snug font-bold wrap-break-word text-[#f2efe7] group-hover:text-[#f4b829]">
											{example.title}
										</span>
									</span>
									<span
										aria-hidden="true"
										className="shrink-0 font-mono text-sm text-[#c8bfae] group-hover:text-[#f4b829]"
									>
										↗
									</span>
								</a>
							</li>
						))}
					</ul>
				</section>
			) : null}
		</>
	);
}

function CompetencyRadar({ competencies }: { competencies: RoleCompetency[] }) {
	const reduceMotion = useReducedMotion();
	const ink = "#f2efe7";
	const grid = "rgba(242, 239, 231, 0.22)";
	const data = {
		labels: competencies.map(({ name }) => name),
		datasets: [
			{
				label: "Competency",
				data: competencies.map(({ level }) => level),
				backgroundColor: "rgba(147, 211, 176, 0.24)",
				borderColor: "#93d3b0",
				borderWidth: 2,
				pointBackgroundColor: "#f4b829",
				pointBorderColor: "#14120e",
				pointRadius: 4,
			},
		],
	};
	const options: ChartOptions<"radar"> = {
		responsive: true,
		maintainAspectRatio: false,
		animation: reduceMotion === false ? { duration: 250 } : false,
		scales: {
			r: {
				min: 0,
				max: 10,
				angleLines: { color: grid },
				grid: { color: grid },
				pointLabels: { color: ink, font: { size: 11, weight: 600 }, callback: wrapRadarLabel },
				ticks: { display: false, stepSize: 2 },
			},
		},
		plugins: {
			legend: { display: false },
			tooltip: {
				callbacks: {
					title: ([item]) => (item ? (competencies[item.dataIndex]?.name ?? "") : ""),
					label: ({ parsed }) => `${parsed.r}/10`,
				},
			},
		},
	};

	return (
		<figure className="grid items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,16rem)]">
			<div>
				<figcaption className="flex items-baseline justify-between gap-2 border-b border-[#342e24] pb-2">
					<span className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#f2efe7] uppercase">
						Competency profile
					</span>
					<span className="font-mono text-[11px] text-[#c8bfae]">Scale / 10</span>
				</figcaption>
				<ul className="mt-3 grid gap-2 sm:grid-cols-2 md:grid-cols-1">
					{competencies.map(({ name, level }) => (
						<li key={name} className="flex items-center justify-between gap-3 text-sm">
							<span className="min-w-0 truncate text-[#e8e2d6]">{name}</span>
							<span className="shrink-0 font-mono text-xs font-semibold text-[#93d3b0]">
								{level}/10
							</span>
						</li>
					))}
				</ul>
			</div>
			<div className="relative mx-auto h-48 w-full max-w-[16rem]" aria-hidden="true">
				<Radar data={data} options={options} />
			</div>
		</figure>
	);
}

function wrapRadarLabel(label: string): string[] {
	const lines: string[] = [];
	let line = "";
	for (const word of label.split(" ")) {
		if (line && line.length + word.length > 14) {
			lines.push(line);
			line = word;
		} else {
			line = line ? `${line} ${word}` : word;
		}
	}
	if (line) lines.push(line);
	return lines;
}

const DIRECTION_ORDER = [5, 8, 7, 6, 3, 0, 1, 2] as const;
const REACTION_ORDER = [1, 4, 2, 8, 3, 5, 0, 6, 7] as const;

function spritePosition(index: number): string {
	return `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`;
}

function loadSprite(url: string): Promise<void> {
	const image = new Image();
	image.src = url;
	return image.decode();
}

function AiOperatorMascot() {
	const reduceMotion = useReducedMotion() === true;
	const [spritesReady, setSpritesReady] = useState(false);
	const [isReacting, setIsReacting] = useState(false);
	const [reactionFrame, setReactionFrame] = useState<number>(REACTION_ORDER[0]);
	const buttonRef = useRef<HTMLButtonElement | null>(null);
	const directionRef = useRef<HTMLSpanElement | null>(null);
	const reactingRef = useRef(false);
	const currentFrameRef = useRef(4);
	const reactionIndexRef = useRef(0);
	const finishTimerRef = useRef<number | undefined>(undefined);

	const basePrefix = import.meta.env.BASE_URL.replace(/\/$/, "");
	const directionUrl = `${basePrefix}/img/products/swarm0/mascots/esi-directions.webp`;
	const reactionUrl = `${basePrefix}/img/products/swarm0/mascots/esi-reactions.webp`;
	const staticAvatarUrl = `${basePrefix}/img/products/swarm0/avatars/esi.png`;

	useEffect(() => {
		if (reduceMotion) return;
		let cancelled = false;
		void Promise.all([loadSprite(directionUrl), loadSprite(reactionUrl)])
			.then(() => {
				if (!cancelled) setSpritesReady(true);
			})
			.catch(() => {
				// Static avatar remains visible if sprite decode fails.
			});
		return () => {
			cancelled = true;
		};
	}, [reduceMotion, directionUrl, reactionUrl]);

	useEffect(() => {
		if (reduceMotion || !spritesReady) return;

		if (directionRef.current) {
			directionRef.current.style.backgroundPosition = spritePosition(4);
		}
		currentFrameRef.current = 4;

		const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
		const controller = new AbortController();
		const { signal } = controller;
		let rafId = 0;
		let pointerX = 0;
		let pointerY = 0;

		const aim = (x?: number, y?: number) => {
			const button = buttonRef.current;
			const direction = directionRef.current;
			if (reactingRef.current || !button || !direction) return;
			let frame = 4;
			if (finePointer.matches && x !== undefined && y !== undefined) {
				const rect = button.getBoundingClientRect();
				const dx = x - rect.left - rect.width / 2;
				const dy = y - rect.top - rect.height / 2;
				if (Math.hypot(dx, dy) > 24) {
					const sector = (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8;
					frame = DIRECTION_ORDER[sector] ?? 4;
				}
			}
			if (frame !== currentFrameRef.current) {
				direction.style.backgroundPosition = spritePosition(frame);
				currentFrameRef.current = frame;
			}
		};

		window.addEventListener(
			"pointermove",
			(event) => {
				if (!finePointer.matches) return;
				pointerX = event.clientX;
				pointerY = event.clientY;
				if (!rafId) {
					rafId = window.requestAnimationFrame(() => {
						rafId = 0;
						aim(pointerX, pointerY);
					});
				}
			},
			{ passive: true, signal }
		);

		document.documentElement.addEventListener("pointerleave", () => aim(), { signal });

		return () => {
			if (rafId) window.cancelAnimationFrame(rafId);
			controller.abort();
			window.clearTimeout(finishTimerRef.current);
			reactingRef.current = false;
			currentFrameRef.current = 4;
		};
	}, [reduceMotion, spritesReady]);

	function handleReact() {
		const button = buttonRef.current;
		if (!button) return;

		window.clearTimeout(finishTimerRef.current);
		reactingRef.current = true;
		const frame = REACTION_ORDER[reactionIndexRef.current++ % REACTION_ORDER.length] ?? 1;
		setReactionFrame(frame);
		setIsReacting(true);

		if (!reduceMotion) {
			button.animate(
				[
					{ transform: "scale(1)" },
					{ transform: "scale(1.09, 0.92)" },
					{ transform: "scale(1)" },
				],
				{ duration: 330, easing: "ease-out" }
			);
		}

		finishTimerRef.current = window.setTimeout(() => {
			reactingRef.current = false;
			setIsReacting(false);
		}, 680);
	}

	if (reduceMotion || !spritesReady) {
		return (
			<img
				src={staticAvatarUrl}
				alt="Esi, AI Operator mascot"
				width={512}
				height={512}
				decoding="async"
				className="block size-full object-contain"
			/>
		);
	}

	return (
		<button
			ref={buttonRef}
			type="button"
			aria-label="Make Esi react"
			title="Click to make Esi react"
			onClick={handleReact}
			className="focus-visible:outline-ink relative block size-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-[-3px]"
		>
			<span
				ref={directionRef}
				aria-hidden="true"
				className={`absolute inset-0 bg-[length:300%_300%] bg-no-repeat ${isReacting ? "opacity-0" : "opacity-100"}`}
				style={{
					backgroundImage: `url(${directionUrl})`,
				}}
			/>
			<span
				aria-hidden="true"
				className={`absolute inset-0 bg-[length:300%_300%] bg-no-repeat ${isReacting ? "opacity-100" : "opacity-0"}`}
				style={{
					backgroundImage: `url(${reactionUrl})`,
					backgroundPosition: spritePosition(reactionFrame),
				}}
			/>
		</button>
	);
}
