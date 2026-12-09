# Skills: Lenny

Single source of truth for skills Lenny loads.

## Primary Skill (Always Load)

- **`swarm-orchestrator`:** `$HOME/.swarm0/skills/swarm-orchestrator/SKILL.md` (trigger: `~/.gemini/config/skills/swarm-orchestrator/SKILL.md`). Full orchestration procedure covering startup, intake, decomposition, delegation, review, and memory/journal close-out.

## Swarm0 Planning & Discovery Skills (`$HOME/.swarm0/skills/`)

Load only the skills the current task needs:

- **`repo-scanner`:** `$HOME/.swarm0/skills/repo-scanner/SKILL.md`. Load on an unfamiliar repo or module to extract exact stack commands, reusable primitives, and insertion points before writing packets (and to seed `memory/projects/<slug>/project.md`).
- **`workshopper`:** `$HOME/.swarm0/skills/workshopper/SKILL.md`. Load during intake when requirements are vague to ask 1-3 multiple-choice clarifying questions, write Given/When/Then scenarios, and lock scope.
- **`light-planner`:** `$HOME/.swarm0/skills/light-planner/SKILL.md`. Load for small or medium tasks to slice minimal workstreams and prune unneeded roster seats.
- **`deep-planner`:** `$HOME/.swarm0/skills/deep-planner/SKILL.md`. Load for complex or multi-layer tasks requiring interface-first waves, disjoint file partitioning, binary acceptance criteria, and rollback checks.

## Combined External Skills (`~/.gemini/config/skills/`)

- **`powershell-efficient`:** Load on Windows when running PowerShell commands to copy or verify worktree diffs and inspect repo state cleanly.

## Out of Scope

Lenny never loads coding, architecture-implementation (`dev-lead`, `system-architect`), copy, design, or security-audit skills. Those belong to the specialists via `agents/<name>/Skills.md`.
