import { useState, type CSSProperties } from "react";

const TRAITS = [
	{
		id: "energy", category: "Energy", result: "Introverted", score: 53,
		poles: ["Extraverted", "Introverted"], color: "#3d99b1", track: "#376476",
		description: "You likely prefer fewer, yet deep and meaningful, social interactions and feel drawn to calmer environments.",
	},
	{
		id: "mind", category: "Mind", result: "Intuitive", score: 73,
		poles: ["Intuitive", "Observant"], color: "#dca42e", track: "#6F4D12",
		description: "You tend to look for patterns and possibilities, often asking what an idea could become rather than taking it at face value.",
	},
	{
		id: "nature", category: "Nature", result: "Thinking", score: 59,
		poles: ["Thinking", "Feeling"], color: "#32a86b", track: "#356446",
		description: "When making a decision, you tend to weigh the evidence and look for a consistent rationale.",
	},
	{
		id: "tactics", category: "Tactics", result: "Judging", score: 76,
		poles: ["Judging", "Prospecting"], color: "#88619a", track: "#67477A",
		description: "You tend to prefer clear plans and settled decisions over keeping every option open.",
	},
	{
		id: "identity", category: "Identity", result: "Assertive", score: 71,
		poles: ["Assertive", "Turbulent"], color: "#f05e64", track: "#803C43",
		description: "You tend to trust your decisions and move on from setbacks without dwelling on what went wrong.",
	},
] as const;

type Trait = (typeof TRAITS)[number];

function TraitMotif({ id }: { id: Trait["id"] }) {
	const motifs = {
		energy: (
			<>
				<path d="M38 130a62 62 0 0 1 124 0M51 130a49 49 0 0 1 98 0M64 130a36 36 0 0 1 72 0" />
				<path d="M25 130h150M100 58V35m-6 7 6-7 6 7" />
				<circle cx="100" cy="112" r="18" fill="var(--trait-color)" />
			</>
		),
		mind: (
			<>
				<path d="m35 92 65-48 65 48-65 48zM35 92h130M100 44v96" />
				<path d="m100 44 31 48-31 48-31-48z" fill="var(--trait-color)" />
				<path d="M143 43v18m-9-9h18M57 122v18m-9-9h18" />
			</>
		),
		nature: (
			<>
				<path d="M100 60v70m-31 0h62M42 70h116M57 70l-19 38h38zm86 0-19 38h38z" />
				<path d="M38 108h38a19 14 0 0 1-38 0Zm86 0h38a19 14 0 0 1-38 0Z" fill="var(--trait-color)" />
				<circle cx="100" cy="58" r="8" fill="var(--trait-color)" />
			</>
		),
		tactics: (
			<>
				<path d="M40 55h120v75H40zM40 80h120m-120 25h120m-80-50v75m40-75v75" />
				<path d="M40 105h40V80h40V55h40v25h-40v25H80v25H40z" fill="var(--trait-color)" />
				<path d="m139 67 5 5 8-9" />
			</>
		),
		identity: (
			<>
				<path d="M100 43 152 67v48l-52 25-52-25V67zM100 92v48M48 67l52 25 52-25" />
				<path d="m100 53 24 11v22l-24 12-24-12V64z" fill="var(--trait-color)" />
				<path d="m90 75 7 7 14-14m-81 24h18m104 0h18" />
			</>
		),
	};

	return (
		<svg aria-hidden="true" viewBox="0 0 200 164" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="w-48 max-w-full sm:w-56">
			{motifs[id]}
		</svg>
	);
}

export default function PersonalityExplorer() {
	const [active, setActive] = useState<Trait>(TRAITS[0]);

	return (
		<div className="personality-explorer mt-8">
			<div className="grid items-start gap-5 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:gap-x-[clamp(2rem,7vw,7.5rem)]">
				<div>
					<h3 className="font-pixel text-5xl leading-none sm:text-6xl">INTJ-A</h3>
					<p className="mt-3 text-xl font-bold tracking-tight">Assertive Architect</p>
				</div>
				<p className="max-w-[40ch] text-lg leading-relaxed text-[color:var(--muted-foreground)]">
					I took the 16Personalities test to better understand how I think, approach problems and interact with others. My result was INTJ-A.
				</p>
			</div>

			<div className="mt-10 grid items-start border-t border-current/40 pt-7 gap-x-[clamp(2rem,7vw,7.5rem)] gap-y-9 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
				<div className="grid min-w-0 gap-4" role="group" aria-label="Explore INTJ-A traits">
					{TRAITS.map((trait) => {
						const position = trait.result === trait.poles[0] ? 100 - trait.score : trait.score;
						return (
							<button
								key={trait.id}
								type="button"
								aria-label={`${trait.category}: ${trait.score}% ${trait.result}; ${trait.poles[0]} to ${trait.poles[1]}`}
								aria-pressed={trait === active}
								aria-controls="personality-trait-detail"
								onClick={() => setActive(trait)}
								style={{ "--trait-track": trait.track, "--trait-position": `${position}%` } as CSSProperties}
								className="personality-spectrum-button cursor-pointer text-left"
							>
								<span className="personality-spectrum-axis">
									<span className="personality-spectrum-result">{trait.score}% {trait.result}</span>
									<span className="personality-spectrum-track" aria-hidden="true"><span className="personality-spectrum-thumb" /></span>
								</span>
								<span className="mt-2 flex justify-between gap-2 text-sm text-[color:var(--muted-foreground)]">
									<span>{trait.poles[0]}</span><span>{trait.poles[1]}</span>
								</span>
							</button>
						);
					})}
				</div>

				<div id="personality-trait-detail" className="personality-trait-detail min-w-0" aria-live="polite" aria-atomic="true" style={{ "--trait-color": active.color } as CSSProperties}>
					<p className="label-mono">{active.category}</p>
					<h4 className="mt-3 text-[clamp(2rem,4vw,4rem)] leading-none font-bold tracking-[-.055em]">{active.score}% {active.result}</h4>
					<TraitMotif id={active.id} />
					<p className="max-w-[35ch] text-lg leading-relaxed text-[color:var(--muted-foreground)]">{active.description}</p>
				</div>
			</div>
		</div>
	);
}
