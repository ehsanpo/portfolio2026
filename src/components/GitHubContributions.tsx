import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ActivityGrid } from "./motion-brew/ActivityGrid";
import type { ActivityStat } from "./motion-brew/ActivityGrid";

const DAY = 86_400_000;
const FIRST_YEAR = 2018;
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

type Period = "last" | `${number}`;
interface ContributionDay {
	date: number;
	count: number;
}
interface Ledger {
	data: number[];
	endDate: number;
	stats: ActivityStat[];
}
interface GitHubContributionsProps {
	username?: string;
	defaultYear?: number;
	className?: string;
}
interface DisplayedLedger {
	username: string;
	period: Period;
	ledger: Ledger;
}

type RequestState = { key: string; error: string | null; displayed: DisplayedLedger | null };

function isDailyRecord(value: unknown): value is { date: string; count: number } {
	return (
		typeof value === "object" &&
		value !== null &&
		"date" in value &&
		typeof value.date === "string" &&
		/^\d{4}-\d{2}-\d{2}$/.test(value.date) &&
		"count" in value &&
		typeof value.count === "number" &&
		Number.isSafeInteger(value.count) &&
		value.count >= 0
	);
}

async function fetchDays(
	username: string,
	period: Period,
	signal: AbortSignal
): Promise<ContributionDay[]> {
	const response = await fetch(
		`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=${period}`,
		{ signal }
	);
	if (!response.ok) throw new Error(`GitHub activity service returned HTTP ${response.status}.`);
	const body: unknown = await response.json();
	if (
		typeof body !== "object" ||
		body === null ||
		!("contributions" in body) ||
		!Array.isArray(body.contributions) ||
		!body.contributions.every(isDailyRecord)
	) {
		throw new Error("GitHub activity service returned an unexpected response.");
	}
	const days = body.contributions.map(({ date, count }) => ({
		date: Date.parse(`${date}T00:00:00Z`),
		count,
	}));
	if (days.some(({ date }) => !Number.isFinite(date)))
		throw new Error("GitHub activity service returned an invalid date.");
	return days;
}

function dateWindow(days: ContributionDay[], start: number, end: number) {
	const counts = new Map(days.map(({ date, count }) => [date, count]));
	return Array.from({ length: Math.floor((end - start) / DAY) + 1 }, (_, i) =>
		counts.get(start + i * DAY)
	);
}

function currentStreak(days: ContributionDay[], today: number) {
	const counts = new Map(days.map(({ date, count }) => [date, count]));
	let date = today;
	if (!counts.get(date)) date -= DAY;
	if (!counts.has(date)) return null;
	let streak = 0;
	while ((counts.get(date) ?? 0) > 0) {
		streak++;
		date -= DAY;
	}
	return streak;
}

async function loadLedger(username: string, period: Period, signal: AbortSignal): Promise<Ledger> {
	const today = Math.floor(Date.now() / DAY) * DAY;
	const startDate = period === "last" ? today - 364 * DAY : Date.UTC(Number(period), 0, 1);
	const endDate = period === "last" ? today : Math.min(today, Date.UTC(Number(period), 11, 31));
	const selectedRequest = fetchDays(username, period, signal);
	const rollingRequest =
		period === "last" ? selectedRequest : fetchDays(username, "last", signal).catch(() => null);
	const [selected, rolling] = await Promise.all([selectedRequest, rollingRequest]);
	const window = dateWindow(selected, startDate, endDate);
	if (!window.length || window.some((count) => count === undefined)) {
		throw new Error("GitHub activity service returned an incomplete calendar.");
	}
	let total = 0;
	let activeDays = 0;
	let longest = 0;
	let run = 0;
	let peak = 0;
	let peakDate: number | null = null;
	const data = window.map((count, i) => {
		const value = count ?? 0;
		total += value;
		if (value > 0) activeDays++;
		run = value > 0 ? run + 1 : 0;
		longest = Math.max(longest, run);
		if (value > peak) {
			peak = value;
			peakDate = startDate + i * DAY;
		}
		return value;
	});
	const current = rolling ? currentStreak(rolling, today) : null;
	return {
		data,
		endDate,
		stats: [
			{ label: "Total contributions", value: total },
			{ label: "Longest streak", value: longest, suffix: longest === 1 ? "day" : "days" },
			{
				label: "Current streak",
				value: current,
				suffix: current === 1 ? "day" : "days",
				note: period === "last" ? undefined : "As of today",
			},
			{ label: "Active days", value: activeDays },
			{
				label: "Peak day",
				value: peak,
				note: peakDate === null ? "No active days" : dateFormat.format(peakDate),
			},
		],
	};
}

export default function GitHubContributions({
	username = "ehsanpo",
	defaultYear,
	className,
}: GitHubContributionsProps) {
	const selectId = useId();
	const periodSelect = useRef<HTMLSelectElement>(null);
	const currentYear = new Date().getUTCFullYear();
	const [period, setPeriod] = useState<Period>(
		defaultYear && defaultYear >= FIRST_YEAR && defaultYear <= currentYear
			? `${defaultYear}`
			: "last"
	);
	const [attempt, setAttempt] = useState(0);
	const [state, setState] = useState<RequestState | null>(null);
	const key = `${username}:${period}:${attempt}`;
	const response = state?.key === key ? state : null;
	const displayed = state?.displayed?.username === username ? state.displayed : null;
	const displayedPeriod = displayed?.period === "last" ? "last 365 days" : displayed?.period;
	const years = Array.from({ length: currentYear - FIRST_YEAR + 1 }, (_, i) => currentYear - i);

	useEffect(() => {
		const controller = new AbortController();
		const fail = (error: string) => {
			setState((previous) => ({ key, error, displayed: previous?.displayed ?? null }));
		};
		const timeout = window.setTimeout(() => {
			controller.abort();
			fail("The GitHub activity service took too long to respond.");
		}, 12_000);
		void loadLedger(username, period, controller.signal)
			.then(
				(ledger) => {
					if (!controller.signal.aborted) {
						setState({ key, error: null, displayed: { username, period, ledger } });
					}
				},
				(error: unknown) => {
					if (controller.signal.aborted) return;
					fail(error instanceof Error ? error.message : "The GitHub activity service could not be reached.");
				}
			)
			.finally(() => window.clearTimeout(timeout));
		return () => {
			controller.abort();
			window.clearTimeout(timeout);
		};
	}, [key, username, period]);

	return (
		<div className={cn("min-w-0 border-[1.5px] bg-paper text-ink dark:bg-[#17140f] dark:text-paper dark:scheme-dark", className)}>
			<div className="flex items-center gap-2.5 border-b-[1.5px] px-3 py-2">
				<span
					className="bg-mustard border-ink dark:border-paper size-2.5 shrink-0 border-[1.5px]"
					aria-hidden="true"
				/>
				<span className="stripes h-[11px] flex-1" aria-hidden="true" />
				<span className="font-pixel text-xs leading-none uppercase">GitHub / @{username}</span>
			</div>
			<div className="p-3 sm:p-6">
				<div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
					<h3 className="text-xl font-bold">Contribution heatmap</h3>
					<div className="flex items-center gap-2">
						<label htmlFor={selectId} className="label-mono">
							Period
						</label>
						<select
							id={selectId}
							ref={periodSelect}
							value={period}
							onChange={(event) => {
								const value = event.currentTarget.value;
								if (value === "last") setPeriod(value);
								else if (years.includes(Number(value))) setPeriod(`${Number(value)}`);
							}}
							className="bg-[#e9e4d8] dark:bg-[#201c15] min-h-11 border-[1.5px] px-2 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
						>
							<option value="last">Last 365 days</option>
							{years.map((year) => (
								<option key={year} value={year}>
									{year}
								</option>
							))}
						</select>
					</div>
				</div>
				<div className="min-h-[26rem] sm:min-h-[20rem] lg:min-h-[16rem]">
					<p role="status" className="mb-3 min-h-8 font-mono text-xs text-muted-foreground sm:min-h-4">
						{response === null && !displayed && "Loading contributions…"}
						{response === null && displayed && `Updating. Still showing ${displayedPeriod}.`}
						{response !== null && !response.error && displayed && `Showing ${displayedPeriod}.`}
					</p>
					<div aria-busy={response === null}>
						{displayed && <ActivityGrid {...displayed.ledger} />}
						{!displayed && !response && (
							<div aria-hidden="true" className="h-28 border-y bg-ink/5 dark:bg-paper/5" />
						)}
					</div>
					{response?.error && (
						<div className={cn("border-[1.5px] p-3", displayed && "mt-4")}>
							<p role="status" className="text-sm">
								<strong>Could not load contributions.</strong> {response.error}
								{displayed && ` Still showing ${displayedPeriod}.`}
							</p>
							<button
								type="button"
								className="bg-[#e9e4d8] dark:bg-[#201c15] mt-2 min-h-11 border px-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
								onClick={() => {
									periodSelect.current?.focus();
									setAttempt((n) => n + 1);
								}}
							>
								Retry
							</button>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
