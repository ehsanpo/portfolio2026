import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";

export interface LoomTestimonial {
	readonly id: number | string;
	readonly name: string;
	readonly img: string;
	readonly title: string;
	readonly short: string;
	readonly desc: string;
}

export interface UnwovenTestimonialsLoomProps {
	readonly testimonials: readonly LoomTestimonial[];
}

interface RibbonBandSpec {
	readonly id: number;
	readonly topPct: number;
	readonly bottomPct: number;
	readonly centerPct: number;
	readonly splaySpeed: number;
	readonly flutterPhase: number;
	readonly flutterAmp: number;
	readonly thinFactor: number;
	readonly fadeBias: number;
}

const RIBBON_COUNT = 20;
const CARD_HEIGHT_PX = 276;
const ROW_PADDING_Y_PX = 10;
const PREARM_BUFFER_PX = 56;
const TOP_ROW_SPEED_PX_PER_SEC = 44;
const BOTTOM_ROW_SPEED_PX_PER_SEC = 38;

const RIBBON_BANDS: readonly RibbonBandSpec[] = Array.from({ length: RIBBON_COUNT }, (_, idx) => {
	const bandHeight = 100 / RIBBON_COUNT;
	const overlap = 0.22;
	const topPct = Math.max(0, idx * bandHeight - (idx === 0 ? 0 : overlap));
	const bottomPct = Math.max(
		0,
		100 - (idx + 1) * bandHeight - (idx === RIBBON_COUNT - 1 ? 0 : overlap)
	);
	const centerPct = (idx + 0.5) * bandHeight;

	// Deterministic warp/weft hash so adjacent threads alternate fast/slow like pulled fabric.
	const hashA = Math.sin(idx * 12.9898 + 1.23) * 43758.5453;
	const randA = hashA - Math.floor(hashA);
	const hashB = Math.sin(idx * 78.233 + 4.56) * 24634.6345;
	const randB = hashB - Math.floor(hashB);

	const alternateBias = idx % 2 === 0 ? 0.36 : -0.22;
	const splaySpeed = Math.max(0.42, Math.min(1.88, 1.02 + alternateBias + (randA - 0.5) * 0.72));
	const flutterPhase = (idx / RIBBON_COUNT) * Math.PI * 2 + randB * 1.4;
	const flutterAmp = 1.9 + randA * 2.7;
	const thinFactor = 0.28 + randB * 0.18;
	const fadeBias = randA * 0.36;

	return {
		id: idx,
		topPct: Number(topPct.toFixed(2)),
		bottomPct: Number(bottomPct.toFixed(2)),
		centerPct: Number(centerPct.toFixed(2)),
		splaySpeed,
		flutterPhase,
		flutterAmp,
		thinFactor,
		fadeBias,
	};
});

function sanitizeQuote(text: string): string {
	return text.replace(/\s*[—–]\s*/g, ", ");
}

function clamp(value: number, min: number, max: number): number {
	return Math.max(min, Math.min(max, value));
}

function positiveModulo(value: number, modulus: number): number {
	return ((value % modulus) + modulus) % modulus;
}

function setsEqual(a: ReadonlySet<number>, b: ReadonlySet<number>): boolean {
	if (a.size !== b.size) {
		return false;
	}
	for (const item of a) {
		if (!b.has(item)) {
			return false;
		}
	}
	return true;
}

function useReducedMotion(): boolean {
	const [reduced, setReduced] = useState(false);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
		setReduced(mediaQuery.matches);

		const handleChange = (event: MediaQueryListEvent) => {
			setReduced(event.matches);
		};
		mediaQuery.addEventListener("change", handleChange);
		return () => {
			mediaQuery.removeEventListener("change", handleChange);
		};
	}, []);

	return reduced;
}

interface TestimonialCardSurfaceProps {
	readonly testimonial: LoomTestimonial;
	readonly decorative?: boolean;
}

const TestimonialCardSurface: React.FC<TestimonialCardSurfaceProps> = ({
	testimonial,
	decorative = false,
}) => (
	<div className="flex h-full w-full flex-col border-[1.5px] border-[#f2efe7]/30 bg-[#201c15] text-[#f2efe7] shadow-[4px_4px_0_rgba(242,239,231,0.18)]">
		<div className="flex items-center gap-3 border-b-[1.5px] border-[#f2efe7]/30 px-2.5 py-1.5">
			<span className="size-3 shrink-0 border-[1.5px] border-current" aria-hidden="true" />
			<span className="stripes h-[13px] flex-1 opacity-40" aria-hidden="true" />
			<span className="font-pixel text-xs leading-none text-[#f4b829]">On the record</span>
			<span className="stripes h-[13px] flex-1 opacity-40" aria-hidden="true" />
		</div>

		<div className="flex flex-1 flex-col justify-between p-5">
			<div>
				<div className="mb-4 flex items-center gap-3.5">
					<img
						src={testimonial.img}
						alt=""
						aria-hidden={decorative ? "true" : undefined}
						width={48}
						height={48}
						loading="lazy"
						decoding="async"
						draggable={false}
						className="size-12 shrink-0 border-[1.5px] border-current object-cover select-none"
					/>
					<div className="min-w-0">
						<p className="truncate text-base font-bold text-[#f2efe7]">{testimonial.name}</p>
						<p className="label-mono mt-0.5 truncate text-[#f4b829]">{testimonial.title}</p>
					</div>
				</div>

				<p className="line-clamp-4 text-sm leading-relaxed text-[#f2efe7]/90">
					&ldquo;{sanitizeQuote(testimonial.short)}&rdquo;
				</p>
			</div>

			<div className="mt-4 flex items-center justify-between border-t border-[#f2efe7]/20 pt-3">
				<span className="label-mono text-[10px] opacity-75">LinkedIn recommendation</span>
				<span className="label-mono text-[10px] text-[#f4b829]">Read dispatch</span>
			</div>
		</div>
	</div>
);

interface TestimonialDispatchModalProps {
	readonly testimonial: LoomTestimonial;
	readonly onClose: () => void;
}

const TestimonialDispatchModal: React.FC<TestimonialDispatchModalProps> = ({
	testimonial,
	onClose,
}) => {
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);

	useEffect(() => {
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		closeButtonRef.current?.focus();

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") {
				onClose();
			}
		};
		window.addEventListener("keydown", handleKeyDown);
		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", handleKeyDown);
		};
	}, [onClose]);

	return createPortal(
		<div
			className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
			onClick={onClose}
		>
			<div className="pointer-events-auto absolute inset-0 bg-[#17140f]/80" aria-hidden="true" />
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="loom-dispatch-author"
				onClick={(event) => event.stopPropagation()}
				className="pointer-events-auto relative z-[1001] flex w-full max-w-2xl flex-col border-[1.5px] border-[#f2efe7]/30 bg-[#201c15] text-[#f2efe7] shadow-[6px_6px_0_#f4b829]"
			>
				<div className="flex items-center gap-3 border-b-[1.5px] border-[#f2efe7]/30 px-2.5 py-1.5">
					<span className="size-3 shrink-0 border-[1.5px] border-current" aria-hidden="true" />
					<span className="stripes h-[13px] flex-1 opacity-40" aria-hidden="true" />
					<span className="font-pixel text-xs leading-none text-[#f4b829]">On the record</span>
					<span className="stripes h-[13px] flex-1 opacity-40" aria-hidden="true" />
					<button
						ref={closeButtonRef}
						type="button"
						onClick={onClose}
						aria-label="Close testimonial"
						className="ml-1 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center border-[1.5px] border-current bg-[#231e16] font-mono text-xs font-bold text-[#f2efe7] transition-colors hover:bg-[#f4b829] hover:text-[#231e16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b829]"
					>
						<span aria-hidden="true">X</span>
					</button>
				</div>

				<div className="flex flex-1 flex-col justify-between p-5">
					<div>
						<div className="mb-4 flex items-center gap-3.5">
							<img
								src={testimonial.img}
								alt={testimonial.name}
								className="size-14 shrink-0 border-[1.5px] border-current object-cover"
							/>
							<div className="min-w-0">
								<h3
									id="loom-dispatch-author"
									className="truncate text-xl font-bold text-[#f2efe7]"
								>
									{testimonial.name}
								</h3>
								<p className="label-mono mt-0.5 truncate text-[#f4b829]">{testimonial.title}</p>
							</div>
						</div>

						<div className="max-h-[55dvh] overflow-y-auto pr-2">
							<p className="whitespace-pre-line text-base leading-relaxed text-[#f2efe7]/90">
								&ldquo;{sanitizeQuote(testimonial.desc)}&rdquo;
							</p>
						</div>
					</div>

					<div className="mt-4 flex items-center justify-between border-t border-[#f2efe7]/20 pt-3">
						<span className="label-mono text-[10px] opacity-75">LinkedIn recommendation</span>
						<span className="label-mono text-[10px] text-[#f4b829]">Press ESC to close</span>
					</div>
				</div>
			</div>
		</div>,
		document.body
	);
};

interface StaticReducedMotionGridProps {
	readonly testimonials: readonly LoomTestimonial[];
	readonly onSelect: (testimonial: LoomTestimonial, trigger: HTMLElement | null) => void;
}

const StaticReducedMotionGrid: React.FC<StaticReducedMotionGridProps> = ({
	testimonials,
	onSelect,
}) => (
	<div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
		{testimonials.map((testimonial) => (
			<button
				key={testimonial.id}
				type="button"
				onClick={(event) => onSelect(testimonial, event.currentTarget)}
				style={{ minHeight: `${CARD_HEIGHT_PX}px` }}
				className="block h-full w-full cursor-pointer text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b829]"
			>
				<TestimonialCardSurface testimonial={testimonial} />
			</button>
		))}
	</div>
);

interface SlotDomRefs {
	container: HTMLDivElement | null;
	base: HTMLButtonElement | null;
	ribbonLayer: HTMLDivElement | null;
	bands: Array<HTMLDivElement | null>;
}

interface UnwovenMarqueeRowProps {
	readonly items: readonly LoomTestimonial[];
	readonly direction: -1 | 1;
	readonly speedPxPerSec: number;
	readonly initialPhaseRatio: number;
	readonly isInteractiveTabRow: boolean;
	readonly isMotionPaused: boolean;
	readonly onSelect: (testimonial: LoomTestimonial, trigger: HTMLElement | null) => void;
}

const UnwovenMarqueeRow: React.FC<UnwovenMarqueeRowProps> = ({
	items,
	direction,
	speedPxPerSec,
	initialPhaseRatio,
	isInteractiveTabRow,
	isMotionPaused,
	onSelect,
}) => {
	const stageRef = useRef<HTMLDivElement | null>(null);
	const slotRefs = useRef<SlotDomRefs[]>([]);
	const [armedSlots, setArmedSlots] = useState<ReadonlySet<number>>(() => new Set());
	const armedSlotsRef = useRef<ReadonlySet<number>>(new Set());
	const isMotionPausedRef = useRef(isMotionPaused);

	useEffect(() => {
		isMotionPausedRef.current = isMotionPaused;
	}, [isMotionPaused]);

	const slots = useMemo(() => {
		if (items.length === 0) {
			return [];
		}
		const minSlots = Math.max(items.length * 2, 10);
		const repeatCount = Math.ceil(minSlots / items.length);
		const expanded: Array<{
			readonly key: string;
			readonly sourceIndex: number;
			readonly testimonial: LoomTestimonial;
		}> = [];

		for (let r = 0; r < repeatCount; r += 1) {
			for (let idx = 0; idx < items.length; idx += 1) {
				const item = items[idx];
				if (!item) {
					continue;
				}
				expanded.push({
					key: `${String(item.id)}-r${r}`,
					sourceIndex: idx,
					testimonial: item,
				});
			}
		}
		return expanded;
	}, [items]);

	const rowStateRef = useRef({
		offset: 0,
		motionTime: 0,
		initialized: false,
		isHovered: false,
		isFocusWithin: false,
		isVisible: true,
		isDocVisible: true,
		stageWidth: 1200,
		cardWidth: 384,
		cardGap: 24,
		cardStep: 408,
	});

	const centerSlotOnFocus = useCallback((slotIndex: number) => {
		const state = rowStateRef.current;
		state.offset = slotIndex * state.cardStep;
	}, []);

	useEffect(() => {
		if (slots.length === 0) {
			return;
		}
		const stage = stageRef.current;
		if (!stage) {
			return;
		}

		let rafId: number | null = null;
		let lastFrameTime = performance.now();
		let isDestroyed = false;

		const measureStage = () => {
			const rect = stage.getBoundingClientRect();
			const stageWidth = Math.max(300, rect.width);
			const isMobile = stageWidth < 640;
			const cardWidth = isMobile ? Math.min(320, stageWidth - 32) : 384;
			const cardGap = 24;
			const cardStep = cardWidth + cardGap;

			const state = rowStateRef.current;
			state.stageWidth = stageWidth;
			state.cardWidth = cardWidth;
			state.cardGap = cardGap;
			state.cardStep = cardStep;

			if (!state.initialized) {
				state.offset = initialPhaseRatio * cardStep;
				state.initialized = true;
			}

			for (let i = 0; i < slots.length; i += 1) {
				const slotDom = slotRefs.current[i];
				if (slotDom?.container) {
					slotDom.container.style.width = `${cardWidth}px`;
				}
			}
		};

		const renderFrame = (now: number) => {
			if (isDestroyed) {
				return;
			}

			const state = rowStateRef.current;
			const dtMs = Math.min(48, Math.max(1, now - lastFrameTime));
			lastFrameTime = now;

			const paused = state.isHovered || state.isFocusWithin || isMotionPausedRef.current;
			if (!paused) {
				state.motionTime += dtMs / 1000;
				// direction -1 scrolls left (offset increases), +1 scrolls right (offset decreases).
				state.offset += (-direction * speedPxPerSec * dtMs) / 1000;
			}

			const { stageWidth, cardWidth, cardStep } = state;
			const totalWidth = slots.length * cardStep;
			const halfTrack = totalWidth * 0.5;
			const halfStage = stageWidth * 0.5;
			const tearZoneWidth = Math.max(48, Math.min(stageWidth * 0.14, 176));
			const tearSpan = tearZoneWidth + cardWidth * 0.58;
			const maxSplayPx = stageWidth < 640 ? 64 : 136;
			const nowSec = state.motionTime;

			const nextArmed = new Set<number>();

			for (let i = 0; i < slots.length; i += 1) {
				const slotDom = slotRefs.current[i];
				const container = slotDom?.container;
				if (!slotDom || !container) {
					continue;
				}

				const relCenter =
					positiveModulo(i * cardStep - state.offset + halfTrack, totalWidth) - halfTrack;
				const cardLeft = halfStage + relCenter - cardWidth * 0.5;
				const cardRight = cardLeft + cardWidth;

				const isOnScreen = cardRight >= -maxSplayPx && cardLeft <= stageWidth + maxSplayPx;
				if (!isOnScreen) {
					container.style.visibility = "hidden";
					continue;
				}

				container.style.visibility = "visible";
				container.style.transform = `translate3d(${cardLeft.toFixed(2)}px, 0, 0)`;

				const leftPen = tearZoneWidth - cardLeft;
				const rightPen = cardRight - (stageWidth - tearZoneWidth);

				const nearLeftEdge = leftPen > -PREARM_BUFFER_PX;
				const nearRightEdge = rightPen > -PREARM_BUFFER_PX;
				if (nearLeftEdge || nearRightEdge) {
					nextArmed.add(i);
				}

				const leftTear = leftPen > 0 ? clamp(leftPen / tearSpan, 0, 1) : 0;
				const rightTear = rightPen > 0 ? clamp(rightPen / tearSpan, 0, 1) : 0;
				const tear = Math.max(leftTear, rightTear);
				const dir = leftTear >= rightTear ? -1 : 1;

				const baseEl = slotDom.base;
				const ribbonLayerEl = slotDom.ribbonLayer;

				if (tear <= 0.004 || !ribbonLayerEl) {
					if (baseEl) {
						baseEl.style.opacity = "1";
						baseEl.style.visibility = "visible";
						baseEl.style.pointerEvents = "auto";
					}
					if (ribbonLayerEl) {
						ribbonLayerEl.style.visibility = "hidden";
					}
					continue;
				}

				if (baseEl) {
					baseEl.style.opacity = "0";
					// Keep the invisible button clickable while the card has only slightly started unravelling.
					baseEl.style.visibility = tear < 0.42 ? "visible" : "hidden";
					baseEl.style.pointerEvents = tear < 0.42 ? "auto" : "none";
				}
				ribbonLayerEl.style.visibility = "visible";

				const easedTear = tear * tear * tear * (tear * (tear * 6 - 15) + 10);

				for (let b = 0; b < RIBBON_BANDS.length; b += 1) {
					const bandEl = slotDom.bands[b];
					const spec = RIBBON_BANDS[b];
					if (!bandEl || !spec) {
						continue;
					}

					const dx = dir * easedTear * maxSplayPx * spec.splaySpeed;
					const flutter =
						Math.sin(nowSec * 2.6 + spec.flutterPhase + i * 0.91) * easedTear * spec.flutterAmp;
					const spreadY =
						((b - (RIBBON_COUNT - 1) * 0.5) / ((RIBBON_COUNT - 1) * 0.5)) * easedTear * 7.2;
					const dy = flutter + spreadY;
					const scaleX = 1 + easedTear * 0.24 * spec.splaySpeed;
					const scaleY = 1 - easedTear * spec.thinFactor;
					const alpha = clamp(1 - easedTear * (0.88 + spec.fadeBias), 0, 1);

					bandEl.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scaleX.toFixed(3)}, ${scaleY.toFixed(3)})`;
					bandEl.style.opacity = alpha.toFixed(3);
				}
			}

			if (!setsEqual(armedSlotsRef.current, nextArmed)) {
				armedSlotsRef.current = nextArmed;
				setArmedSlots(nextArmed);
			}

			if (state.isVisible && state.isDocVisible && !isDestroyed) {
				rafId = window.requestAnimationFrame(renderFrame);
			} else {
				rafId = null;
			}
		};

		const startLoop = () => {
			if (rafId !== null || isDestroyed) {
				return;
			}
			if (!rowStateRef.current.isVisible || !rowStateRef.current.isDocVisible) {
				return;
			}
			lastFrameTime = performance.now();
			rafId = window.requestAnimationFrame(renderFrame);
		};

		const stopLoop = () => {
			if (rafId !== null) {
				window.cancelAnimationFrame(rafId);
				rafId = null;
			}
		};

		measureStage();
		startLoop();

		const resizeObserver = new ResizeObserver(() => {
			measureStage();
		});
		resizeObserver.observe(stage);

		const intersectionObserver = new IntersectionObserver(
			(entries) => {
				const entry = entries[0];
				if (!entry) {
					return;
				}
				rowStateRef.current.isVisible = entry.isIntersecting;
				if (entry.isIntersecting) {
					startLoop();
				} else {
					stopLoop();
				}
			},
			{ threshold: 0.02 }
		);
		intersectionObserver.observe(stage);

		const handleVisibilityChange = () => {
			rowStateRef.current.isDocVisible = document.visibilityState === "visible";
			if (rowStateRef.current.isDocVisible) {
				startLoop();
			} else {
				stopLoop();
			}
		};
		document.addEventListener("visibilitychange", handleVisibilityChange);

		const cleanup = () => {
			isDestroyed = true;
			stopLoop();
			resizeObserver.disconnect();
			intersectionObserver.disconnect();
			document.removeEventListener("visibilitychange", handleVisibilityChange);
			document.removeEventListener("astro:before-swap", cleanup);
		};
		document.addEventListener("astro:before-swap", cleanup);

		return cleanup;
	}, [slots.length, direction, speedPxPerSec, initialPhaseRatio]);

	return (
		<div
			ref={stageRef}
			onMouseEnter={() => {
				rowStateRef.current.isHovered = true;
			}}
			onMouseLeave={() => {
				rowStateRef.current.isHovered = false;
			}}
			onFocusCapture={() => {
				rowStateRef.current.isFocusWithin = true;
			}}
			onBlurCapture={(event) => {
				if (!event.currentTarget.contains(event.relatedTarget)) {
					rowStateRef.current.isFocusWithin = false;
				}
			}}
			style={{ height: `${CARD_HEIGHT_PX + ROW_PADDING_Y_PX * 2}px` }}
			className="relative mx-auto w-full overflow-hidden"
		>
			{slots.map((slot, slotIndex) => {
				const isArmed = armedSlots.has(slotIndex);
				const canTab = isInteractiveTabRow && slotIndex < items.length;
				return (
					<div
						key={slot.key}
						ref={(el) => {
							const existing = slotRefs.current[slotIndex];
							if (existing) {
								existing.container = el;
							} else {
								slotRefs.current[slotIndex] = {
									container: el,
									base: null,
									ribbonLayer: null,
									bands: new Array<HTMLDivElement | null>(RIBBON_COUNT).fill(null),
								};
							}
						}}
						style={{
							height: `${CARD_HEIGHT_PX}px`,
							width: "384px",
							top: `${ROW_PADDING_Y_PX}px`,
						}}
						className="absolute left-0 will-change-transform"
					>
						<button
							ref={(el) => {
								const existing = slotRefs.current[slotIndex];
								if (existing) {
									existing.base = el;
								}
							}}
							type="button"
							tabIndex={canTab ? 0 : -1}
							onFocus={() => centerSlotOnFocus(slotIndex)}
							onClick={(event) => onSelect(slot.testimonial, event.currentTarget)}
							className="relative z-10 block h-full w-full cursor-pointer text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f4b829]"
						>
							<TestimonialCardSurface testimonial={slot.testimonial} />
						</button>

						{isArmed ? (
							<div
								ref={(el) => {
									const existing = slotRefs.current[slotIndex];
									if (existing) {
										existing.ribbonLayer = el;
									}
								}}
								aria-hidden="true"
								style={{ visibility: "hidden" }}
								className="pointer-events-none absolute inset-0"
							>
								{RIBBON_BANDS.map((band, bandIndex) => (
									<div
										key={band.id}
										ref={(el) => {
											const existing = slotRefs.current[slotIndex];
											if (existing) {
												existing.bands[bandIndex] = el;
											}
										}}
										style={{
											clipPath: `inset(${band.topPct}% 0 ${band.bottomPct}% 0)`,
											transformOrigin: `50% ${band.centerPct}%`,
										}}
										className="absolute inset-0 will-change-transform"
									>
										<TestimonialCardSurface testimonial={slot.testimonial} decorative />
									</div>
								))}
							</div>
						) : null}
					</div>
				);
			})}

			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-0 left-0 z-20 h-full w-6 bg-linear-to-r from-[var(--ink)] to-transparent sm:w-10"
			/>
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-0 right-0 z-20 h-full w-6 bg-linear-to-l from-[var(--ink)] to-transparent sm:w-10"
			/>
		</div>
	);
};

export const UnwovenTestimonialsLoom: React.FC<UnwovenTestimonialsLoomProps> = ({
	testimonials,
}) => {
	const prefersReducedMotion = useReducedMotion();
	const [activeModal, setActiveModal] = useState<LoomTestimonial | null>(null);
	const [mounted, setMounted] = useState(false);
	const triggerRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		setMounted(true);
		return () => setMounted(false);
	}, []);

	const reversedTestimonials = useMemo(() => [...testimonials].reverse(), [testimonials]);

	const openDispatch = useCallback((testimonial: LoomTestimonial, trigger: HTMLElement | null) => {
		triggerRef.current = trigger;
		setActiveModal(testimonial);
	}, []);

	const closeDispatch = useCallback(() => {
		setActiveModal(null);
		triggerRef.current?.focus();
	}, []);

	if (testimonials.length === 0) {
		return (
			<div className="mt-10">
				<p className="label-mono text-sm text-[#f2efe7]/70">No testimonials available yet.</p>
			</div>
		);
	}

	if (prefersReducedMotion) {
		return (
			<>
				<StaticReducedMotionGrid testimonials={testimonials} onSelect={openDispatch} />
				{mounted && activeModal !== null ? (
					<TestimonialDispatchModal testimonial={activeModal} onClose={closeDispatch} />
				) : null}
			</>
		);
	}

	return (
		<div
			role="region"
			aria-label="Client and colleague testimonials"
			className="mt-10 space-y-6"
		>
			<div className="space-y-6">
				<UnwovenMarqueeRow
					items={testimonials}
					direction={-1}
					speedPxPerSec={TOP_ROW_SPEED_PX_PER_SEC}
					initialPhaseRatio={0}
					isInteractiveTabRow={true}
					isMotionPaused={activeModal !== null}
					onSelect={openDispatch}
				/>
				<UnwovenMarqueeRow
					items={reversedTestimonials}
					direction={1}
					speedPxPerSec={BOTTOM_ROW_SPEED_PX_PER_SEC}
					initialPhaseRatio={0.48}
					isInteractiveTabRow={false}
					isMotionPaused={activeModal !== null}
					onSelect={openDispatch}
				/>
			</div>

			{mounted && activeModal !== null ? (
				<TestimonialDispatchModal testimonial={activeModal} onClose={closeDispatch} />
			) : null}
		</div>
	);
};
