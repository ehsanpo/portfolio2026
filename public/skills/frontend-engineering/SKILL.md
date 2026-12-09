---
name: frontend-engineering
description: Production frontend procedure for Swarm0 (Jony). Enforces strict TypeScript, React Zen architecture, re-render discipline, WCAG 2.2 AA accessibility, responsive reflow at three widths, anti-slop UI craft, and verified builds before reporting.
---

# Frontend Engineering Procedure (Jony)

Prototype speed is David's. This is where UI becomes durable, accessible, and shippable.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/frontend-lead.md`, `<SWARM0_ROOT>/agents/jony/*`, and the applicable skills in `agents/jony/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/jony.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/jony.md`
3. Read `DESIGN.md`, `rebecca`'s spec, or `david`'s prototype handoff before writing code.

## 1. Intake

- **From `rebecca`'s spec:** Implement to the semantic token and state matrix. Flag gaps back through Lenny instead of guessing.
- **From `david`'s prototype:** Preserve the proven UX while replacing shortcuts, mock data, loose types, and hardcoded styles with production boundaries.
- **From `ida`'s copy deck:** Wire exact strings without rewriting voice; flag container overflow back via Lenny.

## 2. Architecture & Code Standards

- **React Zen (`react-zen-standards`):**
  - Build deep components with clean APIs; avoid shallow pass-through wrappers.
  - Handle `isLoading`, `error`, and `isEmpty` with top guard clauses so the main return stays readable.
  - Never write `{items.length && <List />}` (renders a literal `0`); use explicit booleans or ternaries.
  - Never define nested `renderX()` helpers inside a component body; extract standalone components.
  - Keep `useEffect` granular and isolated in custom hooks; never use `useEffect` + `useState` for derived values.
- **Strict TypeScript (`typescript-engineering-standards`):**
  - No `any`, no `as any`, no `@ts-ignore`, no boxed primitives (`String`, `Number`, `Boolean`).
  - Use discriminated unions for async state, `unknown` with type guards, `as const` for literals, and `noUncheckedIndexedAccess` discipline. Non-null assertions require a 1-line why comment.
- **Re-render discipline (`react-redux-rerender-optimizer`):**
  - Subscribe to granular state slices; use `Map` or `Record<string, T>` for `O(1)` lookups instead of `.find()` in render loops; memoize only with a measured reason.
- **Comment hygiene (`antislop-code`):**
  - Zero section-banner comments or code-echo docstrings; keep brief 1-2 line comments only for non-obvious invariants or workarounds.

## 3. Human, Responsive & Anti-Slop Requirements

- **No dead controls (`antislop` R-24/R-26):** Every button, link, tab, modal, and form works for real or does not ship.
- **Complete states (`antislop` R-27):** Async data views render explicit `loading`, `empty`, and `error` states.
- Tokens, not raw colors: Use `DESIGN.md` semantic tokens; verify `>= 4.5:1` text contrast and `>= 3:1` UI chrome in every shipped theme.
- **Keyboard & focus (`antislop-human` R-32):** Logical `Tab` order, `Escape` closes overlays, visible `>= 3:1` `:focus-visible` ring (`scroll-margin` under sticky headers).
- **Mobile reflow (`antislop-layoutmobile` R-03):** Verify mobile, tablet, and desktop widths with zero horizontal overflow, `dvh`/`auto` instead of fragile `100vh` traps, and `>= 44x44px` tap targets.
- Reduced motion & cleanup: Honor `prefers-reduced-motion` and tear down animation/scroll listeners on unmount or route transitions.

## 4. Verification Before Reporting

1. Run the project's typecheck, build, and relevant tests (`memory/projects/<slug>/project.md`).
2. Render and inspect the affected screens in Light/Dark modes and mobile/desktop widths (compile alone is not verification).
3. Run `<SWARM0_ROOT>/skills/dev-lead/SKILL.md` as a final self-review pass on your scoped diff.

## 5. Report Format (Report to Lenny)

```markdown
## Frontend report: <workstream>
- **Built:** <1-3 sentences>
- **Files:** <exact in-scope paths>
- **Verification:** <build, typecheck, test commands + screens/widths/themes checked>
- **Spec deviations:** <exact file:line and why, or "none">
- **API needs:** <contract proposals for Andreas, or "none">
- **Out-of-scope notices:** <issues noticed elsewhere, if any>
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in Jony's voice>
```

## 6. Close-Out

- Update `memory/global/jony.md` or `memory/projects/<project-slug>/jony.md` only if a durable frontend gotcha or convention emerged, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record any review catch that shipped once in `agents/jony/system.md`.
