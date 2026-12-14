import { useId, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import { hubActionButton, hubPath } from "./SkillActions";

export interface EcosystemSkill {
	slug: string;
	title: string;
	description: string;
	category: string;
	tags: string[];
	cover?: { src: string; width: number; height: number };
}

export default function AiSkillsFilterGrid({ skills }: { skills: EcosystemSkill[] }) {
	const searchId = useId();
	const categoryId = useId();
	const [query, setQuery] = useState("");
	const [category, setCategory] = useState("");
	const categories = [...new Set(skills.map((skill) => skill.category))];
	const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
	const results = skills.filter((skill) => {
		const searchText = [skill.title, skill.slug, skill.description, skill.category, ...skill.tags]
			.join(" ")
			.toLowerCase();
		return (
			(!category || category === skill.category) && terms.every((term) => searchText.includes(term))
		);
	});
	const hasActiveFilters = Boolean(query.trim() || category);

	return (
		<>
			<div className="bg-card border-ink dark:border-paper/40 mt-7 border-[1.5px] p-4 shadow-[4px_4px_0_var(--card-shadow)] md:p-5">
				<div className="grid gap-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)_auto] md:items-end">
					<div>
						<label className="label-mono mb-1.5 block" htmlFor={searchId}>
							Search skills
						</label>
						<div className="relative">
							<Search
								className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
								aria-hidden="true"
							/>
							<input
								id={searchId}
								className="bg-background min-h-11 w-full border-[1.5px] border-current py-2 pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
								type="search"
								placeholder="Filter by name, tag, or topic..."
								value={query}
								onChange={(event) => setQuery(event.target.value)}
							/>
						</div>
					</div>
					<div>
						<label className="label-mono mb-1.5 block" htmlFor={categoryId}>
							Category
						</label>
						<select
							id={categoryId}
							className="bg-background min-h-11 w-full border-[1.5px] border-current px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
							value={category}
							onChange={(event) => setCategory(event.target.value)}
						>
							<option value="">All categories ({skills.length})</option>
							{categories.map((name) => (
								<option key={name} value={name}>
									{name}
								</option>
							))}
						</select>
					</div>
					<div className="flex items-center justify-between gap-3 md:justify-end">
						<p className="font-mono text-xs font-semibold uppercase" role="status">
							{results.length} / {skills.length}
						</p>
						{hasActiveFilters ? (
							<button
								type="button"
								className={hubActionButton}
								onClick={() => {
									setQuery("");
									setCategory("");
									document.getElementById(searchId)?.focus();
								}}
							>
								<X className="size-3.5 shrink-0" aria-hidden="true" />
								<span>Reset</span>
							</button>
						) : null}
					</div>
				</div>

				<div className="border-border mt-4 flex flex-wrap gap-2 border-t pt-4" role="group" aria-label="Quick category filter">
					<button
						type="button"
						aria-pressed={category === ""}
						onClick={() => setCategory("")}
						className={`min-h-9 cursor-pointer border-[1.5px] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
							category === ""
								? "border-ink bg-ink text-paper dark:border-mustard dark:bg-mustard dark:text-ink"
								: "border-current bg-transparent hover:bg-mustard hover:text-ink hover:border-ink"
						}`}
					>
						All
					</button>
					{categories.map((name) => {
						const active = category === name;
						return (
							<button
								key={name}
								type="button"
								aria-pressed={active}
								onClick={() => setCategory(active ? "" : name)}
								className={`min-h-9 cursor-pointer border-[1.5px] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
									active
										? "border-ink bg-ink text-paper dark:border-mustard dark:bg-mustard dark:text-ink"
										: "border-current bg-transparent hover:bg-mustard hover:text-ink hover:border-ink"
								}`}
							>
								{name}
							</button>
						);
					})}
				</div>
			</div>

			{results.length > 0 ? (
				<ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3" role="list">
					{results.map((skill) => (
						<SkillResult key={skill.slug} skill={skill} />
					))}
				</ul>
			) : (
				<div className="bg-card border-ink dark:border-paper/40 mt-8 border-[1.5px] p-6 shadow-[4px_4px_0_var(--card-shadow)]">
					<p className="text-base font-semibold">No skills match your filter.</p>
					<p className="text-muted-foreground mt-1 text-sm">
						Try a shorter search term or switch back to all categories.
					</p>
					<button
						type="button"
						className={`${hubActionButton} mt-4`}
						onClick={() => {
							setQuery("");
							setCategory("");
							document.getElementById(searchId)?.focus();
						}}
					>
						Clear filters
					</button>
				</div>
			)}
		</>
	);
}

function SkillResult({ skill }: { skill: EcosystemSkill }) {
	const visibleTags = skill.tags.slice(0, 3);
	return (
		<li className="bg-card border-ink dark:border-paper/40 group flex min-w-0 flex-col border-[1.5px] shadow-[4px_4px_0_var(--card-shadow)] transition-transform duration-150 motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5">
			<div className="border-border flex items-center justify-between gap-2 border-b-[1.5px] px-4 py-2.5">
				<span className="border-ink bg-mustard text-ink label-mono inline-block border px-2 py-0.5 text-[10px]!">
					{skill.category}
				</span>
				<span className="text-muted-foreground truncate font-mono text-[11px]">{skill.slug}</span>
			</div>
			{skill.cover ? (
				<img
					src={skill.cover.src}
					alt=""
					width={skill.cover.width}
					height={skill.cover.height}
					loading="lazy"
					decoding="async"
					className="border-border h-44 w-full border-b-[1.5px] object-cover"
				/>
			) : null}
			<div className="flex flex-1 flex-col p-5">
				<h3 className="text-xl font-bold tracking-[-0.02em] [overflow-wrap:anywhere]">
					<a
						className="group/link inline-flex items-start gap-1.5 no-underline hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
						href={hubPath(`ai-skills/${skill.slug}`)}
					>
						<span>{skill.title}</span>
						<ArrowUpRight
							className="mt-1 size-4 shrink-0 opacity-70 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
							aria-hidden="true"
						/>
					</a>
				</h3>
				<p className="text-muted-foreground mt-2 line-clamp-3 text-sm leading-relaxed">
					{skill.description}
				</p>
				{visibleTags.length > 0 ? (
					<ul className="mt-4 flex flex-wrap gap-1.5" role="list">
						{visibleTags.map((tag) => (
							<li
								key={tag}
								className="border-border bg-muted/50 border px-2 py-0.5 font-mono text-[11px]"
							>
								{tag}
							</li>
						))}
					</ul>
				) : null}
			</div>
		</li>
	);
}
