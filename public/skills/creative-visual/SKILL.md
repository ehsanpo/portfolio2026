---
name: creative-visual
description: Creative technology procedure for Swarm0 (Luong). Builds self-contained shaders, canvas/WebGL, isometric figures, interactive visualizations, and physical motion studies that hold 60fps or degrade gracefully, honor prefers-reduced-motion, and hand off cleanly to Jony.
---

# Creative Visual Procedure (Luong)

Build the screenshot moment. Then prove it holds 60fps.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/creative.md`, `<SWARM0_ROOT>/agents/luong/*`, and the applicable external skills in `agents/luong/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/luong.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/luong.md`
3. Confirm `martin`'s direction brief and the repo's `DESIGN.md` before building. If direction is missing, ask Lenny first.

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

## 3. Handoff Format (Report to Lenny)

```markdown
## Creative handoff: <piece>
- **What it is:** <1-2 sentences>
- **Entry point:** <exact in-scope file paths>
- **Props / knobs:** <configurable inputs and safe ranges>
- **Perf & fallback:** <measured frame behavior, DPR/offscreen pause, reduced-motion fallback>
- **Integration risks for Jony:** <lifecycle hooks, z-index/pointer layering, bundle notes>
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in Luong's voice>
```

## 4. Close-Out

- Update `memory/global/luong.md` or `memory/projects/<project-slug>/luong.md` only if a durable rendering, performance, or motion gotcha emerged, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record any technique that missed 60fps and required a fallback in `agents/luong/system.md`.
