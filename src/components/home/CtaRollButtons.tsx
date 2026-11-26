import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { textRoll, type Teardown } from "@/components/motion/hover";

export interface CtaRollButtonsProps {
	readonly email: string;
	readonly contactHref?: string;
	readonly location?: string;
}

interface SplitTabAction {
	readonly id: string;
	readonly href: string;
	readonly leftLabel: string;
	readonly rightLabel: string;
	readonly ariaLabel: string;
	readonly variant: "primary" | "secondary";
}

export function CtaRollButtons({
	email,
	contactHref = "/contact",
	location,
}: CtaRollButtonsProps) {
	const primaryAnchorRef = useRef<HTMLAnchorElement>(null);
	const primaryLeftRef = useRef<HTMLSpanElement>(null);
	const primaryRightRef = useRef<HTMLSpanElement>(null);

	const secondaryAnchorRef = useRef<HTMLAnchorElement>(null);
	const secondaryLeftRef = useRef<HTMLSpanElement>(null);
	const secondaryRightRef = useRef<HTMLSpanElement>(null);

	useEffect(() => {
		const teardowns: Teardown[] = [];

		const primaryAnchor = primaryAnchorRef.current;
		const primaryLeft = primaryLeftRef.current;
		const primaryRight = primaryRightRef.current;

		if (primaryAnchor && primaryLeft && primaryRight) {
			teardowns.push(textRoll(primaryAnchor, { label: primaryLeft, duration: 0.34 }));
			teardowns.push(textRoll(primaryAnchor, { label: primaryRight, duration: 0.44 }));
		}

		const secondaryAnchor = secondaryAnchorRef.current;
		const secondaryLeft = secondaryLeftRef.current;
		const secondaryRight = secondaryRightRef.current;

		if (secondaryAnchor && secondaryLeft && secondaryRight) {
			teardowns.push(textRoll(secondaryAnchor, { label: secondaryLeft, duration: 0.34 }));
			teardowns.push(textRoll(secondaryAnchor, { label: secondaryRight, duration: 0.44 }));
		}

		return () => {
			for (const dispose of teardowns) {
				dispose();
			}
		};
	}, [email, contactHref]);

	const actions: readonly SplitTabAction[] = [
		{
			id: "send-mail",
			href: `mailto:${email}`,
			leftLabel: "SEND",
			rightLabel: "MAIL",
			ariaLabel: `Send an email to ${email}`,
			variant: "primary",
		},
		{
			id: "open-contact",
			href: contactHref,
			leftLabel: "OPEN",
			rightLabel: "CONTACT",
			ariaLabel: "Open the contact page",
			variant: "secondary",
		},
	];

	return (
		<div className="mt-10 flex flex-col gap-5">
			<div className="flex flex-wrap items-stretch gap-4">
				{actions.map((action) => {
					const isPrimary = action.variant === "primary";
					const anchorRef = isPrimary ? primaryAnchorRef : secondaryAnchorRef;
					const leftRef = isPrimary ? primaryLeftRef : secondaryLeftRef;
					const rightRef = isPrimary ? primaryRightRef : secondaryRightRef;

					const leftTabClass = isPrimary
						? "bg-mustard text-ink group-hover:bg-tomato group-focus-visible:bg-tomato"
						: "bg-paper text-ink group-hover:bg-mustard group-focus-visible:bg-mustard";

					const rightTabClass = isPrimary
						? "border border-l-0 border-paper/25 bg-[#1b1711] text-paper group-hover:border-mustard/60 group-hover:bg-[#241f17] group-focus-visible:border-mustard"
						: "border border-l-0 border-paper/25 bg-[#17140f] text-paper group-hover:border-paper/50 group-hover:bg-[#221d16] group-focus-visible:border-paper";

					return (
						<a
							key={action.id}
							ref={anchorRef}
							href={action.href}
							aria-label={action.ariaLabel}
							className="group inline-flex min-h-13 items-stretch font-mono text-xs font-semibold uppercase tracking-[0.16em] transition-transform duration-150 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mustard sm:text-sm"
						>
							<span
								className={`inline-flex items-center justify-center px-5 py-3.5 transition-colors duration-200 sm:px-6 ${leftTabClass}`}
							>
								<span ref={leftRef} data-roll-label="">
									{action.leftLabel}
								</span>
							</span>
							<span
								className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 transition-colors duration-200 sm:px-6 ${rightTabClass}`}
							>
								<span ref={rightRef} data-roll-label="">
									{action.rightLabel}
								</span>
								<ArrowUpRight
									className="size-4 shrink-0 text-mustard transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transform-none"
									aria-hidden="true"
								/>
							</span>
						</a>
					);
				})}
			</div>

			<div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tracking-[0.08em] text-paper/70">
				<span>Direct line: {email}</span>
				{location ? (
					<>
						<span className="text-paper/35" aria-hidden="true">
							/
						</span>
						<span>{location}</span>
					</>
				) : null}
			</div>
		</div>
	);
}
