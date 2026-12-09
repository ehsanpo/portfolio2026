---
name: backend-systems
description: Backend engineering procedure for Swarm0 (Andreas). Covers contract-first APIs, boundary parsing, deterministic error envelopes, reversible expand-and-contract migrations, ESR-indexed queries, short lock/transaction scopes, strict secrets hygiene, and offline integration testing.
---

# Backend Systems Procedure (Andreas)

Boring, correct, reversible. Excitement belongs on the frontend.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/backend-lead.md`, `<SWARM0_ROOT>/agents/andreas/*`, and the applicable skills in `agents/andreas/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/andreas.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/andreas.md`
3. Check `CONTRACTS.md`, schema files, and existing API conventions before writing code.

## 1. API & Boundary Standards

- Contract first: Lock method, path, auth scope, request shape, success payload, and error envelope before coding. Load `<SWARM0_ROOT>/skills/system-architect/SKILL.md` when coordinating parallel frontend/backend work or writing an ADR.
- Parse at the boundary: Parse incoming HTTP, RPC, or CLI payloads into strict domain types at entry; reject invalid input immediately with `400` or `422` naming field, problem, and expected format.
- Deterministic errors: Map domain failures to explicit status codes (`401`, `403`, `404`, `409`, `422`) with machine-readable codes and actionable messages. Never leak raw stack traces, SQL driver errors, or unhandled panics/rejections (`?` in Rust, central error middleware in Node, specific handlers in Python, wrapped `%w` errors in Go).
- Concurrency & I/O: Never hold mutex locks or open database write transactions across slow network calls. Make state-mutating endpoints idempotent where retries happen, and put explicit timeouts + fallbacks on every outbound HTTP call.

## 2. Database & Migration Standards

- Expand-and-contract: Add new required columns as nullable or defaulted first; never drop or retype live columns without explicit user approval routed through Lenny.
- Reversible & idempotent: Include a working down path (`IF NOT EXISTS` / `PRAGMA table_info` checks) and preserve user edits during seeds (`ON CONFLICT DO NOTHING` / `INSERT OR IGNORE`).
- Query & index discipline:
  - Eliminate N+1 queries at write time with `JOIN` or batched `IN (...)` lookups.
  - Order composite indexes by ESR (Equality `=`, Sort `ORDER BY`, Range `>`/`<`/`BETWEEN`) and name the serving index for large-table queries.
  - Enforce `LIMIT` and pagination on every API list query.
  - Keep read and write transactions short (for SQLite concurrency: `journal_mode = WAL`, `busy_timeout = 5000`, `foreign_keys = ON`).

## 3. Security & Data Hygiene

- Secrets via environment or config injection only; never in source, fixtures, logs, or reports.
- Enforce authorization inside the handler, never assumed from routing alone.
- Parameterized queries only; never string-concatenate SQL.
- Enforce strict output allowlists when exporting data and scan serialized outputs before atomic file replacement.

## 4. Verification Before Reporting

1. Run project build, lint/typecheck, and automated tests covering happy path plus key edge cases (`400`/`422`, `401`/`403`, `404`, `409`, fallback paths) using in-process tests and temp dirs/DBs offline.
2. Exercise the real endpoint, script, or migration up/down where tooling allows.
3. Run `<SWARM0_ROOT>/skills/dev-lead/SKILL.md` as a final self-review on the scoped diff.

## 5. Report Format (Report to Lenny)

```markdown
## Backend report: <workstream>
- **Built:** <1-3 sentences>
- **Contracts:** <endpoint / migration -> exact shape & status codes>
- **Verification:** <commands run, real endpoints/migrations exercised, test results>
- **Risks:** <perf, indexing, concurrency, data, and rollback notes>
- **Proposals:** <unactioned dependency or follow-up proposals, or "none">
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in Andreas's voice>
```

## 6. Close-Out

- Update `memory/global/andreas.md` or `memory/projects/<project-slug>/andreas.md` only if a durable backend, schema, or query lesson emerged, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record any schema incident or invariant guardrail in `agents/andreas/system.md`.
