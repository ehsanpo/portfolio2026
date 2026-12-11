import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";

type PipeKind = "work" | "review" | "ship" | "loop";

type StageId =
	| "discovery"
	| "architecture"
	| "engineering"
	| "ai-automation"
	| "qa-security"
	| "cicd-deploy"
	| "monitoring";

interface StageSpec {
	id: StageId;
	index: string;
	title: string;
	shortTitle: string;
	subtitle: string;
	lane: PipeKind;
	laneLabel: string;
	accent: "coral" | "blue" | "sage" | "ochre" | "teal";
	role: string;
	tools: string[];
	outputs: string[];
	gridClass: string;
}

interface PipeEdge {
	id: string;
	from: StageId;
	to: StageId;
	kind: PipeKind;
	wave: number;
	isFeedback?: boolean;
}

interface ComputedPipe {
	edge: PipeEdge;
	d: string;
	endX: number;
	endY: number;
	arrowAngle: number;
	startX: number;
	startY: number;
	labelPos?: { x: number; y: number; vertical: boolean };
}

const STAGES: StageSpec[] = [
	{
		id: "discovery",
		index: "01",
		title: "Discovery & Design",
		shortTitle: "Discovery",
		subtitle: "Specs, user flows & system states",
		lane: "work",
		laneLabel: "DEFINE",
		accent: "coral",
		role: "Translates product briefs, Jira tickets, and RFCs into concrete user flows, edge-case states, and design-system specs before code starts.",
		tools: ["Figma", "RFCs & Specs", "Design Tokens", "WCAG Audits"],
		outputs: ["Problem statement", "Interactive flow & states", "Acceptance criteria"],
		gridClass: "lg:col-start-1 lg:row-start-1",
	},
	{
		id: "architecture",
		index: "02",
		title: "Architecture",
		shortTitle: "Architecture",
		subtitle: "Contracts, schemas & boundaries",
		lane: "work",
		laneLabel: "MODEL",
		accent: "blue",
		role: "Locks down API contracts, relational schemas, state boundaries, and rendering strategies so frontend and backend tracks run in parallel cleanly.",
		tools: ["TypeScript", "OpenAPI / Zod", "SQL / Prisma", "Astro Islands"],
		outputs: ["Typed API contracts", "Data model & migrations", "Component boundaries"],
		gridClass: "lg:col-start-1 lg:row-start-2",
	},
	{
		id: "engineering",
		index: "03",
		title: "Frontend & Backend",
		shortTitle: "Engineering",
		subtitle: "UI craft, APIs & data persistence",
		lane: "work",
		laneLabel: "BUILD",
		accent: "sage",
		role: "Builds responsive, keyboard-accessible interfaces alongside typed endpoints, real database queries, and resilient error handling.",
		tools: ["React", "Astro", "Node / Postgres", "Tailwind CSS"],
		outputs: ["Accessible UI modules", "Production API endpoints", "Type-safe state layer"],
		gridClass: "lg:col-start-2 lg:row-start-1",
	},
	{
		id: "ai-automation",
		index: "04",
		title: "AI & Automation",
		shortTitle: "AI Tooling",
		subtitle: "Agent workflows & human review",
		lane: "review",
		laneLabel: "ACCELERATE",
		accent: "ochre",
		role: "Uses custom skills, MCP tools, and scoped agent workflows to prototype faster and automate repetitive checks—always gated by human code review.",
		tools: ["Custom Skills", "MCP Servers", "Prompt Evals", "Code Review"],
		outputs: ["Rapid prototypes", "Automated refactors", "Verified PR diffs"],
		gridClass: "lg:col-start-2 lg:row-start-2",
	},
	{
		id: "qa-security",
		index: "05",
		title: "QA & Security",
		shortTitle: "QA & Security",
		subtitle: "Typechecks, a11y & hardening",
		lane: "review",
		laneLabel: "VERIFY GATE",
		accent: "blue",
		role: "Runs strict TypeScript checks, contrast and keyboard audits, input validation reviews, and edge-case tests before anything reaches main.",
		tools: ["tsc / Astro Check", "Playwright", "OWASP Checks", "Contrast Audit"],
		outputs: ["Zero-error builds", "Verified a11y states", "Hardened boundaries"],
		gridClass: "lg:col-start-3 lg:row-start-1",
	},
	{
		id: "cicd-deploy",
		index: "06",
		title: "CI/CD Deploy",
		shortTitle: "CI/CD Deploy",
		subtitle: "Automated pipelines & rollouts",
		lane: "ship",
		laneLabel: "RELEASE",
		accent: "teal",
		role: "Ships through deterministic CI pipelines with preview environments, bundle checks, and repeatable zero-downtime deployments.",
		tools: ["GitHub Actions", "Docker", "Edge / CDN", "Preview Builds"],
		outputs: ["Reproducible artifacts", "Staged previews", "Production release"],
		gridClass: "lg:col-start-3 lg:row-start-2",
	},
	{
		id: "monitoring",
		index: "07",
		title: "Monitor & Iterate",
		shortTitle: "Monitor",
		subtitle: "Telemetry, logs & next cycle",
		lane: "loop",
		laneLabel: "OPERATE",
		accent: "coral",
		role: "Tracks real-world latency, Core Web Vitals, and error budgets after release, feeding concrete findings directly back into the next discovery cycle.",
		tools: ["Web Vitals", "Error Telemetry", "Logs & Traces", "Post-Release Notes"],
		outputs: ["Regression alerts", "Perf baselines", "Next-cycle priorities"],
		gridClass: "lg:col-start-4 lg:row-start-1 lg:row-span-2 lg:self-center",
	},
];

const PIPES: PipeEdge[] = [
	{ id: "disc-arch", from: "discovery", to: "architecture", kind: "work", wave: 0 },
	{ id: "disc-eng", from: "discovery", to: "engineering", kind: "work", wave: 1 },
	{ id: "arch-eng", from: "architecture", to: "engineering", kind: "work", wave: 1 },
	{ id: "arch-ai", from: "architecture", to: "ai-automation", kind: "work", wave: 1 },
	{ id: "ai-eng", from: "ai-automation", to: "engineering", kind: "review", wave: 2 },
	{ id: "eng-qa", from: "engineering", to: "qa-security", kind: "review", wave: 2 },
	{ id: "ai-qa", from: "ai-automation", to: "qa-security", kind: "review", wave: 2 },
	{ id: "qa-cicd", from: "qa-security", to: "cicd-deploy", kind: "ship", wave: 3 },
	{ id: "cicd-mon", from: "cicd-deploy", to: "monitoring", kind: "ship", wave: 4 },
	{
		id: "mon-disc-loop",
		from: "monitoring",
		to: "discovery",
		kind: "loop",
		wave: 5,
		isFeedback: true,
	},
];

const LANE_META: Record<PipeKind, { label: string; colorVar: string; textVar: string }> = {
	work: { label: "Build & Spec", colorVar: "var(--ep-pipe-work)", textVar: "var(--ep-text-work)" },
	review: { label: "Review Gate", colorVar: "var(--ep-pipe-review)", textVar: "var(--ep-text-review)" },
	ship: { label: "Release Pipe", colorVar: "var(--ep-pipe-ship)", textVar: "var(--ep-text-ship)" },
	loop: { label: "Feedback Loop", colorVar: "var(--ep-pipe-loop)", textVar: "var(--ep-text-loop)" },
};

const STAGE_BY_ID = Object.fromEntries(STAGES.map((s) => [s.id, s])) as Record<StageId, StageSpec>;

function elbowPath(x1: number, y1: number, x2: number, y2: number, midX: number): string {
	const dy = y2 - y1;
	if (Math.abs(dy) < 3) {
		return `M${x1.toFixed(1)} ${y1.toFixed(1)} H${x2.toFixed(1)}`;
	}
	const r = Math.max(
		0,
		Math.min(12, Math.abs(dy) / 2, Math.abs(midX - x1) / 2, Math.abs(x2 - midX) / 2),
	);
	const s = dy > 0 ? 1 : -1;
	const dir1 = midX >= x1 ? 1 : -1;
	const dir2 = x2 >= midX ? 1 : -1;
	return [
		`M${x1.toFixed(1)} ${y1.toFixed(1)}`,
		`H${(midX - dir1 * r).toFixed(1)}`,
		`Q${midX.toFixed(1)} ${y1.toFixed(1)} ${midX.toFixed(1)} ${(y1 + s * r).toFixed(1)}`,
		`V${(y2 - s * r).toFixed(1)}`,
		`Q${midX.toFixed(1)} ${y2.toFixed(1)} ${(midX + dir2 * r).toFixed(1)} ${y2.toFixed(1)}`,
		`H${x2.toFixed(1)}`,
	].join(" ");
}

function StageGlyph({ id, active }: { id: StageId; active: boolean }) {
	switch (id) {
		case "discovery":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="3" y="4" width="26" height="22" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="3" y="4" width="26" height="6" fill="var(--f-coral)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<line x1="7" y1="15" x2="22" y2="15" stroke="var(--f-ink)" strokeWidth="1.5" />
					<line x1="7" y1="20" x2="17" y2="20" stroke="var(--f-muted)" strokeWidth="1.5" />
					<path d="M27 29 L38 12 L41 14 L30 31 L25 32 Z" fill="var(--f-ochre)" stroke="var(--f-ink)" strokeWidth="1.5" strokeLinejoin="round" />
				</svg>
			);
		case "architecture":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="4" y="4" width="14" height="10" fill="var(--f-blue)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="26" y="4" width="14" height="10" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="15" y="22" width="14" height="10" fill="var(--f-sage)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<path d="M11 14 V18 H33 V14 M22 18 V22" fill="none" stroke="var(--f-ink)" strokeWidth="1.6" />
					<circle cx="22" cy="18" r="2.2" fill="var(--f-ink)" />
				</svg>
			);
		case "engineering":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="3" y="5" width="23" height="19" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="3" y="5" width="23" height="5" fill="var(--f-sage)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<path d="M9 17 L12 14 L9 11 M15 17 H21" fill="none" stroke="var(--f-ink)" strokeWidth="1.5" strokeLinecap="square" />
					<ellipse cx="33.5" cy="15" rx="7.5" ry="3.2" fill="var(--f-ochre)" stroke="var(--f-ink)" strokeWidth="1.5" />
					<path d="M26 15 V27 C26 29 41 29 41 27 V15" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.5" />
					<path d="M26 21 C26 23 41 23 41 21" fill="none" stroke="var(--f-ink)" strokeWidth="1.4" />
				</svg>
			);
		case "ai-automation":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="4" y="8" width="20" height="20" fill="var(--f-ochre)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<circle cx="14" cy="18" r="4" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.5" />
					<path d="M24 18 H30" stroke="var(--f-ink)" strokeWidth="1.6" />
					<g transform="translate(34, 18)">
						<g className={active ? "ep-gear ep-gear-active" : "ep-gear"}>
							<circle cx="0" cy="0" r="6" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.5" />
							<circle cx="0" cy="0" r="2.2" fill="var(--f-ink)" />
							<path
								d="M0 -8 V-6 M0 6 V8 M-8 0 H-6 M6 0 H8 M-5.6 -5.6 L-4.2 -4.2 M4.2 4.2 L5.6 5.6 M5.6 -5.6 L4.2 -4.2 M-4.2 4.2 L-5.6 5.6"
								stroke="var(--f-ink)"
								strokeWidth="1.5"
							/>
						</g>
					</g>
				</svg>
			);
		case "qa-security":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<path
						d="M22 4 L36 9 V18 C36 25 29.5 30 22 33 C14.5 30 8 25 8 18 V9 Z"
						fill="var(--f-blue)"
						stroke="var(--f-ink)"
						strokeWidth="1.6"
						strokeLinejoin="miter"
					/>
					<path
						d="M22 8 L32 11.5 V18 C32 23 27.5 26.8 22 29 C16.5 26.8 12 23 12 18 V11.5 Z"
						fill="var(--f-card)"
						stroke="var(--f-ink)"
						strokeWidth="1.3"
					/>
					<path d="M17 18.5 L20.5 22 L27.5 14.5" fill="none" stroke="var(--f-teal)" strokeWidth="2" strokeLinecap="square" />
				</svg>
			);
		case "cicd-deploy":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="4" y="10" width="12" height="16" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="20" y="10" width="12" height="16" fill="var(--f-sage)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<path d="M16 18 H20 M32 18 H40 M36 14 L40 18 L36 22" fill="none" stroke="var(--f-ink)" strokeWidth="1.7" strokeLinejoin="miter" />
					<line x1="7" y1="15" x2="13" y2="15" stroke="var(--f-ink)" strokeWidth="1.4" />
					<line x1="7" y1="20" x2="13" y2="20" stroke="var(--f-muted)" strokeWidth="1.4" />
				</svg>
			);
		case "monitoring":
			return (
				<svg
					viewBox="0 0 44 36"
					className="ep-glyph"
					aria-hidden="true"
					focusable="false"
				>
					<rect x="4" y="5" width="36" height="26" fill="var(--f-card)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<rect x="4" y="5" width="36" height="5" fill="var(--f-coral)" stroke="var(--f-ink)" strokeWidth="1.6" />
					<path
						d="M8 22 H14 L17 14 L21 26 L25 18 L28 22 H36"
						fill="none"
						stroke="var(--f-teal)"
						strokeWidth="1.9"
						strokeLinejoin="miter"
					/>
				</svg>
			);
	}
}

const SCHEMATIC_TOKEN_STYLES = `
.ep-schematic {
	--f-card: #fffdf6;
	--f-ink: #242c2a;
	--ep-focus: #53242a;
	--ep-shadow: rgba(36, 44, 42, .22);
	--ep-offset-plate: #e9a295;
	--ep-track-opacity: .95;
	--ep-track-highlight-opacity: 1;
	--ep-glow-peak: .20;
	--ep-core-peak: .76;
	--f-muted: #4d5a57;
	--f-coral: #e9a295;
	--f-blue: #7ca7c7;
	--f-sage: #98b496;
	--f-ochre: #f0c467;
	--f-teal: #1b544d;
	--f-hole: var(--paper, #f2efe7);
	--ep-surface: #f7f3e8;
	--ep-border-soft: rgba(36, 44, 42, 0.2);

	--ep-pipe-work: #0e5246;
	--ep-pipe-review: #6b4400;
	--ep-pipe-ship: #1d466b;
	--ep-pipe-loop: #8f2616;

	--ep-text-work: #0e5246;
	--ep-text-review: #6b4400;
	--ep-text-ship: #1d466b;
	--ep-text-loop: #8f2616;

	overflow-x: clip;
}

.dark .ep-schematic,
[data-theme="dark"] .ep-schematic {
	--f-card: #212b2c;
	--f-ink: #efe7d5;
	--ep-focus: #ffd18a;
	--ep-shadow: rgba(14, 16, 15, .64);
	--ep-offset-plate: #69403b;
	--ep-track-opacity: .65;
	--ep-track-highlight-opacity: .85;
	--ep-glow-peak: .14;
	--ep-core-peak: .70;
	--f-muted: #b7c4ba;
	--f-coral: #c97f73;
	--f-blue: #6894b5;
	--f-sage: #7ea383;
	--f-ochre: #dfb359;
	--f-teal: #8cd1c2;
	--f-hole: var(--background, #17140f);
	--ep-surface: #1b2223;
	--ep-border-soft: rgba(239, 231, 213, 0.22);

	--ep-pipe-work: #63c7b4;
	--ep-pipe-review: #f3cb7c;
	--ep-pipe-ship: #8cc2eb;
	--ep-pipe-loop: #f59482;

	--ep-text-work: #79d4c3;
	--ep-text-review: #f5d28b;
	--ep-text-ship: #9bcbf0;
	--ep-text-loop: #f7a292;
}
`;

const SCOPED_STYLES = `${SCHEMATIC_TOKEN_STYLES}

.ep-plaque {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.28rem 0.78rem 0.24rem;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.7rem;
	font-weight: 800;
	letter-spacing: 0.14em;
	line-height: 1.1;
	text-transform: uppercase;
	transform: skewX(-7deg) rotate(-1deg);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}

.ep-legend-pill {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.24rem 0.58rem;
	background: var(--f-card);
	border: 1.5px solid var(--f-ink);
	box-shadow: 1px 1px 0 var(--ep-shadow);
}

.ep-card {
	position: relative;
	z-index: 1;
	width: 100%;
	min-height: 112px;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	text-align: left;
	padding: 0.85rem 0.9rem;
	border-radius: 0;
	cursor: pointer;
	transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}

.ep-card:hover,
.ep-card:focus-visible {
	transform: translate(-2px, -2px);
	box-shadow: 3px 3px 0 var(--ep-shadow);
	outline: none;
}

.ep-card:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

.ep-card[data-active="true"] {
	transform: translate(-2px, -2px);
	box-shadow: 3px 3px 0 var(--ep-shadow);
}

.ep-card-offset-wrap {
	position: relative;
	z-index: 1;
}

.ep-card-offset-plate {
	position: absolute;
	inset: 8px -8px -8px 8px;
	background: var(--ep-offset-plate);
	border: 1.8px solid var(--f-ink);
	z-index: 0;
	pointer-events: none;
}

.ep-glyph {
	width: 44px;
	height: 36px;
	display: block;
	flex-shrink: 0;
}

.ep-gear {
	transform-origin: 0px 0px;
}

.ep-gear-active {
	animation: ep-gear-spin 1.8s cubic-bezier(0.22, 1, 0.36, 1) 1;
}

@keyframes ep-gear-spin {
	from { transform: rotate(0deg); }
	to { transform: rotate(180deg); }
}

.ep-pipe-track {
	fill: none;
	stroke-width: 2.2;
	opacity: var(--ep-track-opacity);
	transition: opacity 200ms ease, stroke-width 200ms ease;
}

.ep-pipe-group[data-highlighted="true"] .ep-pipe-track {
	opacity: var(--ep-track-highlight-opacity);
	stroke-width: 2.8;
}

.ep-pipe-group[data-dimmed="true"] .ep-pipe-track {
	stroke-width: 1.8;
	stroke-dasharray: 4 3;
}

.ep-pipe-glow {
	--ep-pulse-peak: var(--ep-glow-peak);
	fill: none;
	stroke-width: 4.5;
	stroke-dasharray: 16 120;
	stroke-dashoffset: 116;
	stroke-linecap: round;
	opacity: 0;
}

.ep-pipe-core {
	--ep-pulse-peak: var(--ep-core-peak);
	fill: none;
	stroke-width: 2.9;
	stroke-dasharray: 16 120;
	stroke-dashoffset: 116;
	stroke-linecap: round;
	opacity: 0;
}

.ep-pipe-pulse-run {
	animation: ep-pipe-once 1.45s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards;
}

@keyframes ep-pipe-once {
	0% {
		stroke-dashoffset: 116;
		opacity: 0;
	}
	12% {
		opacity: var(--ep-pulse-peak);
	}
	84% {
		opacity: var(--ep-pulse-peak);
	}
	100% {
		stroke-dashoffset: -20;
		opacity: 0;
	}
}

.ep-telemetry {
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	box-shadow: 2px 2px 0 var(--ep-shadow);
	color: var(--f-ink);
}

.ep-replay-btn {
	min-height: 44px;
	padding: 0.45rem 0.9rem;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.72rem;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	box-shadow: 1px 1px 0 var(--ep-shadow);
	cursor: pointer;
	transition: transform 150ms ease, box-shadow 150ms ease;
}

.ep-replay-btn:hover,
.ep-replay-btn:focus-visible {
	transform: translate(-1px, -1px);
	box-shadow: 2px 2px 0 var(--ep-shadow);
	outline: none;
}

.ep-replay-btn:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

.ep-nav-chip {
	min-height: 44px;
	padding: 0.35rem 0.7rem;
	background: var(--ep-surface);
	border: 1.5px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.72rem;
	font-weight: 600;
	cursor: pointer;
	transition: transform 140ms ease, background-color 140ms ease;
}

@media (min-width: 640px) {
	.ep-nav-chip {
		min-height: 36px;
		padding: 0.25rem 0.65rem;
	}
}

.ep-nav-chip:hover,
.ep-nav-chip:focus-visible {
	transform: translateY(-1px);
	background: var(--f-card);
	outline: none;
}

.ep-nav-chip:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
	.ep-pipe-pulse-run,
	.ep-gear-active {
		animation: none !important;
	}
	.ep-pipe-glow,
	.ep-pipe-core {
		display: none !important;
	}
	.ep-card,
	.ep-replay-btn,
	.ep-nav-chip {
		transition: none !important;
	}
}
`;

export function DevelopmentProcessBridge() {
	const uid = useId().replace(/:/g, "");
	const blurId = `ep-pipe-blur-${uid}`;

	const sectionRef = useRef<HTMLDivElement | null>(null);
	const boardRef = useRef<HTMLDivElement | null>(null);
	const cardRefs = useRef<Partial<Record<StageId, HTMLButtonElement | null>>>({});

	const [selectedId, setSelectedId] = useState<StageId>("discovery");
	const [hoveredId, setHoveredId] = useState<StageId | null>(null);
	const [hasRevealed, setHasRevealed] = useState(false);
	const [pulseEpoch, setPulseEpoch] = useState(0);
	const [pulseScope, setPulseScope] = useState<"all" | StageId>("all");
	const [boardSize, setBoardSize] = useState({ width: 0, height: 0 });
	const [computedPipes, setComputedPipes] = useState<ComputedPipe[]>([]);

	const activeId: StageId = hoveredId ?? selectedId;
	const activeStage = STAGE_BY_ID[activeId];

	const connectedEdgeIds = useMemo(() => {
		const set = new Set<string>();
		for (const edge of PIPES) {
			if (edge.from === activeId || edge.to === activeId) {
				set.add(edge.id);
			}
		}
		return set;
	}, [activeId]);

	const incomingStages = useMemo(
		() => PIPES.filter((e) => e.to === activeId).map((e) => ({ edge: e, stage: STAGE_BY_ID[e.from] })),
		[activeId],
	);

	const outgoingStages = useMemo(
		() => PIPES.filter((e) => e.from === activeId).map((e) => ({ edge: e, stage: STAGE_BY_ID[e.to] })),
		[activeId],
	);

	const measurePipes = useCallback(() => {
		const board = boardRef.current;
		if (!board) return;

		const boardRect = board.getBoundingClientRect();
		if (boardRect.width === 0 || boardRect.height === 0) return;

		const rects: Partial<
			Record<
				StageId,
				{ left: number; right: number; top: number; bottom: number; cx: number; cy: number; width: number; height: number }
			>
		> = {};

		let maxBottom = 0;
		for (const stage of STAGES) {
			const el = cardRefs.current[stage.id];
			if (!el) continue;
			const r = el.getBoundingClientRect();
			const left = r.left - boardRect.left;
			const top = r.top - boardRect.top;
			const right = left + r.width;
			const bottom = top + r.height;
			rects[stage.id] = {
				left,
				right,
				top,
				bottom,
				cx: left + r.width / 2,
				cy: top + r.height / 2,
				width: r.width,
				height: r.height,
			};
			if (bottom > maxBottom) maxBottom = bottom;
		}

		const isStackedMobile = boardRect.width < 640;
		const nextPipes: ComputedPipe[] = [];

		PIPES.forEach((edge, idx) => {
			const a = rects[edge.from];
			const b = rects[edge.to];
			if (!a || !b) return;

			if (edge.isFeedback) {
				if (isStackedMobile) {
					const xLoop = Math.max(a.right + 14, boardRect.width - 10);
					const startX = a.right;
					const startY = a.cy;
					const endX = b.right + 2;
					const endY = b.cy;
					const r = 10;
					const d = [
						`M${startX.toFixed(1)} ${startY.toFixed(1)}`,
						`H${(xLoop - r).toFixed(1)}`,
						`Q${xLoop.toFixed(1)} ${startY.toFixed(1)} ${xLoop.toFixed(1)} ${(startY - r).toFixed(1)}`,
						`V${(endY + r).toFixed(1)}`,
						`Q${xLoop.toFixed(1)} ${endY.toFixed(1)} ${(xLoop - r).toFixed(1)} ${endY.toFixed(1)}`,
						`H${endX.toFixed(1)}`,
					].join(" ");
					nextPipes.push({
						edge,
						d,
						startX,
						startY,
						endX,
						endY,
						arrowAngle: 180,
						labelPos: { x: xLoop, y: (startY + endY) / 2, vertical: true },
					});
				} else {
					const startX = a.cx;
					const startY = a.bottom + 8;
					const leftGutterX = Math.max(8, b.left - 18);
					const endX = b.left - 2;
					const endY = b.cy;
					const gutterY = maxBottom + 32;
					const r = 12;
					const d = [
						`M${startX.toFixed(1)} ${startY.toFixed(1)}`,
						`V${(gutterY - r).toFixed(1)}`,
						`Q${startX.toFixed(1)} ${gutterY.toFixed(1)} ${(startX - r).toFixed(1)} ${gutterY.toFixed(1)}`,
						`H${(leftGutterX + r).toFixed(1)}`,
						`Q${leftGutterX.toFixed(1)} ${gutterY.toFixed(1)} ${leftGutterX.toFixed(1)} ${(gutterY - r).toFixed(1)}`,
						`V${(endY + r).toFixed(1)}`,
						`Q${leftGutterX.toFixed(1)} ${endY.toFixed(1)} ${(leftGutterX + r).toFixed(1)} ${endY.toFixed(1)}`,
						`H${endX.toFixed(1)}`,
					].join(" ");
					nextPipes.push({
						edge,
						d,
						startX,
						startY,
						endX,
						endY,
						arrowAngle: 0,
						labelPos: { x: (startX + leftGutterX) / 2, y: gutterY, vertical: false },
					});
				}
				return;
			}

			const sameColumn = Math.abs(a.cx - b.cx) < 36;
			if (sameColumn) {
				const goingDown = b.cy > a.cy;
				const offsetX = edge.id === "ai-eng" ? 10 : 0;
				const x = a.cx + offsetX;
				const startY = goingDown ? a.bottom : a.top;
				const endY = goingDown ? b.top - 2 : b.bottom + 2;
				const d = `M${x.toFixed(1)} ${startY.toFixed(1)} V${endY.toFixed(1)}`;
				nextPipes.push({
					edge,
					d,
					startX: x,
					startY,
					endX: x,
					endY,
					arrowAngle: goingDown ? 90 : -90,
				});
				return;
			}

			const goingRight = b.cx > a.cx;
			const startX = goingRight ? a.right : a.left;
			const endX = goingRight ? b.left - 2 : b.right + 2;
			const startYOffset = edge.id === "disc-eng" ? -8 : edge.id === "arch-eng" ? 8 : 0;
			const endYOffset = edge.id === "arch-eng" ? 14 : edge.id === "ai-qa" ? 14 : edge.id === "eng-qa" ? -8 : 0;
			const startY = a.cy + startYOffset;
			const endY = b.cy + endYOffset;

			const gutterW = Math.abs(endX - startX);
			const stagger = ((idx % 3) - 1) * Math.min(6, gutterW * 0.14);
			const midX = (startX + endX) / 2 + stagger;
			const d = elbowPath(startX, startY, endX, endY, midX);

			nextPipes.push({
				edge,
				d,
				startX,
				startY,
				endX,
				endY,
				arrowAngle: goingRight ? 0 : 180,
			});
		});

		setBoardSize({ width: boardRect.width, height: Math.max(boardRect.height, maxBottom + (isStackedMobile ? 12 : 56)) });
		setComputedPipes(nextPipes);
	}, []);

	useEffect(() => {
		const board = boardRef.current;
		if (!board) return;

		let rafId = 0;
		const scheduleMeasure = () => {
			cancelAnimationFrame(rafId);
			rafId = requestAnimationFrame(measurePipes);
		};

		scheduleMeasure();

		const ro = new ResizeObserver(scheduleMeasure);
		ro.observe(board);
		window.addEventListener("resize", scheduleMeasure);

		return () => {
			cancelAnimationFrame(rafId);
			ro.disconnect();
			window.removeEventListener("resize", scheduleMeasure);
		};
	}, [measurePipes]);

	useEffect(() => {
		const target = sectionRef.current;
		if (!target) return;

		const io = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					setHasRevealed(true);
					setPulseScope("all");
					setPulseEpoch((n) => n + 1);
					io.disconnect();
				}
			},
			{ threshold: 0.2 },
		);

		io.observe(target);
		return () => io.disconnect();
	}, []);

	const triggerStageFocus = useCallback((id: StageId, pin: boolean) => {
		if (pin) {
			setSelectedId(id);
		} else {
			setHoveredId(id);
		}
		setPulseScope(id);
		setPulseEpoch((n) => n + 1);
	}, []);

	const handleReplayAll = useCallback(() => {
		setHoveredId(null);
		setPulseScope("all");
		setPulseEpoch((n) => n + 1);
	}, []);

	return (
		<div ref={sectionRef} className="ep-schematic w-full">
			<style>{SCOPED_STYLES}</style>

			{/* Top schematic header: retro plaque, semantic pipe legend, and one-shot replay */}
			<div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--ep-border-soft)] pb-4">
				<div className="flex flex-wrap items-center gap-4">
					<span className="ep-plaque">
						<span className="inline-block size-2 bg-[var(--ep-pipe-work)]" aria-hidden="true" />
						SCHEMATIC // 07 STAGES
					</span>
					<div className="flex flex-wrap items-center gap-2 text-xs font-mono">
						{(Object.keys(LANE_META) as PipeKind[]).map((kind) => (
							<span key={kind} className="ep-legend-pill font-bold" style={{ color: LANE_META[kind].textVar }}>
								<span
									className="inline-block h-[3px] w-4 shrink-0"
									style={{ backgroundColor: LANE_META[kind].colorVar }}
									aria-hidden="true"
								/>
								{LANE_META[kind].label}
							</span>
						))}
					</div>
				</div>

				<button
					type="button"
					onClick={handleReplayAll}
					className="ep-replay-btn inline-flex items-center gap-2"
					aria-label="Replay workflow signal pulse across all stages"
				>
					<span className="inline-block size-2 bg-[var(--ep-pipe-loop)]" aria-hidden="true" />
					Replay signal
				</button>
			</div>

			{/* Schematic canvas: orthogonal SVG pipe layer (z-0) + editorial stage grid (z-1) */}
			<div
				ref={boardRef}
				className="relative w-full pb-12 sm:pb-16 pr-7 sm:pr-0 sm:pl-7"
				onMouseLeave={() => setHoveredId(null)}
			>
				{/* Decorative orthogonal glowing pipe layer behind cards */}
				<svg
					className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
					width={boardSize.width || undefined}
					height={boardSize.height || undefined}
					viewBox={boardSize.width > 0 ? `0 0 ${boardSize.width} ${boardSize.height}` : undefined}
					aria-hidden="true"
				>
					<defs>
						<filter id={blurId} x="-25%" y="-25%" width="150%" height="150%">
							<feGaussianBlur stdDeviation="2" />
						</filter>
					</defs>

					{computedPipes.map((pipe) => {
						const color = LANE_META[pipe.edge.kind].colorVar;
						const textColor = LANE_META[pipe.edge.kind].textVar;
						const isHighlighted = connectedEdgeIds.has(pipe.edge.id);
						const isDimmed = hoveredId !== null && !isHighlighted;
						const shouldPulse =
							hasRevealed &&
							pulseEpoch > 0 &&
							(pulseScope === "all" || pipe.edge.from === pulseScope || pipe.edge.to === pulseScope);
						const delayMs = pulseScope === "all" ? pipe.edge.wave * 170 : 0;

						return (
							<g
								key={pipe.edge.id}
								className="ep-pipe-group"
								data-highlighted={isHighlighted ? "true" : "false"}
								data-dimmed={isDimmed ? "true" : "false"}
							>
								<path d={pipe.d} className="ep-pipe-track" stroke={color} />

								{shouldPulse && (
									<g key={`${pipe.edge.id}-${pulseEpoch}`}>
										<path
											d={pipe.d}
											pathLength={100}
											className="ep-pipe-glow ep-pipe-pulse-run"
											stroke={color}
											filter={`url(#${blurId})`}
											style={{ animationDelay: `${delayMs}ms` }}
										/>
										<path
											d={pipe.d}
											pathLength={100}
											className="ep-pipe-core ep-pipe-pulse-run"
											stroke={color}
											style={{ animationDelay: `${delayMs}ms` }}
										/>
									</g>
								)}

								{/* Source port dot */}
								<circle cx={pipe.startX} cy={pipe.startY} r={isHighlighted ? 3.4 : 2.5} fill={color} />

								{/* Directional arrowhead at target port */}
								<g transform={`translate(${pipe.endX.toFixed(1)}, ${pipe.endY.toFixed(1)}) rotate(${pipe.arrowAngle})`}>
									<path d="M-7 -4 L0 0 L-7 4 Z" fill={color} />
								</g>

								{/* Centered feedback loop editorial pill */}
								{pipe.labelPos && !pipe.labelPos.vertical && (
									<g transform={`translate(${pipe.labelPos.x.toFixed(1)}, ${pipe.labelPos.y.toFixed(1)})`}>
										<rect
											x="-96"
											y="-12"
											width="192"
											height="24"
											fill="var(--f-card)"
											stroke={color}
											strokeWidth="1.8"
										/>
										<text
											x="0"
											y="4"
											textAnchor="middle"
											fill={textColor}
											fontFamily="var(--font-geist-mono)"
											fontSize="10.5"
											fontWeight="700"
											letterSpacing="1.1"
										>
											FEEDBACK &amp; ITERATION LOOP
										</text>
									</g>
								)}
							</g>
						);
					})}
				</svg>

				{/* Responsive editorial stage grid: 1 col mobile, 2 col tablet, 4 col desktop */}
				<div
					role="list"
					aria-label="Development process stages"
					className="relative z-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-x-10 lg:gap-y-8"
				>
					{STAGES.map((stage) => {
						const isActive = stage.id === activeId;
							const laneMeta = LANE_META[stage.lane];
						const isHub = stage.id === "monitoring";

						const cardButton = (
							<button
								ref={(el) => {
									cardRefs.current[stage.id] = el;
								}}
								type="button"
								onClick={() => triggerStageFocus(stage.id, true)}
								onMouseEnter={() => triggerStageFocus(stage.id, false)}
								onFocus={() => triggerStageFocus(stage.id, true)}
								aria-pressed={selectedId === stage.id}
								aria-controls="ep-process-telemetry"
								data-active={isActive ? "true" : "false"}
								className="ep-card flex flex-col justify-between gap-3"
							>
								<div className="flex items-start justify-between gap-2">
									<div className="flex items-center gap-2">
										<span className="font-mono text-[11px] font-extrabold tracking-[0.12em] text-[var(--f-muted)]">
											{stage.index}
										</span>
										<span
											className="border border-current px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em]"
											style={{ color: laneMeta.textVar }}
										>
											{stage.laneLabel}
										</span>
									</div>
									<StageGlyph id={stage.id} active={isActive} />
								</div>

								<div>
									<h3 className="text-base font-bold leading-snug tracking-[-0.02em] text-[var(--f-ink)]">
										{stage.title}
									</h3>
									<p className="mt-0.5 text-xs leading-relaxed text-[var(--f-muted)]">
										{stage.subtitle}
									</p>
								</div>
							</button>
						);

						return (
							<div key={stage.id} role="listitem" className={stage.gridClass}>
								{isHub ? (
									<div className="ep-card-offset-wrap">
										<div className="ep-card-offset-plate" aria-hidden="true" />
										{cardButton}
									</div>
								) : (
									cardButton
								)}
							</div>
						);
					})}
				</div>
			</div>

			{/* Interactive telemetry detail card */}
			<div
				id="ep-process-telemetry"
				aria-live="polite"
				className="ep-telemetry mt-4 p-5 sm:p-6"
			>
				<div className="flex flex-wrap items-start justify-between gap-4 border-b-[1.5px] border-[var(--ep-border-soft)] pb-4">
					<div className="flex items-center gap-3.5">
						<div className="border-[1.6px] border-[var(--f-ink)] bg-[var(--ep-surface)] p-1.5">
							<StageGlyph id={activeStage.id} active />
						</div>
						<div>
							<div className="flex flex-wrap items-center gap-2">
								<span className="font-mono text-xs font-extrabold tracking-[0.12em] text-[var(--f-muted)]">
									STAGE {activeStage.index} / 07
								</span>
								<span
									className="border border-current px-2 py-0.5 font-mono text-[10.5px] font-bold tracking-[0.1em]"
									style={{ color: LANE_META[activeStage.lane].textVar }}
								>
									{LANE_META[activeStage.lane].label.toUpperCase()}
								</span>
							</div>
							<h3 className="mt-1 text-xl font-bold tracking-[-0.03em] text-[var(--f-ink)] sm:text-2xl">
								{activeStage.title}
							</h3>
						</div>
					</div>

					<div className="flex flex-wrap items-center gap-2 font-mono text-xs">
						{incomingStages.length > 0 && (
							<div className="flex flex-wrap items-center gap-1.5">
								<span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--f-muted)]">
									In:
								</span>
								{incomingStages.map(({ edge, stage }) => (
									<button
										key={edge.id}
										type="button"
										onClick={() => triggerStageFocus(stage.id, true)}
										className="ep-nav-chip"
									>
										{stage.index} {stage.shortTitle}
									</button>
								))}
							</div>
						)}
						{outgoingStages.length > 0 && (
							<div className="flex flex-wrap items-center gap-1.5">
								<span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--f-muted)]">
									Out:
								</span>
								{outgoingStages.map(({ edge, stage }) => (
									<button
										key={edge.id}
										type="button"
										onClick={() => triggerStageFocus(stage.id, true)}
										className="ep-nav-chip"
									>
										{stage.index} {stage.shortTitle} →
									</button>
								))}
							</div>
						)}
					</div>
				</div>

				<div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-12">
					<div className="md:col-span-5">
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]">
							Role in pipeline
						</p>
						<p className="mt-1.5 text-sm leading-relaxed text-[var(--f-ink)]">
							{activeStage.role}
						</p>
					</div>

					<div className="md:col-span-4">
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]">
							Tools &amp; methods
						</p>
						<div className="mt-2 flex flex-wrap gap-1.5">
							{activeStage.tools.map((tool) => (
								<span
									key={tool}
									className="border-[1.4px] border-[var(--f-ink)] bg-[var(--ep-surface)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--f-ink)]"
								>
									{tool}
								</span>
							))}
						</div>
					</div>

					<div className="md:col-span-3">
						<p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]">
							Concrete outputs
						</p>
						<ul className="mt-1.5 space-y-1 text-sm text-[var(--f-ink)]">
							{activeStage.outputs.map((output) => (
								<li key={output} className="flex items-start gap-2">
									<span
										className="mt-1.5 inline-block size-1.5 shrink-0"
										style={{ backgroundColor: LANE_META[activeStage.lane].colorVar }}
										aria-hidden="true"
									/>
									<span>{output}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}

const AI_SPECIALTIES = ["UX", "Copy", "Frontend", "Backend", "Security", "Creative"];

const AI_PROCESS_STYLES = `${SCHEMATIC_TOKEN_STYLES}
.ai-process {
	container-type: inline-size;
	color: var(--f-ink);
}
.ai-process-flow {
	--stage-gap: 1.5rem;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--stage-gap);
	align-items: center;
}
.ai-process-stage {
	--stage-signal: var(--ep-pipe-work);
	position: relative;
	min-width: 0;
	padding: .75rem;
	border: 1.5px solid var(--f-ink);
	border-block-start: 3px solid var(--stage-signal);
	background: var(--f-card);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}
.ai-process-stage--review {
	--stage-signal: var(--ep-pipe-review);
}
.ai-process-stage--release {
	--stage-signal: var(--ep-pipe-ship);
}
.ai-process-stage:not(:last-child)::after {
	content: "";
	position: absolute;
	inset-block-start: calc(100% + 1.5px);
	inset-inline-start: calc(50% - 1px);
	width: 2px;
	height: var(--stage-gap);
	background: var(--stage-signal);
}
.ai-process-stage > p, .ai-process-gates { color: var(--f-muted); }
.ai-process-stage > .ai-process-feedback {
	color: var(--ep-text-loop);
}
.ai-process-return {
	position: absolute;
	inset-block-start: calc(-1 * var(--stage-gap) - 3px);
	inset-inline-start: calc(50% - .125rem);
	width: var(--stage-gap);
	height: var(--stage-gap);
	color: var(--ep-pipe-loop);
	transform: rotate(90deg);
	pointer-events: none;
}
.ai-process-lanes {
	position: relative;
	display: grid;
	gap: .25rem;
	margin-top: .65rem;
	padding: 0 1rem;
}
.ai-process-lanes > svg {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}
.ai-process-lanes li {
	position: relative;
	padding: .25rem .4rem;
	border: 1px solid var(--ep-border-soft);
	background: var(--ep-surface);
	line-height: 1.125rem;
}
.ai-process-trace {
	fill: none;
	stroke-width: 2px;
	vector-effect: non-scaling-stroke;
}
.ai-process-pulse {
	fill: none;
	stroke: var(--f-card);
	stroke-width: 1px;
	stroke-dasharray: 9 91;
	stroke-dashoffset: 100;
	vector-effect: non-scaling-stroke;
	opacity: 0;
}
@container (min-width: 70rem) {
	.ai-process-flow {
		grid-template-columns: repeat(2, minmax(0, 1fr)) minmax(0, 1.35fr) repeat(3, minmax(0, 1fr));
	}
	.ai-process-stage:not(:last-child)::after {
		inset-block-start: calc(50% - 1px);
		inset-inline-start: calc(100% + 1.5px);
		width: var(--stage-gap);
		height: 2px;
	}
	.ai-process-return {
		inset-block-start: calc(50% + .125rem);
		inset-inline-start: calc(-1 * var(--stage-gap) - 1.5px);
		transform: none;
	}
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
	html:not([data-motion="reduced"]) .ai-process:hover .ai-process-pulse {
		animation: ai-process-flow 2.8s linear;
	}
}
@keyframes ai-process-flow {
	0% { opacity: 0; stroke-dashoffset: 100; }
	12%, 88% { opacity: .8; }
	100% { opacity: 0; stroke-dashoffset: 0; }
}
`;

export function AIDevelopmentProcess() {
	return (
		<div className="ep-schematic ai-process">
			<style>{AI_PROCESS_STYLES}</style>
			<ol className="ai-process-flow m-0 list-none p-0" aria-label="AI development process, in order" role="list">
				<li className="ai-process-stage">
					<p className="label-mono">01 / Brief</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Human Brief / Intent</h3>
					<p className="mt-2 text-sm leading-snug">Goal, constraints, acceptance criteria.</p>
				</li>
				<li className="ai-process-stage">
					<p className="label-mono">02 / Dispatch</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Agent Orchestrator</h3>
					<p className="mt-2 text-sm leading-snug">Lenny / SWARM0</p>
				</li>
				<li className="ai-process-stage ai-process-stage--review">
					<p className="label-mono">03 / Parallel work</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Parallel Specialist Worktrees</h3>
					<div className="ai-process-lanes">
						<svg aria-hidden="true" viewBox="0 0 100 180" preserveAspectRatio="none">
							<path className="ai-process-trace" stroke="var(--ep-pipe-work)" d="M0 90 H4 M4 15 V165" />
							<path className="ai-process-trace" stroke="var(--ep-pipe-review)" d="M96 15 V165 M96 90 H100" />
							{AI_SPECIALTIES.map((name, index) => {
								const y = 15 + index * 30;
								return (
									<g key={name}>
										<path className="ai-process-trace" stroke="var(--ep-pipe-work)" d={`M4 ${y} H50`} />
										<path className="ai-process-trace" stroke="var(--ep-pipe-review)" d={`M50 ${y} H96`} />
										<path className="ai-process-pulse" pathLength="100" d={`M0 90 H4 V${y} H96 V90 H100`} />
									</g>
								);
							})}
						</svg>
						<ul className="m-0 grid list-none gap-1 p-0 font-mono text-xs" role="list">
							{AI_SPECIALTIES.map((name) => <li key={name}>{name}</li>)}
						</ul>
					</div>
				</li>
				<li className="ai-process-stage ai-process-stage--review">
					<p className="label-mono">04 / Review</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Review &amp; Craft Gates</h3>
					<ul className="ai-process-gates mt-2 list-none space-y-0.5 p-0 text-sm leading-snug" role="list">
						<li>Art direction</li>
						<li>Accessibility</li>
						<li>Security</li>
					</ul>
				</li>
				<li className="ai-process-stage ai-process-stage--release">
					<svg aria-hidden="true" className="ai-process-return" viewBox="0 0 24 24">
						<path className="ai-process-trace" stroke="currentColor" d="M23 1 V8 H2 M7 3 L2 8 L7 13" />
					</svg>
					<p className="label-mono">05 / Human QA</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Manual Testing</h3>
					<p className="mt-2 text-sm leading-snug">Try key flows in the browser. Check how they feel.</p>
					<p className="ai-process-feedback mt-2 text-xs leading-snug">Issues go back to review.</p>
				</li>
				<li className="ai-process-stage ai-process-stage--release">
					<p className="label-mono">06 / Delivery</p>
					<h3 className="mt-1 text-sm leading-tight font-bold">Integrated Build &amp; Ship</h3>
					<p className="mt-2 text-sm leading-snug">Merge reviewed work, verify the build, ship.</p>
				</li>
			</ol>
		</div>
	);
}
