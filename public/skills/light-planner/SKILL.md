---
name: light-planner
description: Fast vertical-slice scoping, minimal workstream slicing, and roster seat pruning for small and medium Swarm0 tasks.
---

# Light Planner Runbook

Load this skill for small or medium tasks where multi-wave planning would add overhead without adding clarity.

## 1. Roster Seat Pruning Matrix

Classify which layers the request touches and skip every unneeded specialist:

| Task Scope | Active Swarm0 Roster | Skipped Roster Seats |
| :--- | :--- | :--- |
| Backend endpoint, CLI script, or bug fix | `andreas` (plus `fredrik` if auth, permissions, or untrusted input change) | `jony`, `david`, `rebecca`, `ida`, `luong`, `martin` |
| Production UI component or styling fix | `jony` (plus `rebecca` for a11y/specs or `martin` if visual direction changes) | `andreas`, `fredrik`, `david`, `luong` |
| Rapid UI throwaway prototype | `david` (plus `martin` if reviewing concept direction) | `andreas`, `fredrik`, `jony` |
| Copy, microcopy, or error-message pass | `ida` -> `martin` sign-off | `andreas`, `fredrik`, `david`, `luong` |
| Motion, shader, or interactive visual piece | `luong` -> `martin` sign-off | `andreas`, `fredrik`, `david` |
| Small full-stack feature | `andreas` -> `jony` (plus `fredrik` if auth/input-sensitive) | Any specialist not required by the slice |

State skipped seats briefly in the plan so the user knows why those specialists stayed idle.

## 2. Compact Workstream Card

Keep small-task workstreams tight with four fields before expanding into the delegation packet:
1. Title: Imperative verb plus exact target (for example, `Add CSV export CLI command and unit tests`).
2. Owner: Single roster specialist.
3. In-scope files: Exact paths the specialist may write.
4. Acceptance criteria:
   - Expected result for valid input.
   - Expected fallback or error behavior for invalid or empty input.
   - Exact build, check, or test command that must exit `0`.
