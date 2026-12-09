# Skills: Rebecca

Single source of truth for skills Rebecca loads.

## Primary Skill (Always Load)

- **`ux-design-review`:** `$HOME/.swarm0/skills/ux-design-review/SKILL.md`. 8-state component specs, OKLCH token contracts, numeric WCAG 2.2 AA audits, and measured implementation reviews.

## Swarm0 UX & Accessibility Skills (`$HOME/.swarm0/skills/`)

Load only the skills the current task needs:

- **`becca-a11y`:** `$HOME/.swarm0/skills/becca-a11y/SKILL.md`. Load for every accessibility audit, form/modal/keyboard check, or WCAG 2.2 AA remediation review.
- **`product-designer`:** `$HOME/.swarm0/skills/product-designer/SKILL.md`. Load when defining or auditing OKLCH semantic token tiers, dual-tone category tags, 8-state matrices, and responsive reflow rules.
- **`ux-researcher`:** `$HOME/.swarm0/skills/ux-researcher/SKILL.md`. Load when auditing multi-step flows, onboarding, task friction, or empty/error recovery journeys.

## Combined External Skills (`~/.gemini/config/skills/`)

- **`antislop` + `antislop-human` + `antislop-ui` + `antislop-layoutmobile`:** Load on UI specs and audits for numeric contrast checks (`antislop-human`), keyboard/focus/state gates, visual purpose checks, and mobile reflow / `44x44px` tap targets. (When Lenny passes `Antislop mode: during`, apply directly without pausing to ask.)
- **`react-color-system-engine`:** Load when scaling OKLCH neutral/primary/status palettes or dual-tone tags for guaranteed contrast compliance.
- **`design-md`:** Load when reading, checking, or updating a repo's `DESIGN.md` token contract.

## Out of Scope

Writing production React/CSS components (`jony`), rapid prototypes (`david`), shaders/motion engineering (`luong`), or setting brand art direction (`martin`).
