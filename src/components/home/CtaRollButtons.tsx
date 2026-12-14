import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { textRoll, type Teardown } from "@/components/motion/hover";

export interface CtaRollButtonItem {
	readonly id?: string;
	readonly label: string;
	readonly sublabel?: string;
	readonly href: string;
	readonly ariaLabel?: string;
	readonly external?: boolean;
	readonly variant?: "primary" | "secondary";
}

export interface CtaRollButtonsProps {
	readonly items: readonly CtaRollButtonItem[];
	readonly meta?: string;
	readonly location?: string;
}

export function CtaRollButtons({ items, meta, location }: CtaRollButtonsProps) {
	const containerRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const root = containerRef.current;
		if (!root) return;

		const teardowns: Teardown[] = [];
		const anchors = root.querySelectorAll<HTMLAnchorElement>("[data-roll-anchor]");

		for (const anchor of anchors) {
			const leftLabel = anchor.querySelector<HTMLElement>('[data-roll-label="left"]');
			const rightLabel = anchor.querySelector<HTMLElement>('[data-roll-label="right"]');

			if (leftLabel) {
				teardowns.push(textRoll(anchor, { label: leftLabel, duration: 0.34 }));
			}
			if (rightLabel) {
				teardowns.push(textRoll(anchor, { label: rightLabel, duration: 0.44 }));
			}
		}

		return () => {
			for (const dispose of teardowns) {
				dispose();
			}
		};
	}, [items]);

	if (items.length === 0) return null;

	const showMetaRow = Boolean(meta || location);

	return (
		<div ref={containerRef} className="mt-10 flex flex-col gap-5">
			<div className="flex flex-wrap items-stretch gap-4">
				{items.map((item, index) => {
					const isPrimary = (item.variant ?? (index === 0 ? "primary" : "secondary")) === "primary";
					const hasSublabel = Boolean(item.sublabel);
					const computedAriaLabel =
						item.ariaLabel ?? (item.sublabel ? `${item.label} ${item.sublabel}` : item.label);

					const leftTabClass = isPrimary
						? "bg-mustard text-ink group-hover:bg-tomato group-focus-visible:bg-tomato"
						: "bg-paper text-ink group-hover:bg-mustard group-focus-visible:bg-mustard";

					const rightTabClass = isPrimary
						? "border border-l-0 border-paper/25 bg-[#1b1711] text-paper group-hover:border-mustard/60 group-hover:bg-[#241f17] group-focus-visible:border-mustard"
						: "border border-l-0 border-paper/25 bg-[#17140f] text-paper group-hover:border-paper/50 group-hover:bg-[#221d16] group-focus-visible:border-paper";

					return (
						<a
							key={item.id ?? `${item.href}-${index}`}
							href={item.href}
							target={item.external ? "_blank" : undefined}
							rel={item.external ? "noopener noreferrer" : undefined}
							aria-label={computedAriaLabel}
							data-roll-anchor=""
							className="group inline-flex min-h-13 items-stretch font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-transform duration-150 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mustard sm:text-sm"
						>
							<span
								className={`inline-flex items-center justify-center px-5 py-3.5 transition-colors duration-200 sm:px-6 ${leftTabClass}`}
							>
								<span data-roll-label="left">{item.label}</span>
							</span>
							<span
								className={`inline-flex items-center justify-center gap-2 py-3.5 transition-colors duration-200 ${hasSublabel ? "px-5 sm:px-6" : "px-4"} ${rightTabClass}`}
							>
								{hasSublabel ? <span data-roll-label="right">{item.sublabel}</span> : null}
								<ArrowUpRight
									className="size-4 shrink-0 text-mustard transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
									aria-hidden="true"
								/>
							</span>
						</a>
					);
				})}
			</div>

			{showMetaRow ? (
				<div
					data-cta-meta=""
					className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-[0.08em] text-paper/70"
				>
					{meta ? <span>{meta}</span> : null}
					{meta && location ? (
						<span className="text-paper/35" aria-hidden="true">
							/
						</span>
					) : null}
					{location ? <span>{location}</span> : null}
				</div>
			) : null}
		</div>
	);
}
