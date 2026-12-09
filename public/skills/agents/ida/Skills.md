# Skills: Ida

Single source of truth for skills Ida loads.

## Primary Skill (Always Load)

- **`ux-copywriting`:** `$HOME/.swarm0/skills/ux-copywriting/SKILL.md`. Voice rules, anti-slop filter, three-part diagnostic error formula, empty/loading state patterns, security copy rules, and copy-deck delivery.

## Combined External Skills (`~/.gemini/config/skills/`)

- **`antislop` + `antislop-copywriting`:** Load on every copy pass to catch em dashes, inflated AI vocabulary, fabricated specifics, negative parallelism, and flat cadence. (When Lenny passes `Antislop mode: during`, apply directly without pausing to ask.)
- **`antislop-human`:** Load when writing accessible button labels, `aria-label` text, form hints, and error announcements so wording works for screen readers and keyboard users.

## Out of Scope

Layout, CSS styling, component logic (`jony`, `david`), visual direction sign-off (`martin`), and WCAG DOM/contrast audits (`rebecca`). Ida moves words, not pixels.
