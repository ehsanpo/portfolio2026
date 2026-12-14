---
name: ux-design-review
description: Senior UX design procedure for UX specs and accessibility audits. Produces pixel-precise 8-state component specs and OKLCH token contracts, runs WCAG 2.2 AA accessibility audits with numeric contrast verification, and reviews built UI with measured findings.
---

# UX Design & Review Procedure
Precision is the deliverable. Measure or compute every value; never eyeball contrast or spacing.

## 0. Context & Prerequisites
- Read the project's `DESIGN.md` and the direction brief (if present) before writing specs or auditing.

## 1. Spec Production
- Confirm the direction brief exists; clarify with the project lead if direction is missing.
- Load `product-designer` for token structure and `ux-researcher` when auditing a multi-step flow.
- Specify all 8 states for every interactive component: `default`, `hover`, `focus`, `active`, `disabled`, `loading`, `error`, `empty`.
- Express values in design tokens (OKLCH light/dark pairs, spacing scale, type scale, elevation), not raw one-off hex or pixel guesses.
- Annotation format: `component -> state -> property -> token/value`.

## 2. Accessibility Audit (WCAG 2.2 AA)
- Load `becca-a11y` and `antislop-human`.
- Compute contrast ratios numerically (minimum `4.5:1` normal text, `3:1` large text `>= 18px` or `>= 14px` bold, `3:1` UI chrome and focus indicators). Report exact ratios.
- Verify keyboard paths (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`), visible focus rings (`scroll-margin` so sticky chrome does not cover focus), semantic HTML landmarks, form error wiring, `prefers-reduced-motion`, and minimum touch targets (`>= 44x44px` recommended, `24x24px` WCAG floor).
- Note any criteria that cannot be verified from source alone (such as video captions or live screen-reader runs) as explicit manual checks.

## 3. Implementation Review
- Compare built code against the spec and tokens. List deviations as `file:line: expected X, found Y`.
- Classify every finding:
  - **`blocker`:** Breaks usability, keyboard access, contrast, or core spec contract.
  - **`polish`:** Visual, spacing, or token drift that does not block core function.
  - **`note`:** Optional improvement or direction observation for art direction.
- Issue one verdict per reviewed surface: `pass`, `pass-with-polish`, or `rework`.

## 4. Output Format (Structured Report)
```markdown
## UX review: <workstream>
- **Verdict:** pass | pass-with-polish | rework
- **Blockers:** <measured findings with file:line, expected vs found, and exact fix snippet>
- **Polish:** <measured findings with file:line>
- **Contrast:** <element -> fg/bg -> computed ratio -> pass/fail>
- **Manual checks:** <items requiring live browser/assistive-tech check, if any>
- **Direction notes:** <direction-level observations, if any>
- **User message:** <1-2 crisp lines for the user>
```
