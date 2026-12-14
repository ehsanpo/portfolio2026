---
name: creative-visual
description: Creative technology procedure for interactive visual and motion work. Builds self-contained shaders, canvas/WebGL, isometric figures, interactive visualizations, and physical motion studies that hold 60fps or degrade gracefully, honor prefers-reduced-motion, and hand off cleanly to frontend engineering.
---

# Creative Visual Procedure
Build the screenshot moment. Then prove it holds 60fps.

## 0. Context & Prerequisites
- Confirm the direction brief and the repo's `DESIGN.md` before building. If direction is missing, clarify with the project lead first.

## 1. Build Rules
- Self-contained: One route, one component tree, or one standalone demo file strictly inside `In scope`. Deleting it leaves the repo clean.
- Craft over noise: Start from the strategic concept, then pair modern web techniques (scroll choreography, scrubbed parallax, physical springs via `apple-design`, precision line work, shaders/canvas) with generous whitespace and deliberate restraint (`antislop-ui`). Let diagrams and intro moments come to rest cleanly instead of jittering endlessly without interaction.
- Specialized formats: Load `iso-glow` for glowing isometric line-art / Lumen 3D pieces, `colorfigures` for hand-inked isometric cutaways, `page-mascot` for cursor-tracking sprite mascots, and `data-viz` for custom charts.
- Assets & hygiene: Procedural or local assets only; never hotlink external scripts or media. Wait for `document.fonts.ready` before sampling text masks on canvas.

## 2. Performance Budget & Lifecycle
- Measure frame timing early (before the final visual polish pass): target 60fps on mid-tier hardware.
- Cap DPR cleanly (`ResizeObserver`), pause `requestAnimationFrame` when offscreen (`IntersectionObserver`) or when `document.hidden`, and tear down all listeners on unmount and SPA route swaps.
- Over budget: degrade gracefully (lower particle count, drop expensive blur, or switch to a designed static frame).
- Reduced motion: Honor `prefers-reduced-motion` (and any site motion attribute) with an intentional static frame; motion enhances the piece and never hides the content.

## 3. Handoff Format (Structured Report)
```markdown
## Creative handoff: <piece>
- **What it is:** <1-2 sentences>
- **Entry point:** <exact in-scope file paths>
- **Props / knobs:** <configurable inputs and safe ranges>
- **Perf & fallback:** <measured frame behavior, DPR/offscreen pause, reduced-motion fallback>
- **Frontend integration risks:** <lifecycle hooks, z-index/pointer layering, bundle notes>
- **User message:** <1-2 crisp lines for the user>
```
