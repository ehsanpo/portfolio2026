import { useState } from "react";
import { Radar } from "react-chartjs-2";
import {
	Chart as ChartJS,
	RadialLinearScale,
	PointElement,
	LineElement,
	Filler,
	Tooltip,
	type ChartOptions,
} from "chart.js";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

interface SkillGroup {
	labels: string[];
	data: string[];
	slug: string;
}

interface SkillChartProps {
	data: SkillGroup[];
	chartData: SkillGroup;
	showButtons?: boolean;
}

const categoryColors: Record<string, string> = {
	Overall: "#ef5b3b",
	AI: "#93d3b0",
	"Front-end": "#76a0e2",
	Backend: "#f4b829",
	Database: "#93d3b0",
	Design: "#231e16",
	Cloud: "#f4b829",
	DevOps: "#f3a6bb",
	"CI/CD": "#93d3b0",
	Apps: "#76a0e2",
	Multimedia: "#ef5b3b",
};

function getExpertiseLevel(level: number) {
	if (level >= 9) return "Expert";
	if (level >= 7) return "Advanced";
	if (level >= 4) return "Professional";
	if (level >= 1) return "Beginner";
	return "No experience";
}

function readSkills(group: SkillGroup) {
	return group.labels.flatMap((name, index) => {
		const rating = group.data[index];
		if (!rating?.trim()) return [];
		const value = Number(rating);
		return Number.isFinite(value) && value >= 0 && value <= 10 ? [{ name, value }] : [];
	});
}

function getOverallSkills(groups: SkillGroup[]) {
	const skills = new Map<string, number>();
	for (const group of groups) {
		for (const { name, value } of readSkills(group)) {
			skills.set(name, Math.max(skills.get(name) ?? 0, value));
		}
	}
	return Array.from(skills, ([name, value]) => ({ name, value }));
}

const radarOptions: ChartOptions<"radar"> = {
	responsive: true,
	maintainAspectRatio: false,
	animation: false,
	scales: {
		r: {
			min: 0,
			max: 10,
			angleLines: { color: "rgba(35, 30, 22, 0.24)" },
			grid: { color: "rgba(35, 30, 22, 0.24)" },
			pointLabels: {
				color: "#231e16",
				font: { size: 11, family: "GeistMono, ui-monospace, monospace" },
			},
			ticks: {
				color: "#231e16",
				backdropColor: "#fff4d6",
				stepSize: 2,
				font: { size: 11 },
			},
		},
	},
	plugins: {
		legend: { display: false },
		tooltip: {
			callbacks: {
				label: ({ parsed }) => `${parsed.r}/10 · ${getExpertiseLevel(parsed.r)}`,
			},
		},
	},
};

export default function SkillChart({ data, chartData, showButtons }: SkillChartProps) {
	const [selectedGroup, setSelectedGroup] = useState(chartData.slug);
	const currentGroup = data.find((group) => group.slug === selectedGroup) ?? chartData;
	const overallSkills = showButtons ? getOverallSkills(data) : [];
	const radarSkills = readSkills(currentGroup);
	const skills = showButtons && selectedGroup === chartData.slug ? overallSkills : radarSkills;
	const color = categoryColors[currentGroup.slug] ?? "#ef5b3b";
	const stats = [
		{ label: "Technologies", value: skills.length },
		{
			label: "Avg expertise",
			value: skills.length
				? (skills.reduce((sum, skill) => sum + skill.value, 0) / skills.length).toFixed(1)
				: "0",
		},
		{ label: "Expert 9–10", value: skills.filter((skill) => skill.value >= 9).length },
	];
	const radarData = {
		labels: radarSkills.map(({ name }) => name),
		datasets: [{
			label: currentGroup.slug,
			data: radarSkills.map(({ value }) => value),
			backgroundColor: `${color}52`,
			borderColor: "#231e16",
			borderWidth: 1.5,
			pointBackgroundColor: color,
			pointBorderColor: "#231e16",
			fill: true,
		}],
	};

	return (
		<div className="mx-auto w-full max-w-[96rem]">
			{showButtons && (
				<div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Skill categories">
					{[chartData, ...data].map((group) => (
						<button
							key={group.slug}
							type="button"
							aria-pressed={selectedGroup === group.slug}
							onClick={() => setSelectedGroup(group.slug)}
							className="on-paper flex min-h-[44px] cursor-pointer items-center gap-1.5 border border-ink bg-paper px-2.5 py-1.5 font-mono text-[11px] font-semibold text-ink hover:bg-mint aria-pressed:bg-mustard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
						>
							<span>{group.slug}</span>
							<span className="opacity-75">({group === chartData ? overallSkills.length : readSkills(group).length})</span>
						</button>
					))}
				</div>
			)}

			<div className="on-paper hard bg-cream text-ink">
				<h3 className="flex items-center gap-2.5 border-b-[1.5px] border-ink px-3 py-2">
					<span className="size-2.5 shrink-0 border-[1.5px] border-ink bg-tomato" aria-hidden="true" />
					<span className="stripes h-[11px] flex-1" aria-hidden="true" />
					<span className="font-pixel text-xs uppercase">Radar / {currentGroup.slug}</span>
				</h3>
				<div className="grid grid-cols-1 items-start gap-6 p-3 sm:p-4 lg:grid-cols-12">
					<div className="min-w-0 lg:col-span-5">
						<div className="relative h-[280px] sm:h-[320px]">
							<Radar
								data={radarData}
								options={radarOptions}
								role="img"
								aria-label={`${currentGroup.slug} radar: ${radarSkills.map(({ name, value }) => `${name} ${value}/10`).join(", ")}`}
							/>
						</div>
						<dl className="grid grid-cols-3 gap-3 border-t-[1.5px] border-ink pt-3">
							{stats.map(({ label, value }) => (
								<div key={label} className="flex flex-col gap-1">
									<dt className="label-mono order-last text-[10px]! text-ink/80">{label}</dt>
									<dd className="font-pixel text-3xl leading-none">{value}</dd>
								</div>
							))}
						</dl>
					</div>

					<div className="min-w-0 lg:col-span-7">
						<p className="label-mono mb-2">Skill ratings · 0–10</p>
						<div
							key={currentGroup.slug}
							role="region"
							aria-label={`${currentGroup.slug} skill ratings`}
							tabIndex={0}
							className="max-h-[388px] overflow-y-auto overscroll-y-contain [scrollbar-color:var(--ink)_var(--cream)] [scrollbar-gutter:stable] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
						>
							<ul className="grid grid-cols-1 gap-2 pr-1 sm:grid-cols-2">
								{skills.map(({ name, value }) => (
									<li key={name} className="border border-ink/40 bg-paper p-2.5">
										<div className="flex items-baseline justify-between gap-2">
											<span className="text-sm font-semibold leading-tight">{name}</span>
											<span className="shrink-0 font-mono text-[11px]" title={getExpertiseLevel(value)}>{value}/10</span>
										</div>
										<div className="mt-1.5 h-1.5 bg-ink/15" aria-hidden="true">
											<div className="h-full bg-ink" style={{ width: `${value * 10}%` }} />
										</div>
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
