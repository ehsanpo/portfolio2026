import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";

export interface TokenUsageDailyPoint {
	date: string;
	inputTokens: number;
	outputTokens: number;
	requests: number;
}

export interface TokenUsageModelRow {
	model: string;
	provider: string;
	requests: number;
	inputTokens: number;
	outputTokens: number;
	sharePercent: number;
}

export interface TokenUsageWindow {
	availableDays: number;
	activeDays: number;
	dateRange: { start: string; end: string };
	totalInputTokens: number;
	totalOutputTokens: number;
	totalCachedTokens: number;
	totalRequests: number;
	dailySeries: TokenUsageDailyPoint[];
	topModels: TokenUsageModelRow[];
}

export interface TokenUsageData {
	generatedAt?: string;
	anchorDate?: string;
	"30d": TokenUsageWindow;
	"60d": TokenUsageWindow;
}

const periods = [
	{ key: "30d", label: "Last 30 Days", days: 30 },
	{ key: "60d", label: "Last 60 Days", days: 60 },
] as const;

const fullNumber = new Intl.NumberFormat("en-US");
const compactNumber = new Intl.NumberFormat("en-US", {
	notation: "compact",
	maximumFractionDigits: 2,
});
const percent = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const shortDate = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "short",
	timeZone: "UTC",
});
const fullDate = new Intl.DateTimeFormat("en-GB", {
	day: "numeric",
	month: "long",
	year: "numeric",
	timeZone: "UTC",
});
const focusStyle =
	"focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mustard";
const dayMs = 86_400_000;

type Period = (typeof periods)[number];
type MetricFormat = "count" | "percent";

export default function TokenUsageStats({ data }: { data: TokenUsageData }) {
	const [period, setPeriod] = useState<Period>(periods[0]);
	const layoutId = useId();
	const chartRef = useRef<HTMLDivElement>(null);
	const isInView = useInView(chartRef, { once: true });
	const reducedMotion = useReducedMotion();
	const shouldAnimate = isInView && reducedMotion === false;
	const usage = data[period.key];
	const cacheRatio =
		usage.totalInputTokens > 0 ? (usage.totalCachedTokens / usage.totalInputTokens) * 100 : null;

	return (
		<div
			ref={chartRef}
			className="bg-card text-ink dark:bg-[#17140f] dark:text-white border border-ink/10 dark:border-white/10 p-4 sm:p-6 lg:p-8 transition-colors"
			style={{ borderRadius: "var(--radius)" }}
		>
			<div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
				<div
					role="group"
					aria-label="Token usage period"
					className="grid w-full grid-cols-2 gap-1 bg-ink/10 dark:bg-[#2b261d] p-1 sm:w-auto"
				>
					{periods.map((option) => {
						const selected = period.key === option.key;

						return (
							<button
								key={option.key}
								type="button"
								aria-pressed={selected}
								onClick={() => setPeriod(option)}
								className={`relative isolate min-h-11 cursor-pointer px-2 py-2 text-sm font-semibold sm:px-4 ${focusStyle} ${
									selected
										? "text-ink font-bold"
										: "text-ink/75 hover:bg-ink/5 dark:text-white/80 dark:hover:bg-[#413a2e]"
								}`}
							>
								{selected ? (
									<motion.span
										aria-hidden="true"
										layoutId={reducedMotion === false ? layoutId : undefined}
										transition={{ duration: 0.16, ease: "easeOut" }}
										className="absolute inset-0 -z-10 bg-mustard"
									/>
								) : null}
								{option.label}
							</button>
						);
					})}
				</div>
				<p aria-live="polite" className="text-sm text-ink/70 dark:text-[#b0a795]">
					{formatDate(usage.dateRange.start)} to {formatDate(usage.dateRange.end, fullDate)}
					<span className="block sm:inline">
						{" "}
						· {usage.availableDays} of {period.days} days recorded · {usage.activeDays} active
					</span>
				</p>
			</div>

			<dl className="mt-6 grid grid-cols-2 gap-2 lg:grid-cols-4">
				<Metric
					label="Total Input Tokens"
					value={usage.totalInputTokens}
					shouldAnimate={shouldAnimate}
				/>
				<Metric
					label="Total Output Tokens"
					value={usage.totalOutputTokens}
					shouldAnimate={shouldAnimate}
				/>
				<Metric label="Total Requests" value={usage.totalRequests} shouldAnimate={shouldAnimate} />
				<Metric
					label="Cached input share"
					value={cacheRatio}
					format="percent"
					shouldAnimate={shouldAnimate}
				/>
			</dl>

			<DailyActivity
				key={period.key}
				series={usage.dailySeries}
				start={usage.dateRange.start}
				end={usage.dateRange.end}
				days={period.days}
				shouldAnimate={shouldAnimate}
			/>
			<TopModels
				key={`models-${period.key}`}
				rows={usage.topModels}
				shouldAnimate={shouldAnimate}
			/>
		</div>
	);
}

function Metric({
	label,
	value,
	format = "count",
	shouldAnimate,
}: {
	label: string;
	value: number | null;
	format?: MetricFormat;
	shouldAnimate: boolean;
}) {
	const animated = useAnimatedMetric(value, shouldAnimate);
	const exact = value === null ? "No input tokens" : formatMetric(value, format, false);

	return (
		<div className="min-w-0 bg-white/70 dark:bg-[#1e1a13] p-3 sm:p-4 lg:p-5 border border-ink/5 dark:border-white/5 transition-colors">
			<dt className="text-xs font-medium text-ink/70 dark:text-[#b0a795] sm:text-sm">{label}</dt>
			<dd className="mt-2" title={exact}>
				<span
					aria-hidden="true"
					className="font-pixel block text-[clamp(1.125rem,3.8vw,3rem)] leading-none tabular-nums text-ink dark:text-white"
				>
					{animated === null ? "–" : formatMetric(animated, format, true)}
				</span>
				<span className="mt-2 block text-xs break-words text-ink/70 dark:text-[#b0a795] tabular-nums">
					{format === "percent" && value !== null ? `${exact} of input tokens` : exact}
				</span>
			</dd>
		</div>
	);
}

function DailyActivity({
	series,
	start,
	end,
	days,
	shouldAnimate,
}: {
	series: TokenUsageDailyPoint[];
	start: string;
	end: string;
	days: number;
	shouldAnimate: boolean;
}) {
	const titleId = useId();
	const latestDate = series.at(-1)?.date ?? "";
	const [selectedDate, setSelectedDate] = useState(latestDate);
	const [previewDate, setPreviewDate] = useState<string | null>(null);
	const [focusedDate, setFocusedDate] = useState<string | null>(null);
	const active = series.find(({ date }) => date === (previewDate ?? focusedDate ?? selectedDate));
	const maximum = Math.max(0, ...series.map((point) => point.inputTokens + point.outputTokens));

	function handleBarKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
		if (event.key === "Escape") {
			setPreviewDate(null);
			setFocusedDate(null);
			return;
		}

		let next = index;
		if (event.key === "ArrowLeft") next = Math.max(0, index - 1);
		else if (event.key === "ArrowRight") next = Math.min(series.length - 1, index + 1);
		else if (event.key === "Home") next = 0;
		else if (event.key === "End") next = series.length - 1;
		else return;

		event.preventDefault();
		setPreviewDate(null);
		event.currentTarget.parentElement?.querySelectorAll("button").item(next)?.focus();
	}

	return (
		<figure aria-labelledby={titleId} className="mt-10 min-w-0">
			<figcaption id={titleId} className="text-xl font-bold text-ink dark:text-white">
				Daily token volume
			</figcaption>
			{series.length === 0 ? (
				<p className="mt-2 text-sm text-ink/70 dark:text-[#b0a795]">No daily token records in this period.</p>
			) : (
				<>
					<div className="mt-3 grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-4">
						<div className="min-w-0 justify-self-start bg-white/70 dark:bg-[#1e1a13] px-3 py-2 font-mono text-xs leading-relaxed text-ink dark:text-white border border-ink/5 dark:border-white/5 transition-colors">
							{active ? (
								<>
									<time dateTime={active.date} className="font-semibold text-ink dark:text-mustard">
										{formatDate(active.date, fullDate)}
									</time>
									<p className="flex flex-wrap gap-x-3 text-ink/80 dark:text-white/80">
										<span>{fullNumber.format(active.inputTokens)} input</span>
										<span>{fullNumber.format(active.outputTokens)} output</span>
									</p>
								</>
							) : null}
						</div>
						<label className="relative flex min-w-0 items-center gap-2 text-xs text-ink/70 dark:text-[#b0a795]">
							<span>Inspect day</span>
							<select
								value={selectedDate}
								onChange={(event) => {
									setPreviewDate(null);
									setSelectedDate(event.currentTarget.value);
								}}
								className={`min-h-11 max-w-full cursor-pointer bg-white dark:bg-[#2b261d] px-2 text-sm text-ink dark:text-white border border-ink/20 dark:border-white/10 ${focusStyle}`}
							>
								{series.map(({ date }) => (
									<option key={date} value={date} className="bg-white text-ink dark:bg-[#2b261d] dark:text-white">
										{formatDate(date)}
									</option>
								))}
							</select>
						</label>
					</div>
					<div className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-stretch gap-x-2 sm:gap-x-4">
						<div
							aria-hidden="true"
							className="flex flex-col justify-between font-mono text-xs text-ink/70 dark:text-[#b0a795] tabular-nums"
						>
							<span>{compactNumber.format(maximum)}</span>
							<span>0</span>
						</div>
						<div
							className="relative grid h-24 min-w-0 grid-rows-1 gap-px border-b border-ink/20 dark:border-[#62594a] sm:h-32"
							style={{ gridTemplateColumns: `repeat(${days}, minmax(0, 1fr))` }}
							onPointerLeave={() => setPreviewDate(null)}
						>
							{series.map((point, index) => {
								const column = (Date.parse(point.date) - Date.parse(start)) / dayMs + 1;
								const height =
									maximum === 0 ? 0 : ((point.inputTokens + point.outputTokens) / maximum) * 100;
								const current = point.date === active?.date;
								const label = `${formatDate(point.date, fullDate)}: ${fullNumber.format(point.inputTokens)} input tokens, ${fullNumber.format(point.outputTokens)} output tokens`;

								return (
									<button
										key={point.date}
										type="button"
										aria-label={label}
										tabIndex={point.date === (focusedDate ?? selectedDate) ? 0 : -1}
										className={`relative flex min-w-0 cursor-pointer items-end ${focusStyle} focus-visible:outline-offset-0 ${current ? "bg-ink/10 dark:bg-[#2b261d]" : ""}`}
										style={{ gridColumn: column, gridRow: 1 }}
										onPointerEnter={(event) => {
											if (event.pointerType === "mouse") setPreviewDate(point.date);
										}}
										onPointerLeave={() => setPreviewDate(null)}
										onFocus={() => setFocusedDate(point.date)}
										onBlur={() => setFocusedDate(null)}
										onClick={() => setSelectedDate(point.date)}
										onKeyDown={(event) => handleBarKey(event, index)}
									>
										<motion.span
											aria-hidden="true"
											initial={false}
											animate={{ scaleY: shouldAnimate ? [0, 1] : 1 }}
											transition={{ duration: shouldAnimate ? 0.4 : 0, ease: "easeOut" }}
											className={`w-full origin-bottom ${current ? "bg-ink dark:bg-mustard" : "bg-ink/30 dark:bg-[#a79b83]"}`}
											style={{ height: `${height}%` }}
										/>
									</button>
								);
							})}
						</div>
						<div className="col-start-2 mt-2 flex justify-between gap-2 font-mono text-xs text-ink/70 dark:text-[#b0a795]">
							<time dateTime={start}>{formatDate(start)}</time>
							<time dateTime={end}>{formatDate(end)}</time>
						</div>
					</div>
					<p className="mt-2 text-xs text-ink/70 dark:text-[#b0a795]">
						Input plus output tokens. Gaps mark days without records.
					</p>
				</>
			)}
		</figure>
	);
}

function TopModels({
	rows,
	shouldAnimate,
}: {
	rows: TokenUsageModelRow[];
	shouldAnimate: boolean;
}) {
	// Top 5 models only
	const top5Rows = rows.slice(0, 5);

	return (
		<div className="mt-8 grid gap-4 lg:grid-cols-[minmax(12rem,1fr)_minmax(0,3fr)] lg:gap-8">
			<div>
				<h3 className="text-xl font-bold text-ink dark:text-white">Top Models</h3>
				<p className="mt-1 max-w-64 text-sm leading-snug text-ink/70 dark:text-[#b0a795]">
					Top 5 models ranked by total tokens. Bars show each model’s request share.
				</p>
			</div>
			{top5Rows.length === 0 ? (
				<p className="text-sm text-ink/70 dark:text-[#b0a795]">No model activity in this period.</p>
			) : (
				<ol className="grid min-w-0 gap-1.5" role="list">
					{top5Rows.map((row, index) => (
						<li
							key={`${row.model}|${row.provider}`}
							className="bg-white/70 dark:bg-[#1e1a13] px-3 py-2 sm:px-4 border border-ink/5 dark:border-white/5 transition-colors"
						>
							<div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
								{/* Left: Index + Model name + Provider tag */}
								<div className="flex items-center gap-2 min-w-0 flex-1">
									<span
										aria-hidden="true"
										className="font-mono text-xs text-ink/50 dark:text-[#b0a795] w-5 shrink-0"
									>
										{String(index + 1).padStart(2, "0")}
									</span>
									<span className="font-semibold text-sm text-ink dark:text-white truncate">
										{row.model}
									</span>
									<span className="hidden sm:inline-block bg-ink/10 dark:bg-[#2b261d] px-1.5 py-0.5 font-mono text-[10px] text-ink/80 dark:text-[#b0a795] shrink-0">
										{row.provider}
									</span>
								</div>

								{/* Right: Tokens + Share % + Slim Horizontal Bar */}
								<div className="flex items-center gap-3 shrink-0 ml-7 sm:ml-0">
									<div className="font-mono text-xs text-ink/70 dark:text-[#b0a795] tabular-nums whitespace-nowrap">
										<span className="hidden md:inline">
											{compactNumber.format(row.inputTokens + row.outputTokens)} tok ·{" "}
										</span>
										<span className="text-ink font-semibold dark:text-white">
											{percent.format(row.sharePercent)}%
										</span>
									</div>
									<div
										aria-hidden="true"
										className="w-20 sm:w-28 h-1.5 bg-ink/10 dark:bg-[#413a2e] overflow-hidden"
									>
										<motion.div
											initial={false}
											animate={{ scaleX: shouldAnimate ? [0, 1] : 1 }}
											transition={{ duration: shouldAnimate ? 0.45 : 0, ease: "easeOut" }}
											className="h-full origin-left bg-ink dark:bg-mustard"
											style={{ width: `${Math.min(100, Math.max(0, row.sharePercent))}%` }}
										/>
									</div>
								</div>
							</div>
						</li>
					))}
				</ol>
			)}
		</div>
	);
}

function useAnimatedMetric(value: number | null, shouldAnimate: boolean) {
	const [animated, setAnimated] = useState(value);
	const lastValue = useRef(0);

	useEffect(() => {
		if (!shouldAnimate || value === null) return;

		const animation = animate(lastValue.current, value, {
			duration: 0.55,
			ease: "easeOut",
			onUpdate: (current) => {
				lastValue.current = current;
				setAnimated(current);
			},
		});

		return () => animation.stop();
	}, [shouldAnimate, value]);

	return shouldAnimate && value !== null ? animated : value;
}

function formatDate(date: string, formatter = shortDate) {
	return formatter.format(new Date(date));
}

function formatMetric(value: number, format: MetricFormat, compact: boolean) {
	if (format === "percent") return `${percent.format(value)}%`;
	return (compact ? compactNumber : fullNumber).format(Math.round(value));
}
