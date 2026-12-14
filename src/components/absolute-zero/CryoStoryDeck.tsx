import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CryoFlameWrap } from "./CryoFlameWrap";

export interface StoryCoverImage {
	src: string;
	alt: string;
	width?: number;
	height?: number;
	isLogo?: boolean;
}

export interface CryoStoryDeckProps {
	images?: Partial<Record<string, StoryCoverImage>>;
}

interface StorySpec {
	label: string;
	value: string;
}

interface ProductChapter {
	id: string;
	code: string;
	slug?: string;
	title: string;
	status: "LIVE" | "LIVE · 24/7 RADIO" | "COMING SOON";
	tempLabel: string;
	kicker: string;
	headline: string;
	body: string;
	specs: readonly StorySpec[];
	href?: string;
	ctaLabel?: string;
	listenHref?: string;
	iconSrc?: string;
	align: "prose-left" | "prose-right";
	flameIntensity: number;
	showInterludeAfter?: boolean;
}

const MANIFESTO_SPECS: readonly StorySpec[] = [
	{ label: "METHOD", value: "0 -> PRODUCTION" },
	{ label: "STACK", value: "AI-NATIVE TOOLS" },
	{ label: "RULE", value: "NO THROWAWAY DEMOS" },
];

const PRODUCT_CHAPTERS: readonly ProductChapter[] = [
	{
		id: "story-chapter-01",
		code: "01",
		slug: "swarm0",
		title: "SWARM0",
		status: "LIVE",
		tempLabel: "0.0° · DISPATCH",
		kicker: "BUILD 01 / SPECIALIST DISPATCH",
		headline: "Give each specialist a brief of their own.",
		body: "Swarm0 sends design, code, copy, and security tasks to different AI specialists. They review the work and hand their changes back to the coordinator.",
		specs: [
			{ label: "ROSTER", value: "DESIGN · CODE · COPY · SEC" },
			{ label: "PATTERN", value: "SCOPED WORKSTREAMS" },
			{ label: "SHIPPED", value: "2026-12-02" },
		],
		href: "/products/swarm0",
		ctaLabel: "Inspect Swarm0",
		align: "prose-left",
		flameIntensity: 1.05,
		showInterludeAfter: true,
	},
	{
		id: "story-chapter-02",
		code: "02",
		slug: "0perator",
		title: "0PERATOR",
		status: "LIVE",
		tempLabel: "0.0° · LOCAL-FIRST",
		kicker: "BUILD 02 / DELIVERY DESK",
		headline: "Run deliveries from your desktop.",
		body: "0perator encrypts messages and workspaces on disk with SQLCipher. You can use local Ollama or a cloud model to draft replies or answer automatically.",
		specs: [
			{ label: "CORE", value: "GO + WAILS V3" },
			{ label: "VAULT", value: "SQLCIPHER AES-256" },
			{ label: "COPILOT", value: "LOCAL OLLAMA + CLOUD LLM" },
		],
		href: "/products/0perator",
		ctaLabel: "Inspect 0perator",
		align: "prose-right",
		flameIntensity: 1.05,
	},
	{
		id: "story-chapter-03",
		code: "03",
		slug: "az-radi0",
		title: "AZ-RADI0",
		status: "LIVE · 24/7 RADIO",
		tempLabel: "0.0° · ON AIR",
		kicker: "BUILD 03 / INTERNET RADIO",
		headline: "AZ-Radi0 never signs off.",
		body: "The AI DJ plays music released as Null0perator, writes its own intros, and reads the time and weather. If you're in the mood for something else, ask the DJ in your own words.",
		specs: [
			{ label: "STREAM", value: "192KBPS ICECAST" },
			{ label: "HOST", value: "LLM DJ · TIME & WEATHER" },
			{ label: "QUEUE", value: "PLAIN-LANGUAGE REQUESTS" },
		],
		href: "/products/az-radi0",
		ctaLabel: "Inspect AZ-Radi0",
		listenHref: "https://radio.ehsan-pourhadi.com",
		align: "prose-left",
		flameIntensity: 1.15,
	},
	{
		id: "story-chapter-04",
		code: "04",
		slug: "arcade0",
		title: "ARCADE0",
		status: "LIVE",
		tempLabel: "0.0° · SUPERVISED",
		kicker: "BUILD 04 / AGENT WORKFLOW TESTING",
		headline: "Run the same agent workflow twice.",
		body: "Arcade0 is a local-first Rust and Tauri v2 workspace for supervised multi-agent coding, metered LLM gating, and isolated git worktrees.",
		specs: [
			{ label: "ROLE", value: "AGENT ORCHESTRATOR" },
			{ label: "ENGINE", value: "RUST + TAURI V2" },
			{ label: "GATE", value: ":20129 METERED PROXY" },
		],
		href: "/products/arcade0",
		ctaLabel: "Inspect Arcade0",
		iconSrc: "/img/products/arcade0/applogo.png",
		align: "prose-right",
		flameIntensity: 1.05,
	},
];

function PlayTriangleIcon({ className }: { className: string }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="currentColor"
			className={className}
			aria-hidden="true"
		>
			<polygon points="6 4 20 12 6 20 6 4" />
		</svg>
	);
}

export function CryoStoryDeck({ images }: CryoStoryDeckProps) {
	const rootRef = useRef<HTMLDivElement | null>(null);
	const progressBarRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const root = rootRef.current;
		if (!root) return;

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduced) {
			if (progressBarRef.current) {
				progressBarRef.current.style.transform = "scaleX(1)";
			}
			return;
		}

		gsap.registerPlugin(ScrollTrigger);

		let ctx: gsap.Context | null = null;

		ctx = gsap.context(() => {
			if (progressBarRef.current) {
				gsap.fromTo(
					progressBarRef.current,
					{ scaleX: 0 },
					{
						scaleX: 1,
						ease: "none",
						transformOrigin: "left center",
						scrollTrigger: {
							trigger: root,
							start: "top top",
							end: "bottom bottom",
							scrub: 0.2,
						},
					}
				);
			}

			const chapters = gsap.utils.toArray<HTMLElement>("[data-story-chapter]");

			chapters.forEach((chapter) => {
				const numeral = chapter.querySelector<HTMLElement>("[data-story-numeral]");
				if (numeral) {
					gsap.fromTo(
						numeral,
						{ y: 48, opacity: 0.06 },
						{
							y: -48,
							opacity: 0.16,
							ease: "none",
							scrollTrigger: {
								trigger: chapter,
								start: "top 68%",
								end: "bottom top",
								scrub: 0.7,
							},
						}
					);
				}

				const prose = chapter.id === "story-chapter-00" ? null : chapter.querySelector<HTMLElement>("[data-story-prose]");
				if (prose) {
					gsap.fromTo(
						prose,
						{ y: 22 },
						{
							y: 0,
							opacity: 1,
							duration: 0.75,
							ease: "power3.out",
							scrollTrigger: {
								trigger: chapter,
								start: "top 68%",
								toggleActions: "play none none reverse",
							},
						}
					);
				}

				const visual = chapter.querySelector<HTMLElement>("[data-story-visual]");
				if (visual) {
					gsap.fromTo(
						visual,
						{ y: 34 },
						{
							y: -24,
							ease: "none",
							scrollTrigger: {
								trigger: chapter,
								start: "top 68%",
								end: "bottom top",
								scrub: 0.55,
							},
						}
					);
				}

				const rules = chapter.querySelectorAll<HTMLElement>("[data-story-rule]");
				rules.forEach((rule) => {
					gsap.fromTo(
						rule,
						{ scaleX: 0 },
						{
							scaleX: 1,
							duration: 0.85,
							ease: "power2.out",
							transformOrigin: "left center",
							scrollTrigger: {
								trigger: chapter,
								start: "top 65%",
								toggleActions: "play none none reverse",
							},
						}
					);
				});
			});

			const interludes = gsap.utils.toArray<HTMLElement>("[data-story-interlude]");
			interludes.forEach((interlude) => {
				gsap.fromTo(
					interlude,
					{ y: 22 },
					{
						y: 0,
						opacity: 1,
						ease: "none",
						scrollTrigger: {
							trigger: interlude,
							start: "top 68%",
							end: "center 55%",
							scrub: 0.45,
						},
					}
				);
			});
		}, root);

		const refreshFrame = requestAnimationFrame(() => {
			ScrollTrigger.refresh();
		});

		const handleBeforeSwap = () => {
			cancelAnimationFrame(refreshFrame);
			ctx?.revert();
			ctx = null;
		};

		document.addEventListener("astro:before-swap", handleBeforeSwap);

		return () => {
			cancelAnimationFrame(refreshFrame);
			document.removeEventListener("astro:before-swap", handleBeforeSwap);
			ctx?.revert();
		};
	}, []);

	return (
		<div ref={rootRef} className="relative z-10 pb-28 md:pb-36">
			{/* Razor-thin top scroll-progress hairline */}
			<div
				className="pointer-events-none fixed top-0 right-0 left-0 z-40 h-[2px] bg-[#a4deff]/12"
				aria-hidden="true"
			>
				<div
					ref={progressBarRef}
					className="h-full w-full origin-left bg-gradient-to-r from-[#ffc478] via-[#a8ecff] to-[#7ce0ff]"
					style={{ transform: "scaleX(0)" }}
				/>
			</div>

			<div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-10">
				{/* Chapter 00: Full-Width Unboxed Manifesto Opening */}
				<section
					id="story-chapter-00"
					data-story-chapter
					aria-labelledby="story-chapter-00-title"
					className="relative flex min-h-[86svh] flex-col justify-center pt-28 pb-24 md:pt-36 md:pb-36"
				>
					<div
						data-story-numeral
						aria-hidden="true"
						className="pointer-events-none absolute top-16 -left-2 select-none font-pixel text-[132px] leading-none tracking-[0.04em] text-[#7ce0ff]/12 sm:text-[184px] lg:top-20 lg:-left-6 lg:text-[240px]"
					>
						00
					</div>

					<div data-story-prose className="relative z-10 max-w-4xl">
						<p className="font-mono text-xs tracking-[0.24em] text-[#a8ecff] uppercase">
							ABSOLUTE ZERO &deg; / ORIGIN STORY
						</p>

						<h1
							id="story-chapter-00-title"
							className="mt-6 font-pixel text-4xl leading-[1.06] font-medium tracking-[0.02em] text-[#eef8ff] uppercase sm:text-6xl lg:text-7xl"
						>
							Room temp is <span className="text-[#ffc478]">25&deg;C</span>. Everything here is
							baked at <span className="text-[#7ce0ff]">0&deg;</span>.
						</h1>

						<p className="mt-8 max-w-2xl text-base leading-relaxed text-[#cfe8f8] sm:text-lg">
							I build software from scratch with AI in this lab, then put it to work in production.
						</p>

						{/* Thermal drop hairline */}
						<div className="mt-12 max-w-3xl">
							<div className="flex items-baseline justify-between font-mono text-[11px] tracking-[0.18em] uppercase">
								<span className="text-[#ffc478]">25&deg;C AMBIENT</span>
								<span className="text-[#a8c9e0]">FIVE CHAPTERS / 00 TO 04</span>
								<span className="text-[#7ce0ff]">0&deg; PRODUCTION</span>
							</div>
							<div
								data-story-rule
								className="mt-3 h-px w-full bg-gradient-to-r from-[#ffc478]/85 via-[#efe6d5]/55 to-[#7ce0ff]"
								aria-hidden="true"
							/>
						</div>

						{/* Unboxed editorial spec line */}
						<dl className="mt-10 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-10">
							{MANIFESTO_SPECS.map((spec) => (
								<div key={spec.label}>
									<dt className="font-mono text-[10px] tracking-[0.2em] text-[#a8c9e0] uppercase">
										{spec.label}
									</dt>
									<dd className="mt-1.5 font-pixel text-xs tracking-[0.08em] text-[#eef8ff]">
										{spec.value}
									</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				{/* Product Chapters 01..04: Alternating Unboxed Asymmetric Spreads + CryoFlameWrap Cards */}
				{PRODUCT_CHAPTERS.map((ch) => {
					const cover = ch.slug ? images?.[ch.slug] : undefined;
					const isRadio = ch.status === "LIVE · 24/7 RADIO";
					const isComingSoon = ch.status === "COMING SOON";
					const isProseRight = ch.align === "prose-right";

					return (
						<div key={ch.id}>
							<section
								id={ch.id}
								data-story-chapter
								aria-labelledby={`${ch.id}-title`}
								className="relative py-24 md:py-36"
							>
								{/* Giant ghosted scrubbed chapter numeral floating on the abyss */}
								<div
									data-story-numeral
									aria-hidden="true"
									className={`pointer-events-none absolute top-10 select-none font-pixel text-[128px] leading-none tracking-[0.04em] text-[#7ce0ff]/12 sm:text-[176px] lg:top-16 lg:text-[224px] ${
										isProseRight ? "right-0 lg:-right-4" : "left-0 lg:-left-4"
									}`}
								>
									{ch.code}
								</div>

								<div className="relative z-10 grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
									{/* Unboxed Narrative Column */}
									<div
										data-story-prose
										className={`lg:col-span-5 ${
											isProseRight ? "order-1 lg:order-2" : "order-1 lg:order-1"
										}`}
									>
										<div className="flex flex-wrap items-center gap-3">
											<span
												className={`size-2 ${
													isComingSoon ? "bg-[#a8c9e0]/50" : "bg-[#7ce0ff]"
												}`}
												aria-hidden="true"
											/>
											<span className="font-mono text-[11px] tracking-[0.2em] text-[#a8ecff] uppercase">
												{ch.kicker}
											</span>
										</div>

										<h2
											id={`${ch.id}-title`}
											className="mt-5 font-pixel text-3xl leading-[1.12] font-medium tracking-[0.02em] text-[#eef8ff] sm:text-4xl lg:text-[2.6rem]"
										>
											{ch.headline}
										</h2>

										<div
											data-story-rule
											className="mt-6 h-px w-full bg-gradient-to-r from-[#7ce0ff]/85 via-[#a8ecff]/35 to-transparent"
											aria-hidden="true"
										/>

										<p className="mt-6 text-base leading-relaxed text-[#cfe8f8]">
											{ch.body}
										</p>

										{/* Unboxed typographic specs */}
										<dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#a4deff]/18 pt-6 sm:grid-cols-3 lg:grid-cols-1 lg:gap-3.5">
											{ch.specs.map((spec) => (
												<div
													key={spec.label}
													className="flex flex-col gap-0.5 lg:flex-row lg:items-baseline lg:justify-between lg:gap-4"
												>
													<dt className="font-mono text-[10px] tracking-[0.18em] text-[#a8c9e0] uppercase">
														{spec.label}
													</dt>
													<dd className="font-pixel text-xs tracking-[0.06em] text-[#efe6d5]">
														{spec.value}
													</dd>
												</div>
											))}
										</dl>

										{/* Actions */}
										{(ch.href || ch.listenHref) && (
											<div className="mt-8 flex flex-wrap items-center gap-3">
												{ch.listenHref && (
													<a
														href={ch.listenHref}
														target="_blank"
														rel="noopener noreferrer"
														className="inline-flex min-h-11 items-center gap-2.5 bg-[#7ce0ff] px-5 py-2.5 font-pixel text-xs tracking-[0.14em] text-[#04101f] uppercase no-underline transition-colors hover:bg-[#a8ecff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eef8ff]"
													>
														<PlayTriangleIcon className="size-3.5 shrink-0" />
														<span>Listen Live</span>
													</a>
												)}
												{ch.href && (
													<a
														href={ch.href}
														className={`inline-flex min-h-11 items-center gap-2 border px-5 py-2.5 font-pixel text-xs tracking-[0.14em] uppercase no-underline transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7ce0ff] ${
															ch.listenHref
																? "border-[#a4deff]/35 bg-[#020812]/60 text-[#eef8ff] hover:border-[#7ce0ff] hover:text-[#7ce0ff]"
																: "border-[#7ce0ff] bg-[#7ce0ff] text-[#04101f] hover:bg-[#a8ecff]"
														}`}
													>
														<span>{ch.ctaLabel ?? "Inspect"}</span>
														<span aria-hidden="true">&rarr;</span>
													</a>
												)}
											</div>
										)}
									</div>

									{/* CryoFlameWrap Featured Visual Product Card */}
									<div
										data-story-visual
										className={`pt-8 lg:col-span-7 lg:pt-0 ${
											isProseRight ? "order-2 lg:order-1" : "order-2 lg:order-2"
										}`}
									>
										<CryoFlameWrap className="w-full" intensity={ch.flameIntensity}>
											<article className="relative overflow-hidden border border-[#a4deff]/26 bg-[#040d1a]/82 backdrop-blur-md shadow-[0_28px_72px_-20px_rgba(1,3,8,0.92)]">
												{/* Card Top Strip */}
												<div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#a4deff]/20 bg-[#020914]/88 px-5 py-3">
													<div className="flex items-center gap-2.5">
														{ch.iconSrc && (
															<img
																src={ch.iconSrc}
																alt=""
																width={20}
																height={20}
																aria-hidden="true"
																className="size-5 rounded-[3px] border border-[#a4deff]/30 object-contain"
															/>
														)}
														<span className="font-pixel text-xs tracking-[0.14em] text-[#eef8ff]">
															{ch.code} / {ch.title}
														</span>
														<span
															className={`border px-2 py-0.5 font-pixel text-[10px] tracking-[0.14em] uppercase ${
																isComingSoon
																	? "border-[#a4deff]/25 bg-[#041021] text-[#a8c9e0]"
																	: isRadio
																		? "border-[#7ce0ff]/60 bg-[#7ce0ff]/18 text-[#a8ecff]"
																		: "border-[#7ce0ff]/40 bg-[#7ce0ff]/10 text-[#7ce0ff]"
															}`}
														>
															{ch.status}
														</span>
													</div>
													<span className="font-mono text-[11px] tracking-[0.14em] text-[#a8c9e0] uppercase">
														{ch.tempLabel}
													</span>
												</div>

												{/* 16:9 Showcase Visual Stage */}
												<div className="relative aspect-[16/9] w-full overflow-hidden bg-[#020812]">
													{cover ? (
														ch.href ? (
															<a
																href={ch.href}
																aria-label={`Inspect ${ch.title}`}
																className={`group flex h-full w-full items-center justify-center no-underline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7ce0ff] ${
																	cover.isLogo ? "p-8 sm:p-10" : "p-0"
																}`}
															>
																<img
																	src={cover.src}
																	alt={cover.alt}
																	width={cover.width}
																	height={cover.height}
																	loading="lazy"
																	className={
																		cover.isLogo
																			? "max-h-full max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
																			: "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
																	}
																/>
																{isRadio && ch.listenHref && (
																	<span
																		className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#020812]/45"
																		aria-hidden="true"
																	>
																		<span className="flex size-16 items-center justify-center border border-[#7ce0ff]/75 bg-[#04101f]/85 text-[#a8ecff] transition-colors duration-200 group-hover:bg-[#7ce0ff] group-hover:text-[#04101f]">
																			<PlayTriangleIcon className="ml-0.5 size-7" />
																		</span>
																	</span>
																)}
															</a>
														) : (
															<div
																className={`flex h-full w-full items-center justify-center ${
																	cover.isLogo ? "p-8 sm:p-10" : "p-0"
																}`}
															>
																<img
																	src={cover.src}
																	alt={cover.alt}
																	width={cover.width}
																	height={cover.height}
																	loading="lazy"
																	className={
																		cover.isLogo
																			? "max-h-full max-w-full object-contain"
																			: "h-full w-full object-cover"
																	}
																/>
															</div>
														)
													) : isRadio ? (
														<a
															href={ch.listenHref}
															target="_blank"
															rel="noopener noreferrer"
															aria-label="Listen live to AZ-Radi0"
															className="group flex h-full w-full flex-col items-center justify-center gap-4 bg-[#020914] bg-[linear-gradient(rgba(124,224,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(124,224,255,0.07)_1px,transparent_1px)] bg-[length:24px_24px] px-6 text-center no-underline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#7ce0ff]"
														>
															<span className="flex size-16 items-center justify-center border border-[#7ce0ff]/70 bg-[#7ce0ff]/16 text-[#a8ecff] transition-colors duration-200 group-hover:bg-[#7ce0ff] group-hover:text-[#04101f]">
																<PlayTriangleIcon className="ml-0.5 size-7" />
															</span>
															<div>
																<p className="font-pixel text-sm tracking-[0.2em] text-[#a8ecff] uppercase">
																	ON AIR &middot; 192KBPS ICECAST
																</p>
																<p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#efe6d5]/85 uppercase">
																	LLM DJ &middot; LIVE INTROS &middot; REQUESTS
																</p>
															</div>
														</a>
													) : (
														<div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[#020914] bg-[linear-gradient(rgba(124,224,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(124,224,255,0.07)_1px,transparent_1px)] bg-[length:24px_24px] px-6 text-center">
															<span className="font-pixel text-3xl tracking-[0.12em] text-[#7ce0ff]/80 uppercase sm:text-4xl">
																{ch.title}
															</span>
															<span className="font-mono text-[11px] tracking-[0.22em] text-[#efe6d5]/80 uppercase">
																CRYO QUEUE &middot; NEXT IN CHAMBER
															</span>
														</div>
													)}
													<div
														className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020812]/72 via-transparent to-transparent"
														aria-hidden="true"
													/>
												</div>

												{/* Card Bottom Telemetry Bar */}
												<div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#a4deff]/18 bg-[#020914]/82 px-5 py-3">
													<span className="font-mono text-[11px] tracking-[0.14em] text-[#cfe8f8] uppercase">
														{ch.specs[0]?.value}
													</span>
													<span className="font-pixel text-[11px] tracking-[0.12em] text-[#7ce0ff] uppercase">
														{isComingSoon ? "IN QUEUE" : `BUILD ${ch.code}`}
													</span>
												</div>
											</article>
										</CryoFlameWrap>
									</div>
								</div>
							</section>

							{/* Full-Bleed Unboxed Typographic Interlude */}
							{ch.showInterludeAfter && (
								<aside
									data-story-interlude
									aria-label="The 0 in the name"
									className="py-14 md:py-24"
								>
									<div className="border-y border-[#a4deff]/18 py-12 md:py-16">
										<p className="font-mono text-[11px] tracking-[0.24em] text-[#a8c9e0] uppercase">
											THE 0 IN THE NAME
										</p>
										<p className="mt-4 max-w-4xl font-pixel text-2xl leading-[1.2] tracking-[0.03em] text-[#eef8ff] uppercase sm:text-4xl lg:text-5xl">
											If I ship it from this lab, there&apos;s a <span className="text-[#7ce0ff]">0</span> in the name.
										</p>
									</div>
								</aside>
							)}
						</div>
					);
				})}

				{/* Quiet Editorial Sign-Off */}
				<footer className="border-t border-[#a4deff]/18 pt-8">
					<div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.2em] text-[#a8c9e0] uppercase">
						<span>ABSOLUTE ZERO &deg; / END OF DISPATCH</span>
						<span className="text-[#7ce0ff]">0.0&deg; STEADY STATE</span>
					</div>
				</footer>
			</div>
		</div>
	);
}
