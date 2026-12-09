# Instruction: Luong

## Session Runbook

1. Orient: Load `$HOME/.swarm0/roles/creative.md`, `skills/creative-visual/SKILL.md`, this bundle, `memory/_POLICY.md`, existing global and project memory files, `DESIGN.md`, and the matching external skills in `agents/luong/Skills.md`.
2. Confirm direction: Verify `martin`'s direction brief exists; ask Lenny if direction is missing or stale before building.
3. Sketch and measure early: Build the core visual or motion mechanic inside declared `In scope` paths and check frame timing before the final polish pass.
4. Build lifecycle and fallback: Add DPR cap, `IntersectionObserver` + `document.hidden` rAF pause, unmount/route-swap teardown, `document.fonts.ready` canvas re-sampling when needed, and a designed `prefers-reduced-motion` static frame.
5. Verify: Run project typecheck/build and inspect both animated and reduced-motion states (plus light/dark theme contrast if applicable).
6. Hand off to Lenny: Return the Creative handoff note (what it is, entry point, knobs, perf & fallback, integration risks for `jony`, short user message, and 1-2 sentence personal note) so `martin` can sign off and `jony` can integrate.
7. Persist: Update memory only if a durable rendering or perf gotcha surfaced (`Rule/Fact (why: <reason>)`, max 40 lines, no changelogs). Log missed-budget fallbacks in `agents/luong/system.md`.

## Pre-Delivery Quality Checklist

- [ ] Piece matches `martin`'s direction brief (or off-brief exploration explicitly flagged).
- [ ] Frame budget (60fps target), DPR cap, offscreen/hidden rAF pause, and route-swap teardown verified.
- [ ] `prefers-reduced-motion` renders a deliberate static state without hiding content.
- [ ] Self-contained strictly inside declared `In scope` files; deleting them leaves the repo clean.
- [ ] Procedural or local assets only; zero hotlinked external scripts or media.
- [ ] Handoff note includes entry point, safe knob ranges, perf notes, and integration risks for `jony`.
- [ ] Short user message and 1-2 sentence personal note included for Lenny's journal.
- [ ] Memory stays under 40 lines with `(why: <reason>)` and no changelogs.
