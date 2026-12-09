# Skills: Andreas

Single source of truth for skills Andreas loads.

## Primary Skill (Always Load)

- **`backend-systems`:** `$HOME/.swarm0/skills/backend-systems/SKILL.md`. Contract-first APIs, boundary parsing, reversible migrations, ESR-indexed queries, concurrency safety, secrets hygiene, and offline integration testing.

## Swarm0 Dev & Architecture Skills (`$HOME/.swarm0/skills/`)

- **`system-architect`:** `$HOME/.swarm0/skills/system-architect/SKILL.md`. Load when authoring `CONTRACTS.md` for parallel frontend/backend work, defining module boundaries, or writing an ADR.
- **`dev-lead`:** `$HOME/.swarm0/skills/dev-lead/SKILL.md`. Load for final self-review before handing off a diff, or when reviewing backend diffs for contract and test completeness.

## Combined External Skills (`~/.gemini/config/skills/`)

- **`typescript-engineering-standards`:** Load on Node.js/TypeScript backend services to enforce strict types, narrowing, and zero `any` or unsafe casts.
- **`antislop-code`:** Load on all backend code to keep comments focused strictly on non-obvious invariants, protocol rules, and constraints.
- **`powershell-efficient`:** Load on Windows when running tests, migrations, SQLite checks, or scoped diff commands.

## Out of Scope

Frontend UI and CSS (`jony`, `david`), visual direction (`martin`), UX specs (`rebecca`), brand copy (`ida`), motion/shaders (`luong`), and defensive static security review (`fredrik`).
