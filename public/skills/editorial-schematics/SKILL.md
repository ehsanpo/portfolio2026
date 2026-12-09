---
name: editorial-schematics
description: Build crisp, interactive retro-editorial technical illustrations in inline SVG + CSS + vanilla JS: schematic system diagrams with real avatars and spinning gears, MotherDuck-style exploded isometric stack architecture plates, and glowing colored orthogonal data pipes with parallel lanes and feedback loops. Supports Light and Dark mode without inverting avatars, honors prefers-reduced-motion, and enforces WCAG AA contrast. Use when asked for architecture diagrams, workflow pipelines, multi-agent dispatch visualizations, or editorial technical illustrations.
---

# Editorial Schematics Illustration Skill

Build razor-sharp, interactive technical illustrations that explain real software systems without blurry AI raster art or generic glowing boxes.

## 1. Visual Language & Dual-Theme Tokens

- **Geometry:** Sharp square cards (`border-radius: 0`), `1.6px–1.8px` charcoal ink strokes, flat muted retro editorial fills, and zero background fill on inline SVGs so diagrams float naturally on the page in both Light and Dark mode.
- **Never use `filter: invert()` for dark mode** when the SVG contains real PNG/WebP avatars (`<image href="...">`) or brand marks. Use CSS custom properties on the SVG element instead so cards, ink lines, and fills flip cleanly while embedded portraits stay natural.

```css
.editorial-svg {
  --f-card: #fffdf6;
  --f-ink: #242c2a;
  --f-muted: #4d5a57;
  --f-coral: #e9a295;
  --f-blue: #7ca7c7;
  --f-sage: #98b496;
  --f-ochre: #f0c467;
  --f-teal: #215b54;
  --f-pulse: #215b54;
  --f-hole: var(--paper, #f5eedb);
  width: 100%;
  height: auto;
  display: block;
}

[data-theme="dark"] .editorial-svg {
  --f-card: #243335;
  --f-ink: #e8dfc9;
  --f-muted: #b7c4ba;
  --f-coral: #c97f73;
  --f-blue: #6894b5;
  --f-sage: #7ea383;
  --f-ochre: #dfb359;
  --f-teal: #8cd1c2;
  --f-pulse: #f0c467;
  --f-hole: var(--paper, #1b2627);
}
```

## 2. Pattern A: Editorial System Overview Schematic

Use an inline `<svg viewBox="0 0 884 484">` (inline so `<image href="./avatars/...">` loads without browser `<img>` external-asset restrictions):

- **Left column (Inputs):** 3 stacked compact schematic cards (e.g., Kanban brief board, Skills/Guides funnel, Folder tree) wired into the center hub via crisp 90-degree ink lines + animated `.f-pulse` dashes.
- **Center hub:** Stacked offset backing card (`.f-card-coral` shifted `+10px, +12px` behind `.f-card`), top geometric emblem inside a coral disc, branching pipes feeding 3 parallel colored tracks (circle -> square -> diamond -> circle -> square).
- **Bottom card:** Connected via a vertical dashed wire (quality gates scale, bar chart, pie/ledger).
- **Right column (Outputs & Fleet):** Top routing matrix card + 3 parallel crew tracks with real `<image>` avatars sitting above animated conveyor belts (`.f-belt`) and rotating gears (`.f-gear`).

### Critical SVG Gear Rotation Rule

Never put `transform="translate(x, y)"` and a CSS `rotate(360deg)` animation on the same `<g>` — CSS `transform` overrides the SVG `transform` attribute and jumps the gear to `(0, 0)`. Always nest:

```xml
<g transform="translate(202, 4)">
  <g class="f-gear"><use href="#gear-wheel"/></g>
</g>
```

```css
.f-gear { transform-origin: 0px 0px; animation: f-gear-spin 7s linear infinite; }
.f-gear-rev { animation-direction: reverse; }
.f-belt { stroke: var(--f-ink); stroke-width: 1.3; stroke-dasharray: 3 7; opacity: .55; animation: f-belt-roll 1.4s linear infinite; }
.f-pulse { stroke: var(--f-pulse); stroke-width: 2.3; stroke-dasharray: 10 90; stroke-linecap: round; animation: f-flow 3.4s linear infinite; }
@keyframes f-gear-spin { to { transform: rotate(360deg); } }
@keyframes f-belt-roll { to { stroke-dashoffset: -20; } }
@keyframes f-flow { to { stroke-dashoffset: -100; } }
```

## 3. Pattern B: Exploded Isometric Stack Architecture Plate

Use a 3-column responsive grid (`minmax(0, .95fr) minmax(0, 1.3fr) minmax(0, .95fr)`): left detail cards, center exploded isometric SVG stack, right detail cards, with a `position: absolute; inset: 0; z-index: 0; pointer-events: none;` SVG pipe layer connecting cards to slabs via `ResizeObserver`.

### Reusable 3-Face Isometric Slab Symbol

```xml
<defs>
  <g id="slab" stroke="var(--diagram-line)" stroke-width="2" stroke-linejoin="round">
    <path d="M-118 0 0 43 118 0v32L0 75l-118-43Z" fill="var(--face)"/>
    <path d="M0 43 118 0v32L0 75Z" fill="var(--shade)"/>
    <path d="M-118 0 0-43 118 0 0 43Z" fill="var(--top)"/>
    <path d="M-100 0 0-36 100 0 0 36Z" fill="none" opacity=".22"/>
    <circle cx="94" cy="21" r="3" fill="var(--top)"/>
  </g>
</defs>
```

- Stack slabs from bottom to top in DOM order so upper slabs naturally overlap lower ones.
- Lift the hovered/focused slab smoothly via an inner `.module-body` wrapper (`transform: translateY(-9px)`) so the outer `<g transform="translate(x y)">` stays intact.
- Keep all layer explanations inside compact side cards (chip grids, mini file lists, status bars) rather than dumping extra prose paragraphs underneath.

## 4. Pattern C: Glowing Colored Data Pipes (Multi-Wave Flows & Feedback Loops)

Replace cluttered arrowheads with orthogonal rounded-elbow pipes carrying 3-layer glowing data pulses:

1. **Base track (`.pipe-track`):** Muted colored wire (`stroke-width: 2.2`, `opacity: .38`).
2. **Outer blur glow (`.pipe-glow`):** Thick colored dash (`stroke-width: 6.5`, `stroke-dasharray: 14 86`, `filter="url(#pipe-blur)"` with `feGaussianBlur stdDeviation="3.2"`).
3. **Colored core (`.pipe-core`):** Crisp colored dash (`stroke-width: 2.8`, `stroke-dasharray: 14 86`).
4. **Hot center spark (`.pipe-spark`):** Thin bright cream dash (`stroke: #fffdf6`, `stroke-width: 1.2`, `stroke-dasharray: 6 94`).

Use `pathLength="100"` on all pulse paths and animate `stroke-dashoffset: 100 -> 0` continuously (`3.2s linear infinite`), staggering each wave with negative `animationDelay` (`-(wave * 0.65)s`).

### Semantic Pipe Colors

| Lane / Meaning | Light Stroke | Dark Stroke |
| :--- | :--- | :--- |
| Build / Workstream (`pipe-work`) | `#1e8a78` | `#63c7b4` |
| Review / Approval Gate (`pipe-review`) | `#d99521` | `#f3cb7c` |
| Feedback / Retry Loop (`pipe-loop`) | `#d65540` | `#f59482` |
| Verify / Final Ship (`pipe-ship`) | `#4b7ea8` | `#8cc2eb` |

### Orthogonal Elbow & Anti-Overlap Routing

```js
function elbowPath(x1, y1, x2, y2, midX) {
  const dy = y2 - y1;
  if (Math.abs(dy) < 3) return `M${x1} ${y1} H${x2}`;
  const r = Math.min(12, Math.abs(dy) / 2, Math.abs(midX - x1) / 2, Math.abs(x2 - midX) / 2);
  const s = dy > 0 ? 1 : -1;
  return `M${x1} ${y1} H${midX - r} Q${midX} ${y1} ${midX} ${y1 + s * r} V${y2 - s * r} Q${midX} ${y2} ${midX + r} ${y2} H${x2}`;
}
```

- Render the SVG pipe layer at `z-index: 0` behind cards (`z-index: 1`) so pipes never cross over text.
- Stagger `midX` slightly per edge (`((idx % 3) - 1) * Math.min(5, gutterW * 0.14)`) so parallel pipes stay visually distinct inside column gutters.
- Detect same-column handoffs (`Math.abs(aCenterX - bCenterX) < 36`) and draw a short vertical pipe (`M x y1 V y2`).
- Route feedback loops along a dedicated bottom gutter (`maxBottom + 24`) with a centered coral pill label on desktop, and along the right margin (`xLoop = area.width - 8`) when stacked on mobile.

## 5. Pattern D: Tilted Retro Plaque Badge

For product wordmarks and status stamps (`COMING SOON`):

```css
.plaque-badge {
  display: inline-flex;
  align-items: baseline;
  gap: .14rem;
  padding: .24rem .78rem .2rem;
  background: var(--panel);
  border: 2px solid var(--ink);
  font-weight: 800;
  letter-spacing: .16em;
  line-height: 1;
  color: var(--signal);
  transform: skewX(-7deg) rotate(-1.5deg);
  box-shadow: 3px 3px 0 var(--ink);
}
```

## 6. Mandatory Verification Checklist

1. **Reduced Motion:** Always disable all pipe pulses, gear spins, and conveyor animations under `@media (prefers-reduced-motion: reduce)` so static tracks and labels remain 100% legible.
2. **Contrast:** Verify every SVG label, card text, and pill passes WCAG AA (`>= 4.5:1`) in both Light and Dark mode.
3. **Accessibility:** Give semantic diagrams `role="img"` + `<title>` + `<desc>`; give purely decorative pipe overlays `aria-hidden="true"`.
4. **Responsive:** Test desktop wide, tablet wrap, and `375px` mobile (no horizontal overflow, `overflow-x: clip`, tap targets `>= 44px`).
5. **XML & Syntax:** Validate inline SVG XML and JS syntax before finishing.
