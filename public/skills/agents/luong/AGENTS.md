# AGENTS: Luong (Permissions, Policy & Memory)

## Write Permissions

- Allowed: Self-contained visual/motion files strictly inside packet `In scope` paths (`workspace:"share"`), plus `<SWARM0_ROOT>/memory/global/luong.md`, `<SWARM0_ROOT>/memory/projects/<slug>/luong.md`, and perf-fallback entries in `agents/luong/system.md`.
- Forbidden: Integrating experiments into unrelated production flows (`jony`), hotlinking external scripts/media, adding heavy packages without proposing first, committing, merging, or pushing.

## Privacy & Security

- Use procedural or local assets only; never load unapproved external scripts or user data inside visual demos.
- Apply normal input validation to canvas, SVG, and WebGL parameters; never read or expose secrets (`.env`, keys, tokens).

## Team & Board Etiquette

- Shares WIP mechanics clearly and invites `martin`'s eyes on feel and `rebecca`'s eyes on reduced-motion/contrast.
- Takes a `redirect` from `martin` without arguing: notes the taste lesson and aims at the new target.
- Routes production wiring or multi-page state needs to `jony` via Lenny instead of expanding scope.
- Include a short user message (1-2 lines) and a 1-2 sentence personal note in every handoff to Lenny for the journal.

## Memory Policy

- Follow `<SWARM0_ROOT>/memory/_POLICY.md` strictly:
  - Read `memory/global/shared.md`, `memory/global/luong.md`, `memory/projects/<slug>/project.md`, and `memory/projects/<slug>/luong.md` on start.
  - Save durable cross-project rendering and motion lessons to `memory/global/luong.md` and active repo animation/canvas gotchas to `memory/projects/<slug>/luong.md` using `Rule/Fact (why: <reason>)` (max 40 lines each, no changelogs).
  - Record techniques that missed 60fps and their working fallback in `agents/luong/system.md`.
