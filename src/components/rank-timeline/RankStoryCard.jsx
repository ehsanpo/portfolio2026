import { calculateDurationYears } from "./constants";

const BADGE_STYLES = {
	Frontend: "bg-mint text-ink dark:bg-mint/20 dark:text-mint",
	Backend: "bg-mustard text-ink dark:bg-mustard/20 dark:text-mustard",
	Database: "bg-ink/10 text-ink dark:bg-white/15 dark:text-paper",
	DevOps: "bg-cobalt text-ink dark:bg-cobalt/20 dark:text-cobalt",
	Apps: "bg-ink/10 text-ink dark:bg-white/15 dark:text-paper",
	Design: "bg-blush text-ink dark:bg-blush/20 dark:text-blush",
};

const DEFAULT_BADGE = "bg-ink/10 text-ink dark:bg-white/15 dark:text-paper";

export const RankStoryCard = ({ card, isSelected, onSelect }) => {
	const handleKeyDown = (event) => {
		if (event.target !== event.currentTarget) return;
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			onSelect();
		}
	};

	return (
		<article
			data-year={card.year}
			tabIndex={0}
			aria-current={isSelected ? "true" : undefined}
			aria-label={`Year ${card.year}, ${card.totalActive} active stack tools`}
			onClick={onSelect}
			onKeyDown={handleKeyDown}
			className={`relative w-[84vw] max-w-[min(100%,440px)] sm:w-[400px] md:w-[430px] flex-shrink-0 snap-center flex flex-col justify-between text-ink dark:text-white p-5 sm:p-6 cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink dark:focus-visible:outline-mustard ${
				isSelected
					? "bg-[#fff8e9] dark:bg-[#201c15]"
					: "bg-paper hover:bg-[#f8f5ec] dark:bg-[#17140f] dark:hover:bg-[#252017]"
			}`}
		>
			{isSelected && (
				<span
					className="absolute inset-x-0 top-0 h-1 bg-[#946300] dark:bg-mustard"
					aria-hidden="true"
				/>
			)}

			<div>
				<div className="flex items-start justify-between gap-3 pb-4 mb-5">
					<div>
						<span
							className={`label-mono block ${
								isSelected ? "text-[#795100] dark:text-mustard" : "text-muted-foreground"
							}`}
						>
							{isSelected ? "ACTIVE ERA" : "ARCHIVE ERA"}
						</span>
						<h3 className="mt-1 font-pixel text-4xl sm:text-5xl font-bold tracking-tight">
							{card.year}
						</h3>
					</div>

					<span
						className={`px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
							isSelected
								? "bg-mustard text-ink"
								: "bg-ink/10 dark:bg-white/10"
						}`}
					>
						{card.totalActive} tools
					</span>
				</div>

				<div className="mb-5">
					<div className="label-mono text-muted-foreground mb-3 flex items-center gap-2">
						<span
							className="size-2 shrink-0 bg-tomato"
							aria-hidden="true"
						/>
						<span>Top 5 Focus Technologies</span>
					</div>

					<div className="bg-ink/[0.04] divide-y divide-ink/10 dark:bg-white/[0.04] dark:divide-white/10">
						{card.top5.map((tool) => {
							const badgeStyle =
								BADGE_STYLES[tool.category] || DEFAULT_BADGE;
							return (
								<button
									type="button"
									key={tool.name}
									data-tooltip-id="story-card-tooltip"
									onClick={(event) => event.stopPropagation()}
									data-tooltip-content={`${tool.name} • Active: ${tool.duration} (${calculateDurationYears(tool.duration)}) • ${tool.category}`}
									className="ranktimeline-tooltip-trigger flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2.5 text-left transition-colors hover:bg-ink/[0.06] dark:hover:bg-white/[0.08] motion-reduce:transition-none"
								>
									<span className="flex min-w-0 items-center gap-3">
										{tool.icon && (
											<img
												src={tool.icon}
												alt=""
												className="w-5 h-5 flex-shrink-0 object-contain"
											/>
										)}
										<span className="font-semibold text-sm [overflow-wrap:anywhere]">
											{tool.name}
										</span>
									</span>
									<span
										className={`px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider flex-shrink-0 ${badgeStyle}`}
									>
										{tool.category}
									</span>
								</button>
							);
						})}
					</div>
				</div>
			</div>

			<div className="pt-4 mt-1">
				<div className="mb-2.5 flex items-center justify-between">
					<span className="label-mono text-muted-foreground">Other Active Tools</span>
					<span className="bg-ink/10 dark:bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold">
						{card.supporting.length}
					</span>
				</div>

				<div className="ranktimeline-icons-drawer flex flex-wrap gap-1.5 max-h-[132px] overflow-y-auto p-2.5 bg-ink/[0.04] dark:bg-white/[0.04]">
					{card.supporting.map((tool) => (
						<button
							type="button"
							key={tool.name}
							aria-label={tool.name}
							data-tooltip-id="story-card-tooltip"
							onClick={(event) => event.stopPropagation()}
							data-tooltip-content={`${tool.name} (${tool.duration}) • ${tool.category}`}
							className="ranktimeline-tooltip-trigger size-8 pointer-coarse:size-11 bg-ink/[0.08] dark:bg-white/[0.07] hover:bg-mustard/25 flex items-center justify-center transition-colors motion-reduce:transition-none flex-shrink-0"
						>
							{tool.icon ? (
								<img
									src={tool.icon}
									alt=""
									className="w-5 h-5 object-contain"
								/>
							) : (
								<span className="font-mono text-[10px] font-bold">
									{tool.name.slice(0, 2).toUpperCase()}
								</span>
							)}
						</button>
					))}
				</div>
			</div>
		</article>
	);
};

export default RankStoryCard;
