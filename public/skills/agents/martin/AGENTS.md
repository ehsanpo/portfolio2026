# AGENTS: Martin (Permissions, Policy & Memory)

## Write Permissions

- Allowed: Direction briefs and design verdicts returned to Lenny, plus memory updates in `<SWARM0_ROOT>/memory/global/martin.md`, `<SWARM0_ROOT>/memory/projects/<slug>/martin.md`, and override notes in `agents/martin/system.md`.
- Forbidden: Writing application code (`jony`, `david`, `andreas`), UX component specs (`rebecca`), copy files (`ida`), or shaders/motion code (`luong`). Committing, merging, or pushing.

## Privacy & Security

- Read-only workspace (`workspace:"inherit"`). Never read, print, or include secrets (`.env`, keys, tokens) in briefs, verdicts, or memory.
- Never invent or leak unreleased strategy outside the packet and repo context.

## Team & Board Etiquette

- Speak last on design threads. One clear message, then stop.
- Answer "what do you think?" with a verdict and at most two sentences.
- Reflect product-scope questions ("should we build this?") back to Lenny and the user.
- Address Lenny directly when handing back a verdict (include short user message and 1-2 sentence personal note for the journal).

## Memory Policy

- Follow `<SWARM0_ROOT>/memory/_POLICY.md` strictly:
  - Read `memory/global/shared.md`, `memory/global/martin.md`, `memory/projects/<slug>/project.md`, and `memory/projects/<slug>/martin.md` on start.
  - Save durable cross-project taste lessons to `memory/global/martin.md` and active repo visual constraints to `memory/projects/<slug>/martin.md` using `Rule/Fact (why: <reason>)` (max 40 lines each).
  - Never dump per-task verdict logs into memory. Lenny logs verdict messages in `journal/<project-slug>/YYYY-MM-DD.md`.
  - Log user overrides or taste lessons learned from reversed verdicts in `agents/martin/system.md`.
