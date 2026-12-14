"use client";

import React from "react";
import { focusTagClass } from "./focusTags";
import { ProjectCard3D } from "@/components/ProjectCard3D";
import TeamAvatar from "@/components/TeamAvatar";
import { getTestimonialImage } from "@/utils/testimonialImages";
import { getProjectImage } from "@/utils/projectHelpers";

interface Company {
	id: string;
	name: string;
	position: string;
	year: string;
	image: string;
	description: string;
	detailedDescription: string[];
	tags?: string[];
	awards?: Array<{
		name: string;
		description: string;
		images?: string;
		link?: string;
	}>;
	codeSkills: string[];
	softSkills: string[];
	team?: Array<{
		name: string;
		role: string;
		img?: string;
	}>;
}

interface RelatedProject {
	id: string;
	slug?: string;
	data: {
		title: string;
		tagline?: string;
		port_date?: string | number | Date;
		date?: string | number | Date;
		tag?: string[];
		category?: string[];
		permalink?: string;
		[key: string]: unknown;
	};
}

interface WorkDetailViewProps {
	company: Company;
	relatedProjects: RelatedProject[];
	skillDurations: Record<string, string>;
}

export const WorkDetailView: React.FC<WorkDetailViewProps> = ({
	company,
	relatedProjects,
	skillDurations,
}) => {
	const getSkillDuration = (skill: string) => {
		const s = skill.toLowerCase();
		return skillDurations[s] || skillDurations[s + "js"] || skillDurations[s + " js"] || "";
	};

	return (
		<div>
			<section className="block-mustard border-b-[1.5px] border-ink pt-28 pb-12 md:pt-32 md:pb-16">
				<div className="container mx-auto px-4">
					<div className="flex items-center justify-between border-t-[1.5px] border-ink pt-3">
						<p className="label-mono">/ Work / {company.name}</p>
						<div className="flex items-center gap-3">
							<p className="label-mono">{company.year}</p>
							<span className="size-2 bg-ink" aria-hidden="true" />
						</div>
					</div>

					<div className="mt-6">
						<a href="/work" className="key bg-cream text-ink mb-6">
							Back to work
						</a>
					</div>

					<div className="mt-2 flex flex-col items-start gap-8 md:flex-row md:items-center">
						<div className="on-paper hard bg-cream p-4 border-[1.5px] border-ink h-28 w-28 md:h-36 md:w-36 flex items-center justify-center shrink-0">
							{company.image ? (
								<img
									src={company.image}
									alt={company.name}
									className="h-full w-full object-contain"
								/>
							) : (
								<div className="font-pixel text-4xl text-ink uppercase">
									{company.name.charAt(0)}
								</div>
							)}
						</div>

						<div className="flex-1">
							<h1 className="text-4xl md:text-6xl font-bold tracking-[-0.04em] text-ink leading-[1.02]">
								{company.name}.
							</h1>
							<p className="label-mono mt-3 inline-block border-[1.5px] border-ink bg-cream px-2.5 py-1 text-ink">
								{company.position}
							</p>
							<p className="mt-4 max-w-2xl text-lg leading-snug text-ink/90">
								{company.description}
							</p>
						</div>
					</div>
				</div>
			</section>

			<div className="container mx-auto px-4 py-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
				<div className="lg:col-span-8 space-y-12">
					{company.softSkills && company.softSkills.length > 0 && (
						<section>
							<div className="flex items-center justify-between border-t-[1.5px] border-current pt-3 mb-6">
								<p className="label-mono">/ Focus areas</p>
								<span className="size-2 bg-current" aria-hidden="true" />
							</div>
							<div className="flex flex-wrap gap-2.5">
								{company.softSkills.map((skill, idx) => (
									<span
										key={idx}
										className={focusTagClass(idx)}
									>
										{skill}
									</span>
								))}
							</div>
						</section>
					)}

					{company.detailedDescription && company.detailedDescription.length > 0 && (
						<section>
							<div className="flex items-center justify-between border-t-[1.5px] border-current pt-3 mb-6">
								<p className="label-mono">/ Role &amp; architecture</p>
								<span className="size-2 bg-current" aria-hidden="true" />
							</div>
							<div className="hard divide-y divide-ink/15 bg-card text-ink dark:divide-white/10 dark:bg-[#1e1a13] dark:text-white">
								{company.detailedDescription.map((item, idx) => (
									<div
										key={idx}
										className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-[3.5rem_1fr] sm:items-baseline"
									>
										<span className="label-mono font-bold text-brand dark:text-mustard">
											{String(idx + 1).padStart(2, "0")}
										</span>
										<p className="text-base leading-relaxed text-ink/90 dark:text-white/90">{item}</p>
									</div>
								))}
							</div>
						</section>
					)}

					{company.awards && company.awards.length > 0 && (
						<section>
							<div className="flex items-center justify-between border-t-[1.5px] border-current pt-3 mb-6">
								<p className="label-mono">/ Recognition</p>
								<span className="size-2 bg-current" aria-hidden="true" />
							</div>
							<div className="space-y-4">
								{company.awards.map((award, idx) => (
									<div
										key={idx}
										className="hard flex flex-col gap-4 bg-card p-6 text-ink sm:flex-row sm:items-center sm:justify-between dark:bg-[#1e1a13] dark:text-white"
									>
										<div className="flex items-center gap-5">
											{award.images && (
												<div className="flex h-16 w-16 shrink-0 items-center justify-center border-[1.5px] border-ink/20 bg-paper p-2.5 dark:border-white/10 dark:bg-[#241f17]">
													<img
														src={award.images}
														alt={award.name}
														className="h-full w-full object-contain"
													/>
												</div>
											)}
											<div>
												<span className="font-pixel text-xs bg-mustard px-2 py-0.5 text-ink">
													HONOR
												</span>
												<h3 className="mt-1.5 text-xl font-bold tracking-[-0.02em] text-ink dark:text-white">
													{award.name}
												</h3>
												<p className="mt-1 text-sm leading-snug text-ink/80 dark:text-white/80">
													{award.description}
												</p>
											</div>
										</div>
										{award.link && (
											<a
												href={award.link.startsWith("/") ? award.link : `/${award.link}`}
												className="inline-flex min-h-[44px] shrink-0 items-center justify-center bg-ink px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand dark:bg-mustard dark:text-ink dark:hover:bg-white dark:focus-visible:outline-mustard"
											>
												Case study
											</a>
										)}
									</div>
								))}
							</div>
						</section>
					)}

					{relatedProjects.length > 0 && (
						<section>
							<div className="flex items-center justify-between border-t-[1.5px] border-current pt-3 mb-6">
								<p className="label-mono">/ Shipped at {company.name}</p>
								<div className="flex items-center gap-3">
									<p className="label-mono hidden opacity-70 sm:block">
										{relatedProjects.length} case {relatedProjects.length === 1 ? "study" : "studies"}
									</p>
									<span className="size-2 bg-current" aria-hidden="true" />
								</div>
							</div>
							<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
								{relatedProjects.map((project, index) => {
									const rawDate = project.data.port_date ?? project.data.date;
									const dateStr =
										rawDate instanceof Date
											? rawDate.toISOString()
											: rawDate !== undefined
												? String(rawDate)
												: undefined;
									return (
										<ProjectCard3D
											key={project.id}
											title={project.data.title}
											description={project.data.tagline}
											date={dateStr}
											tags={project.data.tag}
											image={getProjectImage(project.data)}
											categories={project.data.category}
											layout={index}
											href={`/portfolio/${project.data.permalink || project.slug}`}
											ctaLabel="View case study"
										/>
									);
								})}
							</div>
						</section>
					)}
				</div>

				<div className="lg:col-span-4 space-y-10">
					{company.codeSkills && company.codeSkills.length > 0 && (
						<section className="hard bg-card text-ink dark:bg-[#1e1a13] dark:text-white">
							<div className="flex items-center gap-2.5 border-b-[1.5px] border-ink bg-cream px-4 py-3 dark:border-white/10 dark:bg-[#241f17]">
								<span className="size-2.5 shrink-0 bg-tomato" aria-hidden="true" />
								<h2 className="font-pixel text-xs leading-none uppercase tracking-wider text-ink dark:text-white">
									STACK &amp; DURATION
								</h2>
							</div>
							<dl className="divide-y divide-ink/15 px-4 py-1 dark:divide-white/10">
								{company.codeSkills.map((skill, idx) => {
									const duration = getSkillDuration(skill);
									return (
										<div
											key={idx}
											className="flex items-baseline justify-between gap-4 py-2.5"
										>
											<dt className="font-sans text-sm font-semibold text-ink dark:text-white">
												{skill}
											</dt>
											<dd className="font-mono text-xs font-semibold text-brand tabular-nums dark:text-mustard">
												{duration || "Active"}
											</dd>
										</div>
									);
								})}
							</dl>
						</section>
					)}

					{company.team && company.team.length > 0 && (
						<section className="hard bg-card text-ink dark:bg-[#1e1a13] dark:text-white">
							<div className="flex items-center gap-2.5 border-b-[1.5px] border-ink bg-cream px-4 py-3 dark:border-white/10 dark:bg-[#241f17]">
								<span className="size-2.5 shrink-0 bg-mint border border-ink/40 dark:border-transparent" aria-hidden="true" />
								<h2 className="font-pixel text-xs leading-none uppercase tracking-wider text-ink dark:text-white">
									TEAM ROSTER
								</h2>
							</div>
							<ul className="divide-y divide-ink/15 p-4 dark:divide-white/10">
								{company.team.map((member, idx) => (
									<li
										key={idx}
										className="flex items-center gap-3.5 py-2.5 first:pt-0 last:pb-0"
									>
										<div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden border-[1.5px] border-ink/20 bg-paper dark:border-white/10 dark:bg-[#2b251c]">
											{member.img ? (
												<img
													src={getTestimonialImage(member.img)}
													alt={member.name}
													className="h-full w-full object-cover"
												/>
											) : (
												<TeamAvatar name={member.name} size={44} />
											)}
										</div>
										<div className="min-w-0 flex-1">
											<div className="truncate font-sans text-sm font-bold text-ink dark:text-white">
												{member.name}
											</div>
											<div className="label-mono truncate text-[10px]! text-muted-foreground dark:text-white/75">
												{member.role}
											</div>
										</div>
									</li>
								))}
							</ul>
						</section>
					)}
				</div>
			</div>
		</div>
	);
};
