import{r as e}from"./rolldown-runtime.BLXQ4ufn.js";import{t}from"./react.CV8pkG9t.js";import{t as n}from"./jsx-runtime.DeJmsdMv.js";var r=e(t(),1),i=n(),a=[{id:`discovery`,index:`01`,title:`Discovery & Design`,shortTitle:`Discovery`,subtitle:`Specs, user flows & system states`,lane:`work`,laneLabel:`DEFINE`,accent:`coral`,role:`Translates product briefs, Jira tickets, and RFCs into concrete user flows, edge-case states, and design-system specs before code starts.`,tools:[`Figma`,`RFCs & Specs`,`Design Tokens`,`WCAG Audits`],outputs:[`Problem statement`,`Interactive flow & states`,`Acceptance criteria`],gridClass:`lg:col-start-1 lg:row-start-1`},{id:`architecture`,index:`02`,title:`Architecture`,shortTitle:`Architecture`,subtitle:`Contracts, schemas & boundaries`,lane:`work`,laneLabel:`MODEL`,accent:`blue`,role:`Locks down API contracts, relational schemas, state boundaries, and rendering strategies so frontend and backend tracks run in parallel cleanly.`,tools:[`TypeScript`,`OpenAPI / Zod`,`SQL / Prisma`,`Astro Islands`],outputs:[`Typed API contracts`,`Data model & migrations`,`Component boundaries`],gridClass:`lg:col-start-1 lg:row-start-2`},{id:`engineering`,index:`03`,title:`Frontend & Backend`,shortTitle:`Engineering`,subtitle:`UI craft, APIs & data persistence`,lane:`work`,laneLabel:`BUILD`,accent:`sage`,role:`Builds responsive, keyboard-accessible interfaces alongside typed endpoints, real database queries, and resilient error handling.`,tools:[`React`,`Astro`,`Node / Postgres`,`Tailwind CSS`],outputs:[`Accessible UI modules`,`Production API endpoints`,`Type-safe state layer`],gridClass:`lg:col-start-2 lg:row-start-1`},{id:`ai-automation`,index:`04`,title:`AI & Automation`,shortTitle:`AI Tooling`,subtitle:`Agent workflows & human review`,lane:`review`,laneLabel:`ACCELERATE`,accent:`ochre`,role:`Uses custom skills, MCP tools, and scoped agent workflows to prototype faster and automate repetitive checks—always gated by human code review.`,tools:[`Custom Skills`,`MCP Servers`,`Prompt Evals`,`Code Review`],outputs:[`Rapid prototypes`,`Automated refactors`,`Verified PR diffs`],gridClass:`lg:col-start-2 lg:row-start-2`},{id:`qa-security`,index:`05`,title:`QA & Security`,shortTitle:`QA & Security`,subtitle:`Typechecks, a11y & hardening`,lane:`review`,laneLabel:`VERIFY GATE`,accent:`blue`,role:`Runs strict TypeScript checks, contrast and keyboard audits, input validation reviews, and edge-case tests before anything reaches main.`,tools:[`tsc / Astro Check`,`Playwright`,`OWASP Checks`,`Contrast Audit`],outputs:[`Zero-error builds`,`Verified a11y states`,`Hardened boundaries`],gridClass:`lg:col-start-3 lg:row-start-1`},{id:`cicd-deploy`,index:`06`,title:`CI/CD Deploy`,shortTitle:`CI/CD Deploy`,subtitle:`Automated pipelines & rollouts`,lane:`ship`,laneLabel:`RELEASE`,accent:`teal`,role:`Ships through deterministic CI pipelines with preview environments, bundle checks, and repeatable zero-downtime deployments.`,tools:[`GitHub Actions`,`Docker`,`Edge / CDN`,`Preview Builds`],outputs:[`Reproducible artifacts`,`Staged previews`,`Production release`],gridClass:`lg:col-start-3 lg:row-start-2`},{id:`monitoring`,index:`07`,title:`Monitor & Iterate`,shortTitle:`Monitor`,subtitle:`Telemetry, logs & next cycle`,lane:`loop`,laneLabel:`OPERATE`,accent:`coral`,role:`Tracks real-world latency, Core Web Vitals, and error budgets after release, feeding concrete findings directly back into the next discovery cycle.`,tools:[`Web Vitals`,`Error Telemetry`,`Logs & Traces`,`Post-Release Notes`],outputs:[`Regression alerts`,`Perf baselines`,`Next-cycle priorities`],gridClass:`lg:col-start-4 lg:row-start-1 lg:row-span-2 lg:self-center`}],o=[{id:`disc-arch`,from:`discovery`,to:`architecture`,kind:`work`,wave:0},{id:`disc-eng`,from:`discovery`,to:`engineering`,kind:`work`,wave:1},{id:`arch-eng`,from:`architecture`,to:`engineering`,kind:`work`,wave:1},{id:`arch-ai`,from:`architecture`,to:`ai-automation`,kind:`work`,wave:1},{id:`ai-eng`,from:`ai-automation`,to:`engineering`,kind:`review`,wave:2},{id:`eng-qa`,from:`engineering`,to:`qa-security`,kind:`review`,wave:2},{id:`ai-qa`,from:`ai-automation`,to:`qa-security`,kind:`review`,wave:2},{id:`qa-cicd`,from:`qa-security`,to:`cicd-deploy`,kind:`ship`,wave:3},{id:`cicd-mon`,from:`cicd-deploy`,to:`monitoring`,kind:`ship`,wave:4},{id:`mon-disc-loop`,from:`monitoring`,to:`discovery`,kind:`loop`,wave:5,isFeedback:!0}],s={work:{label:`Build & Spec`,colorVar:`var(--ep-pipe-work)`,textVar:`var(--ep-text-work)`},review:{label:`Review Gate`,colorVar:`var(--ep-pipe-review)`,textVar:`var(--ep-text-review)`},ship:{label:`Release Pipe`,colorVar:`var(--ep-pipe-ship)`,textVar:`var(--ep-text-ship)`},loop:{label:`Feedback Loop`,colorVar:`var(--ep-pipe-loop)`,textVar:`var(--ep-text-loop)`}},c=Object.fromEntries(a.map(e=>[e.id,e]));function l(e,t,n,r,i){let a=r-t;if(Math.abs(a)<3)return`M${e.toFixed(1)} ${t.toFixed(1)} H${n.toFixed(1)}`;let o=Math.max(0,Math.min(12,Math.abs(a)/2,Math.abs(i-e)/2,Math.abs(n-i)/2)),s=a>0?1:-1,c=i>=e?1:-1,l=n>=i?1:-1;return[`M${e.toFixed(1)} ${t.toFixed(1)}`,`H${(i-c*o).toFixed(1)}`,`Q${i.toFixed(1)} ${t.toFixed(1)} ${i.toFixed(1)} ${(t+s*o).toFixed(1)}`,`V${(r-s*o).toFixed(1)}`,`Q${i.toFixed(1)} ${r.toFixed(1)} ${(i+l*o).toFixed(1)} ${r.toFixed(1)}`,`H${n.toFixed(1)}`].join(` `)}function u({id:e,active:t}){switch(e){case`discovery`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`3`,y:`4`,width:`26`,height:`22`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`3`,y:`4`,width:`26`,height:`6`,fill:`var(--f-coral)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`line`,{x1:`7`,y1:`15`,x2:`22`,y2:`15`,stroke:`var(--f-ink)`,strokeWidth:`1.5`}),(0,i.jsx)(`line`,{x1:`7`,y1:`20`,x2:`17`,y2:`20`,stroke:`var(--f-muted)`,strokeWidth:`1.5`}),(0,i.jsx)(`path`,{d:`M27 29 L38 12 L41 14 L30 31 L25 32 Z`,fill:`var(--f-ochre)`,stroke:`var(--f-ink)`,strokeWidth:`1.5`,strokeLinejoin:`round`})]});case`architecture`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`4`,y:`4`,width:`14`,height:`10`,fill:`var(--f-blue)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`26`,y:`4`,width:`14`,height:`10`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`15`,y:`22`,width:`14`,height:`10`,fill:`var(--f-sage)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`path`,{d:`M11 14 V18 H33 V14 M22 18 V22`,fill:`none`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`circle`,{cx:`22`,cy:`18`,r:`2.2`,fill:`var(--f-ink)`})]});case`engineering`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`3`,y:`5`,width:`23`,height:`19`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`3`,y:`5`,width:`23`,height:`5`,fill:`var(--f-sage)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`path`,{d:`M9 17 L12 14 L9 11 M15 17 H21`,fill:`none`,stroke:`var(--f-ink)`,strokeWidth:`1.5`,strokeLinecap:`square`}),(0,i.jsx)(`ellipse`,{cx:`33.5`,cy:`15`,rx:`7.5`,ry:`3.2`,fill:`var(--f-ochre)`,stroke:`var(--f-ink)`,strokeWidth:`1.5`}),(0,i.jsx)(`path`,{d:`M26 15 V27 C26 29 41 29 41 27 V15`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.5`}),(0,i.jsx)(`path`,{d:`M26 21 C26 23 41 23 41 21`,fill:`none`,stroke:`var(--f-ink)`,strokeWidth:`1.4`})]});case`ai-automation`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`4`,y:`8`,width:`20`,height:`20`,fill:`var(--f-ochre)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`circle`,{cx:`14`,cy:`18`,r:`4`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.5`}),(0,i.jsx)(`path`,{d:`M24 18 H30`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`g`,{transform:`translate(34, 18)`,children:(0,i.jsxs)(`g`,{className:t?`ep-gear ep-gear-active`:`ep-gear`,children:[(0,i.jsx)(`circle`,{cx:`0`,cy:`0`,r:`6`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.5`}),(0,i.jsx)(`circle`,{cx:`0`,cy:`0`,r:`2.2`,fill:`var(--f-ink)`}),(0,i.jsx)(`path`,{d:`M0 -8 V-6 M0 6 V8 M-8 0 H-6 M6 0 H8 M-5.6 -5.6 L-4.2 -4.2 M4.2 4.2 L5.6 5.6 M5.6 -5.6 L4.2 -4.2 M-4.2 4.2 L-5.6 5.6`,stroke:`var(--f-ink)`,strokeWidth:`1.5`})]})})]});case`qa-security`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`path`,{d:`M22 4 L36 9 V18 C36 25 29.5 30 22 33 C14.5 30 8 25 8 18 V9 Z`,fill:`var(--f-blue)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`,strokeLinejoin:`miter`}),(0,i.jsx)(`path`,{d:`M22 8 L32 11.5 V18 C32 23 27.5 26.8 22 29 C16.5 26.8 12 23 12 18 V11.5 Z`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.3`}),(0,i.jsx)(`path`,{d:`M17 18.5 L20.5 22 L27.5 14.5`,fill:`none`,stroke:`var(--f-teal)`,strokeWidth:`2`,strokeLinecap:`square`})]});case`cicd-deploy`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`4`,y:`10`,width:`12`,height:`16`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`20`,y:`10`,width:`12`,height:`16`,fill:`var(--f-sage)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`path`,{d:`M16 18 H20 M32 18 H40 M36 14 L40 18 L36 22`,fill:`none`,stroke:`var(--f-ink)`,strokeWidth:`1.7`,strokeLinejoin:`miter`}),(0,i.jsx)(`line`,{x1:`7`,y1:`15`,x2:`13`,y2:`15`,stroke:`var(--f-ink)`,strokeWidth:`1.4`}),(0,i.jsx)(`line`,{x1:`7`,y1:`20`,x2:`13`,y2:`20`,stroke:`var(--f-muted)`,strokeWidth:`1.4`})]});case`monitoring`:return(0,i.jsxs)(`svg`,{viewBox:`0 0 44 36`,className:`ep-glyph`,"aria-hidden":`true`,focusable:`false`,children:[(0,i.jsx)(`rect`,{x:`4`,y:`5`,width:`36`,height:`26`,fill:`var(--f-card)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`rect`,{x:`4`,y:`5`,width:`36`,height:`5`,fill:`var(--f-coral)`,stroke:`var(--f-ink)`,strokeWidth:`1.6`}),(0,i.jsx)(`path`,{d:`M8 22 H14 L17 14 L21 26 L25 18 L28 22 H36`,fill:`none`,stroke:`var(--f-teal)`,strokeWidth:`1.9`,strokeLinejoin:`miter`})]})}}var d=`
.ep-schematic {
	--f-card: #fffdf6;
	--f-ink: #242c2a;
	--ep-focus: #53242a;
	--ep-shadow: rgba(36, 44, 42, .22);
	--ep-offset-plate: #e9a295;
	--ep-track-opacity: .95;
	--ep-track-highlight-opacity: 1;
	--ep-glow-peak: .20;
	--ep-core-peak: .76;
	--f-muted: #4d5a57;
	--f-coral: #e9a295;
	--f-blue: #7ca7c7;
	--f-sage: #98b496;
	--f-ochre: #f0c467;
	--f-teal: #1b544d;
	--f-hole: var(--paper, #f2efe7);
	--ep-surface: #f7f3e8;
	--ep-border-soft: rgba(36, 44, 42, 0.2);

	--ep-pipe-work: #0e5246;
	--ep-pipe-review: #6b4400;
	--ep-pipe-ship: #1d466b;
	--ep-pipe-loop: #8f2616;

	--ep-text-work: #0e5246;
	--ep-text-review: #6b4400;
	--ep-text-ship: #1d466b;
	--ep-text-loop: #8f2616;

	overflow-x: clip;
}

.dark .ep-schematic,
[data-theme="dark"] .ep-schematic {
	--f-card: #212b2c;
	--f-ink: #efe7d5;
	--ep-focus: #ffd18a;
	--ep-shadow: rgba(14, 16, 15, .64);
	--ep-offset-plate: #69403b;
	--ep-track-opacity: .65;
	--ep-track-highlight-opacity: .85;
	--ep-glow-peak: .14;
	--ep-core-peak: .70;
	--f-muted: #b7c4ba;
	--f-coral: #c97f73;
	--f-blue: #6894b5;
	--f-sage: #7ea383;
	--f-ochre: #dfb359;
	--f-teal: #8cd1c2;
	--f-hole: var(--background, #17140f);
	--ep-surface: #1b2223;
	--ep-border-soft: rgba(239, 231, 213, 0.22);

	--ep-pipe-work: #63c7b4;
	--ep-pipe-review: #f3cb7c;
	--ep-pipe-ship: #8cc2eb;
	--ep-pipe-loop: #f59482;

	--ep-text-work: #79d4c3;
	--ep-text-review: #f5d28b;
	--ep-text-ship: #9bcbf0;
	--ep-text-loop: #f7a292;
}
`,f=`${d}

.ep-plaque {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.28rem 0.78rem 0.24rem;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.7rem;
	font-weight: 800;
	letter-spacing: 0.14em;
	line-height: 1.1;
	text-transform: uppercase;
	transform: skewX(-7deg) rotate(-1deg);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}

.ep-legend-pill {
	display: inline-flex;
	align-items: center;
	gap: 0.45rem;
	padding: 0.24rem 0.58rem;
	background: var(--f-card);
	border: 1.5px solid var(--f-ink);
	box-shadow: 1px 1px 0 var(--ep-shadow);
}

.ep-card {
	position: relative;
	z-index: 1;
	width: 100%;
	min-height: 112px;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	text-align: left;
	padding: 0.85rem 0.9rem;
	border-radius: 0;
	cursor: pointer;
	transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 180ms cubic-bezier(0.22, 1, 0.36, 1);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}

.ep-card:hover,
.ep-card:focus-visible {
	transform: translate(-2px, -2px);
	box-shadow: 3px 3px 0 var(--ep-shadow);
	outline: none;
}

.ep-card:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

.ep-card[data-active="true"] {
	transform: translate(-2px, -2px);
	box-shadow: 3px 3px 0 var(--ep-shadow);
}

.ep-card-offset-wrap {
	position: relative;
	z-index: 1;
}

.ep-card-offset-plate {
	position: absolute;
	inset: 8px -8px -8px 8px;
	background: var(--ep-offset-plate);
	border: 1.8px solid var(--f-ink);
	z-index: 0;
	pointer-events: none;
}

.ep-glyph {
	width: 44px;
	height: 36px;
	display: block;
	flex-shrink: 0;
}

.ep-gear {
	transform-origin: 0px 0px;
}

.ep-gear-active {
	animation: ep-gear-spin 1.8s cubic-bezier(0.22, 1, 0.36, 1) 1;
}

@keyframes ep-gear-spin {
	from { transform: rotate(0deg); }
	to { transform: rotate(180deg); }
}

.ep-pipe-track {
	fill: none;
	stroke-width: 2.2;
	opacity: var(--ep-track-opacity);
	transition: opacity 200ms ease, stroke-width 200ms ease;
}

.ep-pipe-group[data-highlighted="true"] .ep-pipe-track {
	opacity: var(--ep-track-highlight-opacity);
	stroke-width: 2.8;
}

.ep-pipe-group[data-dimmed="true"] .ep-pipe-track {
	stroke-width: 1.8;
	stroke-dasharray: 4 3;
}

.ep-pipe-glow {
	--ep-pulse-peak: var(--ep-glow-peak);
	fill: none;
	stroke-width: 4.5;
	stroke-dasharray: 16 120;
	stroke-dashoffset: 116;
	stroke-linecap: round;
	opacity: 0;
}

.ep-pipe-core {
	--ep-pulse-peak: var(--ep-core-peak);
	fill: none;
	stroke-width: 2.9;
	stroke-dasharray: 16 120;
	stroke-dashoffset: 116;
	stroke-linecap: round;
	opacity: 0;
}

.ep-pipe-pulse-run {
	animation: ep-pipe-once 1.45s cubic-bezier(0.22, 1, 0.36, 1) 1 forwards;
}

@keyframes ep-pipe-once {
	0% {
		stroke-dashoffset: 116;
		opacity: 0;
	}
	12% {
		opacity: var(--ep-pulse-peak);
	}
	84% {
		opacity: var(--ep-pulse-peak);
	}
	100% {
		stroke-dashoffset: -20;
		opacity: 0;
	}
}

.ep-telemetry {
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	box-shadow: 2px 2px 0 var(--ep-shadow);
	color: var(--f-ink);
}

.ep-replay-btn {
	min-height: 44px;
	padding: 0.45rem 0.9rem;
	background: var(--f-card);
	border: 1.8px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.72rem;
	font-weight: 700;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	box-shadow: 1px 1px 0 var(--ep-shadow);
	cursor: pointer;
	transition: transform 150ms ease, box-shadow 150ms ease;
}

.ep-replay-btn:hover,
.ep-replay-btn:focus-visible {
	transform: translate(-1px, -1px);
	box-shadow: 2px 2px 0 var(--ep-shadow);
	outline: none;
}

.ep-replay-btn:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

.ep-nav-chip {
	min-height: 44px;
	padding: 0.35rem 0.7rem;
	background: var(--ep-surface);
	border: 1.5px solid var(--f-ink);
	color: var(--f-ink);
	font-family: var(--font-geist-mono);
	font-size: 0.72rem;
	font-weight: 600;
	cursor: pointer;
	transition: transform 140ms ease, background-color 140ms ease;
}

@media (min-width: 640px) {
	.ep-nav-chip {
		min-height: 36px;
		padding: 0.25rem 0.65rem;
	}
}

.ep-nav-chip:hover,
.ep-nav-chip:focus-visible {
	transform: translateY(-1px);
	background: var(--f-card);
	outline: none;
}

.ep-nav-chip:focus-visible {
	outline: 2px solid var(--ep-focus);
	outline-offset: 4px;
}

@media (prefers-reduced-motion: reduce) {
	.ep-pipe-pulse-run,
	.ep-gear-active {
		animation: none !important;
	}
	.ep-pipe-glow,
	.ep-pipe-core {
		display: none !important;
	}
	.ep-card,
	.ep-replay-btn,
	.ep-nav-chip {
		transition: none !important;
	}
}
`;function p(){let e=`ep-pipe-blur-${(0,r.useId)().replace(/:/g,``)}`,t=(0,r.useRef)(null),n=(0,r.useRef)(null),d=(0,r.useRef)({}),[p,m]=(0,r.useState)(`discovery`),[h,g]=(0,r.useState)(null),[_,v]=(0,r.useState)(!1),[y,b]=(0,r.useState)(0),[x,S]=(0,r.useState)(`all`),[C,w]=(0,r.useState)({width:0,height:0}),[T,E]=(0,r.useState)([]),D=h??p,O=c[D],k=(0,r.useMemo)(()=>{let e=new Set;for(let t of o)(t.from===D||t.to===D)&&e.add(t.id);return e},[D]),A=(0,r.useMemo)(()=>o.filter(e=>e.to===D).map(e=>({edge:e,stage:c[e.from]})),[D]),j=(0,r.useMemo)(()=>o.filter(e=>e.from===D).map(e=>({edge:e,stage:c[e.to]})),[D]),M=(0,r.useCallback)(()=>{let e=n.current;if(!e)return;let t=e.getBoundingClientRect();if(t.width===0||t.height===0)return;let r={},i=0;for(let e of a){let n=d.current[e.id];if(!n)continue;let a=n.getBoundingClientRect(),o=a.left-t.left,s=a.top-t.top,c=o+a.width,l=s+a.height;r[e.id]={left:o,right:c,top:s,bottom:l,cx:o+a.width/2,cy:s+a.height/2,width:a.width,height:a.height},l>i&&(i=l)}let s=t.width<640,c=[];o.forEach((e,n)=>{let a=r[e.from],o=r[e.to];if(!a||!o)return;if(e.isFeedback){if(s){let n=Math.max(a.right+14,t.width-10),r=a.right,i=a.cy,s=o.right+2,l=o.cy,u=[`M${r.toFixed(1)} ${i.toFixed(1)}`,`H${(n-10).toFixed(1)}`,`Q${n.toFixed(1)} ${i.toFixed(1)} ${n.toFixed(1)} ${(i-10).toFixed(1)}`,`V${(l+10).toFixed(1)}`,`Q${n.toFixed(1)} ${l.toFixed(1)} ${(n-10).toFixed(1)} ${l.toFixed(1)}`,`H${s.toFixed(1)}`].join(` `);c.push({edge:e,d:u,startX:r,startY:i,endX:s,endY:l,arrowAngle:180,labelPos:{x:n,y:(i+l)/2,vertical:!0}})}else{let t=a.cx,n=a.bottom+8,r=Math.max(8,o.left-18),s=o.left-2,l=o.cy,u=i+32,d=[`M${t.toFixed(1)} ${n.toFixed(1)}`,`V${(u-12).toFixed(1)}`,`Q${t.toFixed(1)} ${u.toFixed(1)} ${(t-12).toFixed(1)} ${u.toFixed(1)}`,`H${(r+12).toFixed(1)}`,`Q${r.toFixed(1)} ${u.toFixed(1)} ${r.toFixed(1)} ${(u-12).toFixed(1)}`,`V${(l+12).toFixed(1)}`,`Q${r.toFixed(1)} ${l.toFixed(1)} ${(r+12).toFixed(1)} ${l.toFixed(1)}`,`H${s.toFixed(1)}`].join(` `);c.push({edge:e,d,startX:t,startY:n,endX:s,endY:l,arrowAngle:0,labelPos:{x:(t+r)/2,y:u,vertical:!1}})}return}if(Math.abs(a.cx-o.cx)<36){let t=o.cy>a.cy,n=e.id===`ai-eng`?10:0,r=a.cx+n,i=t?a.bottom:a.top,s=t?o.top-2:o.bottom+2,l=`M${r.toFixed(1)} ${i.toFixed(1)} V${s.toFixed(1)}`;c.push({edge:e,d:l,startX:r,startY:i,endX:r,endY:s,arrowAngle:t?90:-90});return}let u=o.cx>a.cx,d=u?a.right:a.left,f=u?o.left-2:o.right+2,p=e.id===`disc-eng`?-8:e.id===`arch-eng`?8:0,m=e.id===`arch-eng`||e.id===`ai-qa`?14:e.id===`eng-qa`?-8:0,h=a.cy+p,g=o.cy+m,_=Math.abs(f-d),v=(n%3-1)*Math.min(6,_*.14),y=l(d,h,f,g,(d+f)/2+v);c.push({edge:e,d:y,startX:d,startY:h,endX:f,endY:g,arrowAngle:u?0:180})}),w({width:t.width,height:Math.max(t.height,i+(s?12:56))}),E(c)},[]);(0,r.useEffect)(()=>{let e=n.current;if(!e)return;let t=0,r=()=>{cancelAnimationFrame(t),t=requestAnimationFrame(M)};r();let i=new ResizeObserver(r);return i.observe(e),window.addEventListener(`resize`,r),()=>{cancelAnimationFrame(t),i.disconnect(),window.removeEventListener(`resize`,r)}},[M]),(0,r.useEffect)(()=>{let e=t.current;if(!e)return;let n=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(v(!0),S(`all`),b(e=>e+1),n.disconnect())},{threshold:.2});return n.observe(e),()=>n.disconnect()},[]);let N=(0,r.useCallback)((e,t)=>{t?m(e):g(e),S(e),b(e=>e+1)},[]),P=(0,r.useCallback)(()=>{g(null),S(`all`),b(e=>e+1)},[]);return(0,i.jsxs)(`div`,{ref:t,className:`ep-schematic w-full`,children:[(0,i.jsx)(`style`,{children:f}),(0,i.jsxs)(`div`,{className:`mb-6 flex flex-wrap items-center justify-between gap-4 border-b-[1.5px] border-[var(--ep-border-soft)] pb-4`,children:[(0,i.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4`,children:[(0,i.jsxs)(`span`,{className:`ep-plaque`,children:[(0,i.jsx)(`span`,{className:`inline-block size-2 bg-[var(--ep-pipe-work)]`,"aria-hidden":`true`}),`SCHEMATIC // 07 STAGES`]}),(0,i.jsx)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs font-mono`,children:Object.keys(s).map(e=>(0,i.jsxs)(`span`,{className:`ep-legend-pill font-bold`,style:{color:s[e].textVar},children:[(0,i.jsx)(`span`,{className:`inline-block h-[3px] w-4 shrink-0`,style:{backgroundColor:s[e].colorVar},"aria-hidden":`true`}),s[e].label]},e))})]}),(0,i.jsxs)(`button`,{type:`button`,onClick:P,className:`ep-replay-btn inline-flex items-center gap-2`,"aria-label":`Replay workflow signal pulse across all stages`,children:[(0,i.jsx)(`span`,{className:`inline-block size-2 bg-[var(--ep-pipe-loop)]`,"aria-hidden":`true`}),`Replay signal`]})]}),(0,i.jsxs)(`div`,{ref:n,className:`relative w-full pb-12 sm:pb-16 pr-7 sm:pr-0 sm:pl-7`,onMouseLeave:()=>g(null),children:[(0,i.jsxs)(`svg`,{className:`pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible`,width:C.width||void 0,height:C.height||void 0,viewBox:C.width>0?`0 0 ${C.width} ${C.height}`:void 0,"aria-hidden":`true`,children:[(0,i.jsx)(`defs`,{children:(0,i.jsx)(`filter`,{id:e,x:`-25%`,y:`-25%`,width:`150%`,height:`150%`,children:(0,i.jsx)(`feGaussianBlur`,{stdDeviation:`2`})})}),T.map(t=>{let n=s[t.edge.kind].colorVar,r=s[t.edge.kind].textVar,a=k.has(t.edge.id),o=h!==null&&!a,c=_&&y>0&&(x===`all`||t.edge.from===x||t.edge.to===x),l=x===`all`?t.edge.wave*170:0;return(0,i.jsxs)(`g`,{className:`ep-pipe-group`,"data-highlighted":a?`true`:`false`,"data-dimmed":o?`true`:`false`,children:[(0,i.jsx)(`path`,{d:t.d,className:`ep-pipe-track`,stroke:n}),c&&(0,i.jsxs)(`g`,{children:[(0,i.jsx)(`path`,{d:t.d,pathLength:100,className:`ep-pipe-glow ep-pipe-pulse-run`,stroke:n,filter:`url(#${e})`,style:{animationDelay:`${l}ms`}}),(0,i.jsx)(`path`,{d:t.d,pathLength:100,className:`ep-pipe-core ep-pipe-pulse-run`,stroke:n,style:{animationDelay:`${l}ms`}})]},`${t.edge.id}-${y}`),(0,i.jsx)(`circle`,{cx:t.startX,cy:t.startY,r:a?3.4:2.5,fill:n}),(0,i.jsx)(`g`,{transform:`translate(${t.endX.toFixed(1)}, ${t.endY.toFixed(1)}) rotate(${t.arrowAngle})`,children:(0,i.jsx)(`path`,{d:`M-7 -4 L0 0 L-7 4 Z`,fill:n})}),t.labelPos&&!t.labelPos.vertical&&(0,i.jsxs)(`g`,{transform:`translate(${t.labelPos.x.toFixed(1)}, ${t.labelPos.y.toFixed(1)})`,children:[(0,i.jsx)(`rect`,{x:`-96`,y:`-12`,width:`192`,height:`24`,fill:`var(--f-card)`,stroke:n,strokeWidth:`1.8`}),(0,i.jsx)(`text`,{x:`0`,y:`4`,textAnchor:`middle`,fill:r,fontFamily:`var(--font-geist-mono)`,fontSize:`10.5`,fontWeight:`700`,letterSpacing:`1.1`,children:`FEEDBACK & ITERATION LOOP`})]})]},t.edge.id)})]}),(0,i.jsx)(`div`,{role:`list`,"aria-label":`Development process stages`,className:`relative z-10 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 lg:gap-x-10 lg:gap-y-8`,children:a.map(e=>{let t=e.id===D,n=s[e.lane],r=e.id===`monitoring`,a=(0,i.jsxs)(`button`,{ref:t=>{d.current[e.id]=t},type:`button`,onClick:()=>N(e.id,!0),onMouseEnter:()=>N(e.id,!1),onFocus:()=>N(e.id,!0),"aria-pressed":p===e.id,"aria-controls":`ep-process-telemetry`,"data-active":t?`true`:`false`,className:`ep-card flex flex-col justify-between gap-3`,children:[(0,i.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,i.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,i.jsx)(`span`,{className:`font-mono text-[11px] font-extrabold tracking-[0.12em] text-[var(--f-muted)]`,children:e.index}),(0,i.jsx)(`span`,{className:`border border-current px-1.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.1em]`,style:{color:n.textVar},children:e.laneLabel})]}),(0,i.jsx)(u,{id:e.id,active:t})]}),(0,i.jsxs)(`div`,{children:[(0,i.jsx)(`h3`,{className:`text-base font-bold leading-snug tracking-[-0.02em] text-[var(--f-ink)]`,children:e.title}),(0,i.jsx)(`p`,{className:`mt-0.5 text-xs leading-relaxed text-[var(--f-muted)]`,children:e.subtitle})]})]});return(0,i.jsx)(`div`,{role:`listitem`,className:e.gridClass,children:r?(0,i.jsxs)(`div`,{className:`ep-card-offset-wrap`,children:[(0,i.jsx)(`div`,{className:`ep-card-offset-plate`,"aria-hidden":`true`}),a]}):a},e.id)})})]}),(0,i.jsxs)(`div`,{id:`ep-process-telemetry`,"aria-live":`polite`,className:`ep-telemetry mt-4 p-5 sm:p-6`,children:[(0,i.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-4 border-b-[1.5px] border-[var(--ep-border-soft)] pb-4`,children:[(0,i.jsxs)(`div`,{className:`flex items-center gap-3.5`,children:[(0,i.jsx)(`div`,{className:`border-[1.6px] border-[var(--f-ink)] bg-[var(--ep-surface)] p-1.5`,children:(0,i.jsx)(u,{id:O.id,active:!0})}),(0,i.jsxs)(`div`,{children:[(0,i.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,i.jsxs)(`span`,{className:`font-mono text-xs font-extrabold tracking-[0.12em] text-[var(--f-muted)]`,children:[`STAGE `,O.index,` / 07`]}),(0,i.jsx)(`span`,{className:`border border-current px-2 py-0.5 font-mono text-[10.5px] font-bold tracking-[0.1em]`,style:{color:s[O.lane].textVar},children:s[O.lane].label.toUpperCase()})]}),(0,i.jsx)(`h3`,{className:`mt-1 text-xl font-bold tracking-[-0.03em] text-[var(--f-ink)] sm:text-2xl`,children:O.title})]})]}),(0,i.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 font-mono text-xs`,children:[A.length>0&&(0,i.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,i.jsx)(`span`,{className:`text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--f-muted)]`,children:`In:`}),A.map(({edge:e,stage:t})=>(0,i.jsxs)(`button`,{type:`button`,onClick:()=>N(t.id,!0),className:`ep-nav-chip`,children:[t.index,` `,t.shortTitle]},e.id))]}),j.length>0&&(0,i.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,i.jsx)(`span`,{className:`text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--f-muted)]`,children:`Out:`}),j.map(({edge:e,stage:t})=>(0,i.jsxs)(`button`,{type:`button`,onClick:()=>N(t.id,!0),className:`ep-nav-chip`,children:[t.index,` `,t.shortTitle,` →`]},e.id))]})]})]}),(0,i.jsxs)(`div`,{className:`mt-4 grid grid-cols-1 gap-5 md:grid-cols-12`,children:[(0,i.jsxs)(`div`,{className:`md:col-span-5`,children:[(0,i.jsx)(`p`,{className:`font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]`,children:`Role in pipeline`}),(0,i.jsx)(`p`,{className:`mt-1.5 text-sm leading-relaxed text-[var(--f-ink)]`,children:O.role})]}),(0,i.jsxs)(`div`,{className:`md:col-span-4`,children:[(0,i.jsx)(`p`,{className:`font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]`,children:`Tools & methods`}),(0,i.jsx)(`div`,{className:`mt-2 flex flex-wrap gap-1.5`,children:O.tools.map(e=>(0,i.jsx)(`span`,{className:`border-[1.4px] border-[var(--f-ink)] bg-[var(--ep-surface)] px-2 py-0.5 font-mono text-xs font-semibold text-[var(--f-ink)]`,children:e},e))})]}),(0,i.jsxs)(`div`,{className:`md:col-span-3`,children:[(0,i.jsx)(`p`,{className:`font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--f-muted)]`,children:`Concrete outputs`}),(0,i.jsx)(`ul`,{className:`mt-1.5 space-y-1 text-sm text-[var(--f-ink)]`,children:O.outputs.map(e=>(0,i.jsxs)(`li`,{className:`flex items-start gap-2`,children:[(0,i.jsx)(`span`,{className:`mt-1.5 inline-block size-1.5 shrink-0`,style:{backgroundColor:s[O.lane].colorVar},"aria-hidden":`true`}),(0,i.jsx)(`span`,{children:e})]},e))})]})]})]})]})}var m=[`UX`,`Copy`,`Frontend`,`Backend`,`Security`,`Creative`],h=`${d}
.ai-process {
	container-type: inline-size;
	color: var(--f-ink);
}
.ai-process-flow {
	--stage-gap: 1.5rem;
	display: grid;
	grid-template-columns: minmax(0, 1fr);
	gap: var(--stage-gap);
	align-items: center;
}
.ai-process-stage {
	--stage-signal: var(--ep-pipe-work);
	position: relative;
	min-width: 0;
	padding: .75rem;
	border: 1.5px solid var(--f-ink);
	border-block-start: 3px solid var(--stage-signal);
	background: var(--f-card);
	box-shadow: 2px 2px 0 var(--ep-shadow);
}
.ai-process-stage--review {
	--stage-signal: var(--ep-pipe-review);
}
.ai-process-stage--release {
	--stage-signal: var(--ep-pipe-ship);
}
.ai-process-stage:not(:last-child)::after {
	content: "";
	position: absolute;
	inset-block-start: calc(100% + 1.5px);
	inset-inline-start: calc(50% - 1px);
	width: 2px;
	height: var(--stage-gap);
	background: var(--stage-signal);
}
.ai-process-stage > p, .ai-process-gates { color: var(--f-muted); }
.ai-process-stage > .ai-process-feedback {
	color: var(--ep-text-loop);
}
.ai-process-return {
	position: absolute;
	inset-block-start: calc(-1 * var(--stage-gap) - 3px);
	inset-inline-start: calc(50% - .125rem);
	width: var(--stage-gap);
	height: var(--stage-gap);
	color: var(--ep-pipe-loop);
	transform: rotate(90deg);
	pointer-events: none;
}
.ai-process-lanes {
	position: relative;
	display: grid;
	gap: .25rem;
	margin-top: .65rem;
	padding: 0 1rem;
}
.ai-process-lanes > svg {
	position: absolute;
	inset: 0;
	width: 100%;
	height: 100%;
}
.ai-process-lanes li {
	position: relative;
	padding: .25rem .4rem;
	border: 1px solid var(--ep-border-soft);
	background: var(--ep-surface);
	line-height: 1.125rem;
}
.ai-process-trace {
	fill: none;
	stroke-width: 2px;
	vector-effect: non-scaling-stroke;
}
.ai-process-pulse {
	fill: none;
	stroke: var(--f-card);
	stroke-width: 1px;
	stroke-dasharray: 9 91;
	stroke-dashoffset: 100;
	vector-effect: non-scaling-stroke;
	opacity: 0;
}
@container (min-width: 70rem) {
	.ai-process-flow {
		grid-template-columns: repeat(2, minmax(0, 1fr)) minmax(0, 1.35fr) repeat(3, minmax(0, 1fr));
	}
	.ai-process-stage:not(:last-child)::after {
		inset-block-start: calc(50% - 1px);
		inset-inline-start: calc(100% + 1.5px);
		width: var(--stage-gap);
		height: 2px;
	}
	.ai-process-return {
		inset-block-start: calc(50% + .125rem);
		inset-inline-start: calc(-1 * var(--stage-gap) - 1.5px);
		transform: none;
	}
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
	html:not([data-motion="reduced"]) .ai-process:hover .ai-process-pulse {
		animation: ai-process-flow 2.8s linear;
	}
}
@keyframes ai-process-flow {
	0% { opacity: 0; stroke-dashoffset: 100; }
	12%, 88% { opacity: .8; }
	100% { opacity: 0; stroke-dashoffset: 0; }
}
`;function g(){return(0,i.jsxs)(`div`,{className:`ep-schematic ai-process`,children:[(0,i.jsx)(`style`,{children:h}),(0,i.jsxs)(`ol`,{className:`ai-process-flow m-0 list-none p-0`,"aria-label":`AI development process, in order`,role:`list`,children:[(0,i.jsxs)(`li`,{className:`ai-process-stage`,children:[(0,i.jsx)(`p`,{className:`label-mono`,children:`01 / Brief`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Human Brief / Intent`}),(0,i.jsx)(`p`,{className:`mt-2 text-sm leading-snug`,children:`Goal, constraints, acceptance criteria.`})]}),(0,i.jsxs)(`li`,{className:`ai-process-stage`,children:[(0,i.jsx)(`p`,{className:`label-mono`,children:`02 / Dispatch`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Agent Orchestrator`}),(0,i.jsx)(`p`,{className:`mt-2 text-sm leading-snug`,children:`Lenny / SWARM0`})]}),(0,i.jsxs)(`li`,{className:`ai-process-stage ai-process-stage--review`,children:[(0,i.jsx)(`p`,{className:`label-mono`,children:`03 / Parallel work`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Parallel Specialist Worktrees`}),(0,i.jsxs)(`div`,{className:`ai-process-lanes`,children:[(0,i.jsxs)(`svg`,{"aria-hidden":`true`,viewBox:`0 0 100 180`,preserveAspectRatio:`none`,children:[(0,i.jsx)(`path`,{className:`ai-process-trace`,stroke:`var(--ep-pipe-work)`,d:`M0 90 H4 M4 15 V165`}),(0,i.jsx)(`path`,{className:`ai-process-trace`,stroke:`var(--ep-pipe-review)`,d:`M96 15 V165 M96 90 H100`}),m.map((e,t)=>{let n=15+t*30;return(0,i.jsxs)(`g`,{children:[(0,i.jsx)(`path`,{className:`ai-process-trace`,stroke:`var(--ep-pipe-work)`,d:`M4 ${n} H50`}),(0,i.jsx)(`path`,{className:`ai-process-trace`,stroke:`var(--ep-pipe-review)`,d:`M50 ${n} H96`}),(0,i.jsx)(`path`,{className:`ai-process-pulse`,pathLength:`100`,d:`M0 90 H4 V${n} H96 V90 H100`})]},e)})]}),(0,i.jsx)(`ul`,{className:`m-0 grid list-none gap-1 p-0 font-mono text-xs`,role:`list`,children:m.map(e=>(0,i.jsx)(`li`,{children:e},e))})]})]}),(0,i.jsxs)(`li`,{className:`ai-process-stage ai-process-stage--review`,children:[(0,i.jsx)(`p`,{className:`label-mono`,children:`04 / Review`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Review & Craft Gates`}),(0,i.jsxs)(`ul`,{className:`ai-process-gates mt-2 list-none space-y-0.5 p-0 text-sm leading-snug`,role:`list`,children:[(0,i.jsx)(`li`,{children:`Art direction`}),(0,i.jsx)(`li`,{children:`Accessibility`}),(0,i.jsx)(`li`,{children:`Security`})]})]}),(0,i.jsxs)(`li`,{className:`ai-process-stage ai-process-stage--release`,children:[(0,i.jsx)(`svg`,{"aria-hidden":`true`,className:`ai-process-return`,viewBox:`0 0 24 24`,children:(0,i.jsx)(`path`,{className:`ai-process-trace`,stroke:`currentColor`,d:`M23 1 V8 H2 M7 3 L2 8 L7 13`})}),(0,i.jsx)(`p`,{className:`label-mono`,children:`05 / Human QA`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Manual Testing`}),(0,i.jsx)(`p`,{className:`mt-2 text-sm leading-snug`,children:`Try key flows in the browser. Check how they feel.`}),(0,i.jsx)(`p`,{className:`ai-process-feedback mt-2 text-xs leading-snug`,children:`Issues go back to review.`})]}),(0,i.jsxs)(`li`,{className:`ai-process-stage ai-process-stage--release`,children:[(0,i.jsx)(`p`,{className:`label-mono`,children:`06 / Delivery`}),(0,i.jsx)(`h3`,{className:`mt-1 text-sm leading-tight font-bold`,children:`Integrated Build & Ship`}),(0,i.jsx)(`p`,{className:`mt-2 text-sm leading-snug`,children:`Merge reviewed work, verify the build, ship.`})]})]})]})}export{g as AIDevelopmentProcess,p as DevelopmentProcessBridge};