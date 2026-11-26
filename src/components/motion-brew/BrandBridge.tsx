/* Adapted from Motion Brew BrandBridge (https://motion-brew.com/components/brand-bridge).
 * MIT License, Copyright (c) 2026 Md Eftakher.
 */
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BridgeNode {
	id: string;
	name: string;
	description: string;
	color: string;
	icon: ReactNode;
}

interface BrandBridgeProps {
	inputs: readonly BridgeNode[];
	outputs: readonly BridgeNode[];
	hub: ReactNode;
	autoplay?: boolean;
	className?: string;
}

const W = 480;
const H = 300;
const HX = W / 2;
const HY = H / 2;

function spots(nodes: readonly BridgeNode[], right: boolean) {
	const x = right ? W - 76 : 76;
	return nodes.map((node, i) => {
		const y = HY + (i - (nodes.length - 1) / 2) * 64;
		const endY = HY + (y - HY) * 0.22;
		const start = `${x} ${y}`;
		const end = `${HX} ${endY}`;
		const middle = (x + HX) / 2;
		const d = right
			? `M ${end} C ${middle} ${endY}, ${middle} ${y}, ${start}`
			: `M ${start} C ${middle} ${y}, ${middle} ${endY}, ${end}`;
		return { node, x, y, d };
	});
}

const particleSeeds = Array.from({ length: 24 }, (_, i) => ({
	x: (i * 137 + 40) % W,
	y: (i * 83 + 17) % H,
}));

export function BrandBridge({
	inputs,
	outputs,
	hub,
	autoplay = true,
	className,
}: BrandBridgeProps) {
	const id = useId();
	const root = useRef<HTMLDivElement>(null);
	const particleGroup = useRef<SVGGElement>(null);
	const [introDone, setIntroDone] = useState(false);
	const visible = useInView(root, { amount: 0.1 });
	const reduced = useReducedMotion();
	const [siteReduced, setSiteReduced] = useState(false);
	const [pageVisible, setPageVisible] = useState(false);
	const [revealed, setRevealed] = useState(0);
	const [selected, setSelected] = useState<string | null>(null);
	const [preview, setPreview] = useState<string | null>(null);
	const [focused, setFocused] = useState<string | null>(null);
	const running = !reduced && !siteReduced && visible && pageVisible;
	const lines = [...spots(inputs, false), ...spots(outputs, true)];
	const active = preview ?? focused ?? selected;
	const introducing = running && autoplay && !introDone && active === null;
	const route = running ? (active ?? (introducing ? lines[revealed]?.node.id : null)) : null;
	const detail = lines.find(({ node }) => node.id === active)?.node;

	useEffect(() => {
		const sync = () => {
			setSiteReduced(document.documentElement.dataset.motion === "reduced");
			setPageVisible(!document.hidden);
		};
		const observer = new MutationObserver(sync);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["data-motion"],
		});
		document.addEventListener("visibilitychange", sync);
		sync();
		return () => {
			observer.disconnect();
			document.removeEventListener("visibilitychange", sync);
		};
	}, []);

	useEffect(() => {
		if (!introducing) return;
		const timeout = window.setTimeout(() => {
			if (revealed + 1 >= lines.length) setIntroDone(true);
			else setRevealed((count) => count + 1);
		}, 620);
		return () => window.clearTimeout(timeout);
	}, [introducing, lines.length, revealed]);

	function resetParticles() {
		for (const dot of Array.from(particleGroup.current?.children ?? []))
			dot.removeAttribute("transform");
	}

	useEffect(() => {
		if (!running) resetParticles();
	}, [running]);

	function movePointer(event: PointerEvent<HTMLDivElement>) {
		if (!running || event.pointerType === "touch") return;
		const rect = event.currentTarget.getBoundingClientRect();
		const x = ((event.clientX - rect.left) * W) / rect.width;
		const y = ((event.clientY - rect.top) * H) / rect.height;
		const elements = particleGroup.current?.children;
		particleSeeds.forEach((dot, i) => {
			const dx = dot.x - x;
			const dy = dot.y - y;
			const distance = Math.hypot(dx, dy);
			if (distance > 0 && distance < 76) {
				const push = ((1 - distance / 76) * 24) / distance;
				elements?.[i]?.setAttribute("transform", `translate(${dx * push} ${dy * push})`);
			} else elements?.[i]?.removeAttribute("transform");
		});
	}
	return (
		<div
			ref={root}
			className={cn(
				"border-foreground bg-card text-foreground mx-auto w-full max-w-[44rem] border-[1.5px]",
				className
			)}
		>
			<div className="border-foreground/25 grid grid-cols-2 gap-2 border-b-[1.5px] px-3 py-2 sm:px-4">
				<span className="label-mono">Inputs &amp; discovery</span>
				<span className="label-mono text-right">Execution &amp; delivery</span>
			</div>
			<div
				className="relative isolate min-h-[290px] overflow-hidden sm:h-[330px]"
				onPointerMove={movePointer}
				onPointerLeave={resetParticles}
			>
				<svg
					viewBox={`0 0 ${W} ${H}`}
					preserveAspectRatio="none"
					aria-hidden="true"
					className="pointer-events-none absolute inset-0 size-full"
				>
					<g ref={particleGroup} fill="#897d65" opacity="0.32">
						{particleSeeds.map(({ x, y }, i) => (
							<rect key={i} x={x} y={y} width="2" height="2" />
						))}
					</g>
					<defs>
						{lines.map(({ node, x }) => (
							<linearGradient
								key={node.id}
								id={`${id}-${node.id}`}
								gradientUnits="userSpaceOnUse"
								x1={x}
								x2={HX}
								y1={HY}
								y2={HY}
							>
								<stop stopColor={node.color} />
								<stop offset="1" stopColor="var(--foreground)" />
							</linearGradient>
						))}
					</defs>
					{lines.map(({ node, d }) => {
						const hot = active === node.id;
						const energized = route === node.id;
						const gradient = `url(#${id}-${node.id})`;
						return (
							<g key={node.id} fill="none">
								<path
									d={d}
									stroke={hot ? gradient : "currentColor"}
									strokeWidth={hot ? 2 : 1}
									opacity={hot ? 1 : 0.25}
									vectorEffect="non-scaling-stroke"
								/>
								{energized && (
									<motion.path
										d={d}
										pathLength={0.18}
										stroke={gradient}
										strokeWidth={hot ? 4 : 3}
										strokeLinecap="round"
										vectorEffect="non-scaling-stroke"
										initial={{ pathOffset: -0.19, opacity: 1 }}
										animate={{ pathOffset: 1, opacity: [1, 1, 0] }}
										transition={{ duration: 0.58, ease: "linear" }}
									/>
								)}
							</g>
						);
					})}
				</svg>
				<div className="border-foreground absolute top-1/2 left-1/2 grid size-[62px] -translate-x-1/2 -translate-y-1/2 place-items-center overflow-hidden border-[1.5px] p-[3px] sm:size-[82px]">
					<motion.span
						key={route ?? "idle"}
						aria-hidden="true"
						className="absolute -inset-1/2"
						style={{
							background:
								"conic-gradient(var(--tomato), var(--mustard), var(--mint), var(--cobalt), var(--tomato))",
						}}
						initial={route ? { rotate: 0, opacity: 0.65 } : false}
						animate={
							route ? { rotate: [0, 90], opacity: [0.65, 1, 0.85] } : { rotate: 0, opacity: 0.85 }
						}
						transition={{ duration: route ? 0.58 : 0, ease: "easeOut" }}
					/>
					<div className="border-foreground/35 bg-card text-foreground relative grid size-full place-items-center border">
						{hub}
					</div>
				</div>
				{lines.map(({ node, x, y }) => (
					<button
						key={node.id}
						type="button"
						aria-pressed={selected === node.id}
						aria-describedby={`${id}-detail`}
						onPointerEnter={(event) => {
							if (event.pointerType !== "touch") setPreview(node.id);
						}}
						onPointerLeave={() => setPreview(null)}
						onFocus={(event) => {
							if (event.currentTarget.matches(":focus-visible")) setFocused(node.id);
						}}
						onBlur={() => setFocused(null)}
						onClick={() => {
							setIntroDone(true);
							setSelected((value) => (value === node.id ? null : node.id));
						}}
						className={cn(
							"border-foreground bg-card absolute flex min-h-11 w-[28%] max-w-[136px] -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center gap-1 border-[1.5px] px-1 py-1 text-center font-mono text-[11px] leading-tight focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-2 sm:gap-2 sm:px-2 sm:text-xs",
							active === node.id && "shadow-[2px_2px_0_currentColor]"
						)}
						style={
							{
								left: `${(x / W) * 100}%`,
								top: `${(y / H) * 100}%`,
								"--node-color": node.color,
							} as CSSProperties
						}
					>
						<span
							aria-hidden="true"
							className="text-ink grid size-5 shrink-0 place-items-center bg-(--node-color) sm:size-6"
						>
							{node.icon}
						</span>
						<span>{node.name}</span>
					</button>
				))}
			</div>
			<p
				id={`${id}-detail`}
				role="status"
				className="border-foreground/25 flex min-h-20 items-center border-t-[1.5px] px-3 py-2 text-sm leading-snug sm:min-h-14 sm:px-4"
			>
				{detail ? (
					<span>
						<strong>{detail.name}:</strong> {detail.description}
					</span>
				) : (
					"Select a stage to see how it fits into the build."
				)}
			</p>
		</div>
	);
}
