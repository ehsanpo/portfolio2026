import { useEffect, useId, useState } from "react";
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
type RequestState = { key: string; ledger: Ledger } | { key: string; error: string };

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
	const years = Array.from({ length: currentYear - FIRST_YEAR + 1 }, (_, i) => currentYear - i);

	useEffect(() => {
		const controller = new AbortController();
		const timeout = window.setTimeout(() => {
			controller.abort();
			setState({ key, error: "The GitHub activity service took too long to respond." });
		}, 12_000);
		void loadLedger(username, period, controller.signal)
			.then(
				(ledger) => {
					if (!controller.signal.aborted) setState({ key, ledger });
				},
				(error: unknown) => {
					if (controller.signal.aborted) return;
					setState({
						key,
						error:
							error instanceof Error
								? error.message
								: "The GitHub activity service could not be reached.",
					});
				}
			)
			.finally(() => window.clearTimeout(timeout));
		return () => {
			controller.abort();
			window.clearTimeout(timeout);
		};
	}, [key, username, period]);

	return (
		<div className={cn("on-paper hard bg-cream text-ink min-w-0", className)}>
			<div className="border-ink flex items-center gap-2.5 border-b-[1.5px] px-3 py-2">
				<span
					className="border-ink bg-mustard size-2.5 shrink-0 border-[1.5px]"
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
							value={period}
							onChange={(event) => {
								const value = event.currentTarget.value;
								if (value === "last") setPeriod(value);
								else if (years.includes(Number(value))) setPeriod(`${Number(value)}`);
							}}
							className="border-ink bg-paper min-h-11 border-[1.5px] px-2 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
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
				<div
					aria-busy={response === null}
					className="min-h-[23rem] sm:min-h-[18rem] lg:min-h-[14rem]"
				>
					{response && "ledger" in response ? (
						<ActivityGrid key={key} {...response.ledger} />
					) : response && "error" in response ? (
						<div role="status" className="border-ink/35 border-[1.5px] p-3">
							<p className="text-sm">
								<strong>Could not load contributions.</strong> {response.error}
							</p>
							<button
								type="button"
								className="border-ink bg-paper mt-2 min-h-11 border px-3 font-mono text-sm focus-visible:outline-2 focus-visible:outline-offset-2"
								onClick={() => setAttempt((n) => n + 1)}
							>
								Retry
							</button>
						</div>
					) : (
						<div role="status" className="space-y-4">
							<div aria-hidden="true" className="border-ink/20 bg-ink/5 h-[88px] border-y" />
							<p className="text-ink/85 font-mono text-xs">Loading contributions…</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}
