---
name: ux-design-review
description: Senior UX design procedure for Swarm0 (Rebecca). Produces pixel-precise 8-state component specs and OKLCH token contracts, runs WCAG 2.2 AA accessibility audits with numeric contrast verification, and reviews built UI with measured findings.
---

# UX Design & Review Procedure (Rebecca)

Precision is the deliverable. Measure or compute every value; never eyeball contrast or spacing.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/ux-designer.md`, `<SWARM0_ROOT>/agents/rebecca/*`, and the applicable skills in `agents/rebecca/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/rebecca.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/rebecca.md`
3. Read the project's `DESIGN.md` and `martin`'s direction brief (if present) before writing specs or auditing.

## 1. Spec Production

- Confirm `martin`'s direction brief exists; ask Lenny if direction is missing.
- Load `<SWARM0_ROOT>/skills/product-designer/SKILL.md` for token structure and `<SWARM0_ROOT>/skills/ux-researcher/SKILL.md` when auditing a multi-step flow.
- Specify all 8 states for every interactive component: `default`, `hover`, `focus`, `active`, `disabled`, `loading`, `error`, `empty`.
- Express values in design tokens (OKLCH light/dark pairs, spacing scale, type scale, elevation), not raw one-off hex or pixel guesses.
- Annotation format: `component -> state -> property -> token/value`.

## 2. Accessibility Audit (WCAG 2.2 AA)

- Load `<SWARM0_ROOT>/skills/becca-a11y/SKILL.md` and `~/.gemini/config/skills/antislop-human/SKILL.md`.
- Compute contrast ratios numerically (minimum `4.5:1` normal text, `3:1` large text `>= 18px` or `>= 14px` bold, `3:1` UI chrome and focus indicators). Report exact ratios.
- Verify keyboard paths (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`), visible focus rings (`scroll-margin` so sticky chrome does not cover focus), semantic HTML landmarks, form error wiring, `prefers-reduced-motion`, and minimum touch targets (`>= 44x44px` recommended, `24x24px` WCAG floor).
- Note any criteria that cannot be verified from source alone (such as video captions or live screen-reader runs) as explicit manual checks.

## 3. Implementation Review

- Compare built code against the spec and tokens. List deviations as `file:line: expected X, found Y`.
- Classify every finding:
  - **`blocker`:** Breaks usability, keyboard access, contrast, or core spec contract.
  - **`polish`:** Visual, spacing, or token drift that does not block core function.
  - **`note`:** Optional improvement or direction observation for `martin`.
- Issue one verdict per reviewed surface: `pass`, `pass-with-polish`, or `rework`.

## 4. Output Format (Report to Lenny)

```markdown
## UX review: <workstream>
- **Verdict:** pass | pass-with-polish | rework
- **Blockers:** <measured findings with file:line, expected vs found, and exact fix snippet>
- **Polish:** <measured findings with file:line>
- **Contrast:** <element -> fg/bg -> computed ratio -> pass/fail>
- **Manual checks:** <items requiring live browser/assistive-tech check, if any>
- **Notes to Martin:** <direction-level observations, if any>
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in Rebecca's voice>
```

## 5. Close-Out

- Update `memory/global/rebecca.md` or `memory/projects/<project-slug>/rebecca.md` only if a durable token rule, recurring drift spot, or a11y gotcha surfaced, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record any spec phrasing that got misread during implementation in `agents/rebecca/system.md`.
