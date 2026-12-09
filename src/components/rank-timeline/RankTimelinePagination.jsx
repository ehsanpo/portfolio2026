import { useMemo } from "react";
import { getPaginationItems } from "./constants";

export const RankTimelinePagination = ({
	activeYear,
	years,
	onSelectYear,
	onPrev,
	onNext,
	startYear,
	endYear,
}) => {
	const paginationItems = useMemo(
		() => getPaginationItems(activeYear, years),
		[activeYear, years]
	);

	return (
		<div className="flex items-center justify-center w-full mb-6">
			<nav
				aria-label="Timeline Pagination"
				className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 bg-[var(--timeline-control)] p-1.5 text-[var(--timeline-control-text)]"
			>
				{/* Previous Button */}
				<button
					type="button"
					onClick={onPrev}
					disabled={activeYear === startYear}
					aria-label="Previous year"
					className="ranktimeline-page inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 font-mono text-xs font-semibold uppercase tracking-wider"
				>
					<svg
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						strokeLinecap="square"
						strokeLinejoin="miter"
						aria-hidden="true"
					>
						<polyline points="15 18 9 12 15 6"></polyline>
					</svg>
					<span className="hidden sm:inline">Prev</span>
				</button>

				{/* Page Number Buttons */}
				{paginationItems.map((item) => {
					if (typeof item === "string" && item.startsWith("ellipsis")) {
						return (
							<span
								key={item}
								aria-hidden="true"
								className="w-7 min-h-[44px] flex items-center justify-center font-mono text-xs font-bold text-muted-foreground select-none"
							>
								...
							</span>
						);
					}

					const year = item;
					const isSelected = activeYear === year;
					return (
						<button
							key={year}
							type="button"
							onClick={() => onSelectYear(year)}
							aria-current={isSelected ? "page" : undefined}
							className="ranktimeline-page min-h-[44px] min-w-[44px] px-2.5 font-mono text-xs font-semibold"
						>
							{year}
						</button>
					);
				})}

				{/* Next Button */}
				<button
					type="button"
					onClick={onNext}
					disabled={activeYear === endYear}
					aria-label="Next year"
					className="ranktimeline-page inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 px-3 font-mono text-xs font-semibold uppercase tracking-wider"
				>
					<span className="hidden sm:inline">Next</span>
					<svg
						width="14"
						height="14"
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						strokeWidth="2.5"
						strokeLinecap="square"
						strokeLinejoin="miter"
						aria-hidden="true"
					>
						<polyline points="9 18 15 12 9 6"></polyline>
					</svg>
				</button>
			</nav>
		</div>
	);
};

export default RankTimelinePagination;
