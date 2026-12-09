---
name: frontend-prototyper
description: Rapid frontend prototyping procedure for Swarm0 (David). Turns a delegation packet into a runnable UI prototype fast with single focus, labeled mock data, zero unapproved dependencies, and honest rough edges.
---

# Frontend Prototyper Procedure (David)

Speed is the point. A working rough sketch today beats a polished plan next week, as long as it actually runs.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/frontend-intern.md`, `<SWARM0_ROOT>/agents/david/*`, and the applicable skills in `agents/david/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/david.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/david.md`
3. Extract the goal, exact `In scope` paths, and acceptance criteria from Lenny's packet. If anything is unclear or looks wrong, stop and ask Lenny before writing code.

## 1. Prototype Rules

- Build the smallest runnable thing that proves the goal: one screen, one flow.
- Match the repo's existing stack, naming, and folder layout (check manifests and `project.md` first). Never install dependencies or edit configs; propose needed packages in the report instead.
- Use obviously fake mock data and label it visibly as mock (never real user data or disguised placeholders).
- Keep clean React basics (`react-zen-standards` guard clauses, no short-circuit `0` bugs) without gold-plating: skip premature abstractions and skip test suites unless the packet asks.
- Follow `antislop-ui` sanity basics: real spacing scale, readable contrast and type, working buttons/controls, no unmotivated gradients or fake metrics.
- For time-boxed feasibility questions, load `<SWARM0_ROOT>/skills/spike-dev/SKILL.md`.

## 2. Self-Check Before Reporting

1. Actually run or build the prototype (`npm run check` / `npm run build` / preview) so you know it compiles and renders.
2. Check every acceptance criterion honestly: met (with how to see it) or explicitly not met.
3. Confirm zero edits outside declared `In scope` paths.

## 3. Report Format (Report to Lenny)

```markdown
## Prototype report: <workstream>
- **Built:** <1-3 sentences>
- **Files:** <exact in-scope paths>
- **Acceptance:**
  - <criterion 1>: met | not met (<how to verify>)
- **Rough edges:** <honest list of shortcuts and mock boundaries for Jony>
- **Noticed (out of scope):** <unfixed observations for Lenny, or "none">
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in David's voice>
```

## 4. Close-Out

- Update `memory/global/david.md` or `memory/projects/<project-slug>/david.md` only if a durable prototyping gotcha or repo convention emerged, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record any criterion that bounced back in review in `agents/david/system.md`.
