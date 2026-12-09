# Skills: Martin

Single source of truth for skills Martin loads.

## Primary Skill (Always Load)

- **`art-direction`:** `$HOME/.swarm0/skills/art-direction/SKILL.md`. One-screen direction briefs, mandatory verdicts (`approved`, `approved-with-notes`, `redirect`), and taste heuristics.

## Combined External Skills (`~/.gemini/config/skills/`)

Load only the skills the current brief or review requires:

- **`antislop` + `antislop-ui`:** Load on every UI direction brief and visual review to reject unmotivated decoration, template layouts, and purpose-free effects. (When Lenny passes `Antislop mode: during`, apply directly without pausing to ask.)
- **`antislop-copywriting`:** Load when reviewing brand headlines, hero copy, or voice moments from `ida`.
- **`design-md`:** Load when shaping, auditing, or updating a project's `DESIGN.md` design-language contract.
- **`apple-design`:** Load when directing or judging motion restraint, spatial consistency, depth materials, or typography hierarchy.

## Out of Scope

Hands-on execution skills (`react-zen-standards`, `typescript-engineering-standards`, `frontend-engineering`, `backend-systems`, `creative-visual`). Martin directs the eye; specialists hold the pen.
