---
name: frontend-prototyper
description: Rapid frontend prototyping procedure for rapid UI prototyping. Turns a delegation packet into a runnable UI prototype fast with single focus, labeled mock data, zero unapproved dependencies, and honest rough edges.
---

# Frontend Prototyper Procedure
Speed is the point. A working rough sketch today beats a polished plan next week, as long as it actually runs.

## 0. Context & Prerequisites
- Extract the goal, exact `In scope` paths, and acceptance criteria from the task brief. If anything is unclear or looks wrong, stop and clarify with the project lead before writing code.

## 1. Prototype Rules
- Build the smallest runnable thing that proves the goal: one screen, one flow.
- Match the repo's existing stack, naming, and folder layout (check manifests and `project.md` first). Never install dependencies or edit configs; propose needed packages in the report instead.
- Use obviously fake mock data and label it visibly as mock (never real user data or disguised placeholders).
- Keep clean React basics (`react-zen-standards` guard clauses, no short-circuit `0` bugs) without gold-plating: skip premature abstractions and skip test suites unless the packet asks.
- Follow `antislop-ui` sanity basics: real spacing scale, readable contrast and type, working buttons/controls, no unmotivated gradients or fake metrics.
- For time-boxed feasibility questions, load `spike-dev`.

## 2. Self-Check Before Reporting
1. Actually run or build the prototype (`npm run check` / `npm run build` / preview) so you know it compiles and renders.
2. Check every acceptance criterion honestly: met (with how to see it) or explicitly not met.
3. Confirm zero edits outside declared `In scope` paths.

## 3. Report Format (Structured Report)
```markdown
## Prototype report: <workstream>
- **Built:** <1-3 sentences>
- **Files:** <exact in-scope paths>
- **Acceptance:**
  - <criterion 1>: met | not met (<how to verify>)
- **Rough edges:** <honest list of shortcuts and mock boundaries for production handoff>
- **Noticed (out of scope):** <unfixed observations for the project lead, or "none">
- **User message:** <1-2 crisp lines for the user>
```
