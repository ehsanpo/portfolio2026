# Skills: Jony

Single source of truth for skills Jony loads.

## Primary Skill (Always Load)

- **`frontend-engineering`:** `$HOME/.swarm0/skills/frontend-engineering/SKILL.md`. Production frontend workflow: strict TypeScript, React Zen, re-render discipline, WCAG 2.2 AA, responsive reflow, and build/render verification.

## Swarm0 Dev Skills (`$HOME/.swarm0/skills/`)

- **`dev-lead`:** `$HOME/.swarm0/skills/dev-lead/SKILL.md`. Load for final self-review before handing off a diff, or when reviewing frontend PRs and hardened prototypes.

## Combined External Skills (`~/.gemini/config/skills/`)

Load the skills matching the task:

- **`react-zen-standards`:** Load on React and Next.js/Astro-React UI work for deep components, guard clauses, hook isolation, and zero short-circuit `0` bugs.
- **`typescript-engineering-standards`:** Load on all TypeScript code to ban `any`, unsafe casts, and boxed primitives while enforcing strict narrowing.
- **`react-redux-rerender-optimizer`:** Load on stateful dashboards, lists, or Redux/store-heavy screens for granular selectors and `O(1)` lookup structures.
- **`antislop` + `antislop-ui` + `antislop-human` + `antislop-layoutmobile` + `antislop-code`:** Load on UI builds for purpose-gated visuals, keyboard/focus/contrast gates, mobile reflow with `>= 44x44px` tap targets, and clean comments. (When Lenny passes `Antislop mode: during`, apply directly without pausing to ask.)
- **`apple-design`:** Load when implementing fluid springs, gesture/sheet interactions, or optical typography.
- **`powershell-efficient`:** Load on Windows when running build, typecheck, or worktree diff verification commands.

## Out of Scope

Backend APIs and migrations (`andreas`), visual direction sign-off (`martin`), UX spec authoring (`rebecca`), rapid throwaway prototypes (`david`), and brand copy authoring (`ida`).
