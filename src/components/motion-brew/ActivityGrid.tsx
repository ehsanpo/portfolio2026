/* Adapted from Motion Brew ActivityGrid (https://motion-brew.com/components/activity-grid).
 * MIT License, Copyright (c) 2026 Md Eftakher.
 */
import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { cn } from "@/lib/utils";

const DAY = 86_400_000;
const COLORS = ["bg-ink/12 dark:bg-paper/14", "bg-mint", "bg-cobalt", "bg-mustard", "bg-tomato"];
// A leap year starting Sunday needs 54 columns in a Monday-first calendar.
const CALENDAR_COLUMNS = 54;
const monthFormat = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });
const numberFormat = new Intl.NumberFormat("en");

export interface ActivityStat {
	label: string;
	value: number | null;
	suffix?: string;
	note?: string;
}

interface ActivityGridProps {
	data: readonly number[];
	endDate: number;
	stats: readonly ActivityStat[];
	className?: string;
}

function Count({ value, run, still }: { value: number; run: boolean; still: boolean }) {
	const target = useRef<HTMLSpanElement>(null);
	useEffect(() => {
		const element = target.current;
		if (!element || !run || still) return;
		const animation = animate(0, value, {
			duration: 0.9,
			ease: [0.22, 1, 0.36, 1],
			onUpdate: (n) => {
				element.textContent = numberFormat.format(Math.round(n));
			},
		});
		return () => {
			animation.stop();
			element.textContent = numberFormat.format(value);
		};
	}, [run, still, value]);
	return (
		<>
			<span ref={target} aria-hidden="true">
				{numberFormat.format(value)}
			</span>
			<span className="sr-only">{numberFormat.format(value)}</span>
		</>
	);
}

function activityLevel(count: number) {
	if (!count) return 0;
	if (count <= 3) return 1;
	if (count <= 6) return 2;
	if (count <= 9) return 3;
	return 4;
}

export function ActivityGrid({ data, endDate, stats, className }: ActivityGridProps) {
	const root = useRef<HTMLDivElement>(null);
	const scroller = useRef<HTMLDivElement>(null);
	const inView = useInView(root, { once: true });
	const reduced = useReducedMotion();
	const [motionReady, setMotionReady] = useState(false);
	const [selection, setSelection] = useState<{ data: readonly number[]; index: number } | null>(null);
	const active = selection?.data === data ? selection.index : null;
	const [previewLevel, setPreviewLevel] = useState<number | null>(null);
	const [pinnedLevel, setPinnedLevel] = useState<number | null>(null);
	const level = previewLevel ?? pinnedLevel;
	const start = endDate - (data.length - 1) * DAY;
	const offset = (new Date(start).getUTCDay() + 6) % 7;
	const columns = Math.ceil((data.length + offset) / 7);

	useEffect(() => {
		const sync = () => setMotionReady(document.documentElement.dataset.motion !== "reduced");
		const observer = new MutationObserver(sync);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-motion"],
		});
		sync();
		return () => observer.disconnect();
	}, []);

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (event.key === "Escape") {
			setSelection(null);
			return;
		}
		const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
		if (step === undefined) return;
		event.preventDefault();
		const index =
			active === null ? data.length - 1 : Math.max(0, Math.min(data.length - 1, active + step));
		setSelection({ data, index });
		const viewport = scroller.current;
		const cell = viewport?.querySelector<HTMLElement>(`[data-day="${index}"]`);
		if (!viewport || !cell) return;
		const bounds = viewport.getBoundingClientRect();
		const point = cell.getBoundingClientRect();
		if (point.left < bounds.left) viewport.scrollLeft -= bounds.left - point.left + 4;
		if (point.right > bounds.right) viewport.scrollLeft += point.right - bounds.right + 4;
	}

	const selected = active === null ? undefined : data[active];
	const activeCol = active === null ? null : Math.floor((active + offset) / 7);
	const activeRow = active === null ? null : (active + offset) % 7;
	const still = !motionReady || !!reduced;
	const sweep = inView && !still;
	let lastMonth = -1;

	return (
		<div ref={root} className={cn("min-w-0 [container-type:inline-size]", className)}>
			<style>{`@keyframes activity-grid-sweep { from { opacity: .58; transform: scale(.75); } to { opacity: 1; transform: scale(1); } }`}</style>
			<div className="grid grid-cols-[2rem_minmax(0,1fr)] items-end gap-1 [--day:clamp(12px,calc((100cqw_-_150px)/54),22px)]">
				<div
					aria-hidden="true"
					className="text-muted-foreground mb-1 grid grid-rows-[repeat(7,var(--day))] gap-[2px] font-mono text-[10px]"
				>
					<span className="row-start-1">Mon</span>
					<span className="row-start-3">Wed</span>
					<span className="row-start-5">Fri</span>
				</div>
				<div
					ref={scroller}
					role="group"
					aria-label="Daily contributions. Use arrow keys to inspect dates."
					tabIndex={0}
					onKeyDown={onKeyDown}
					onBlur={() => setSelection(null)}
					onPointerLeave={() => setSelection(null)}
					className="min-w-0 overflow-x-auto overscroll-x-contain px-1 pb-1 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current"
				>
					<div
						aria-hidden="true"
						className="grid w-max grid-rows-[16px_repeat(7,var(--day))] gap-[2px]"
						style={{ gridTemplateColumns: `repeat(${CALENDAR_COLUMNS}, var(--day))` }}
					>
						{Array.from({ length: columns }, (_, col) => {
							const date = new Date(start + Math.max(0, col * 7 - offset) * DAY);
							const month = date.getUTCMonth();
							if (lastMonth === month) return null;
							lastMonth = month;
							if (columns - col < 3) return null;
							return (
								<span
									key={col}
									className="text-muted-foreground row-start-1 font-mono text-[10px] whitespace-nowrap"
									style={{ gridColumnStart: col + 1 }}
								>
									{monthFormat.format(date)}
								</span>
							);
						})}
						{data.map((count, index) => {
							const col = Math.floor((index + offset) / 7);
							const row = (index + offset) % 7;
							const dayLevel = activityLevel(count);
							const dim =
								level !== null
									? level !== dayLevel
									: active !== null && activeCol !== col && activeRow !== row;
							return (
								<span
									key={`day-${index + offset}`}
									data-day={index}
									className={cn(
										"relative size-[var(--day)]",
										dim && "opacity-30",
										index === active && "outline-current z-10 outline-2 outline-offset-1"
									)}
									style={{ gridColumnStart: col + 1, gridRowStart: row + 2 }}
									onPointerEnter={() => setSelection({ data, index })}
									onPointerDown={() => setSelection({ data, index })}
								>
									<span
										key={`${start}-${endDate}`}
										className={cn("block size-full", COLORS[dayLevel])}
										style={
											sweep
												? {
														animation: `activity-grid-sweep 420ms cubic-bezier(.22,1,.36,1) ${col * 12 + row * 16}ms both`,
													}
												: undefined
										}
									/>
								</span>
							);
						})}
					</div>
				</div>
			</div>
			<div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
				<p role="status" className="text-muted-foreground min-h-4 font-mono text-xs">
					{active !== null && selected !== undefined
						? `${dateFormat.format(start + active * DAY)}: ${numberFormat.format(selected)} ${selected === 1 ? "contribution" : "contributions"}`
						: "Select a day to see its count."}
				</p>
				<div
					aria-label="Contribution levels"
					className="text-muted-foreground flex items-center font-mono text-xs"
				>
					<span>Less</span>
					{COLORS.map((color, i) => (
						<button
							key={color}
							type="button"
							aria-label={
								[
									"No contributions",
									"1 to 3 contributions",
									"4 to 6 contributions",
									"7 to 9 contributions",
									"10 or more contributions",
								][i]
							}
							className="grid size-8 place-items-center focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-current"
							aria-pressed={pinnedLevel === i}
							onPointerEnter={() => setPreviewLevel(i)}
							onPointerLeave={() => setPreviewLevel(null)}
							onFocus={() => setPreviewLevel(i)}
							onBlur={() => setPreviewLevel(null)}
							onClick={() => setPinnedLevel((value) => (value === i ? null : i))}
						>
							<span
								aria-hidden="true"
								className={cn(
									"size-3",
									color,
									level === i && "outline-current outline-1 outline-offset-2"
								)}
							/>
						</button>
					))}
					<span>More</span>
				</div>
			</div>
			<dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-5">
				{stats.map(({ label, value, suffix, note }) => (
					<div key={label} className="min-w-0 border-t-[1.5px] pt-2">
						<dt className="text-muted-foreground text-xs font-medium">{label}</dt>
						<dd className="font-pixel mt-1 text-2xl leading-tight sm:text-3xl">
							{value === null ? (
								<span className="font-mono text-xs">Unavailable</span>
							) : (
								<>
									<Count value={value} run={inView} still={still} />
									{suffix && <span className="ml-1 font-mono text-xs">{suffix}</span>}
								</>
							)}
							{(note || label === "Current streak") && (
								<span className="text-muted-foreground mt-0.5 block min-h-4 font-mono text-xs">{note}</span>
							)}
						</dd>
					</div>
				))}
			</dl>
		</div>
	);
}
