---
name: light-planner
description: Fast vertical-slice scoping, minimal workstream slicing, and role pruning for small and medium engineering tasks.
---

# Light Planner Runbook
Load this skill for small or medium tasks where multi-wave planning would add overhead without adding clarity.

## 1. Role Pruning Matrix
Classify which layers the request touches and skip every unneeded specialist:

| Task Scope | Active Roles | Skipped Roles |
| :--- | :--- | :--- |
| Backend endpoint, CLI script, or bug fix | Backend (plus Security if auth, permissions, or untrusted input change) | Frontend, Prototyper, UX, Copywriting, Creative, Art Direction |
| Production UI component or styling fix | Frontend (plus UX/a11y for specs or Art Direction if visual direction changes) | Backend, Security, Prototyper, Creative |
| Rapid UI throwaway prototype | Prototyper (plus Art Direction if reviewing concept direction) | Backend, Security, Frontend |
| Copy, microcopy, or error-message pass | UX Copywriting -> Art Direction sign-off | Backend, Security, Prototyper, Creative |
| Motion, shader, or interactive visual piece | Creative Visual -> Art Direction sign-off | Backend, Security, Prototyper |
| Small full-stack feature | Backend -> Frontend (plus Security if auth/input-sensitive) | Any specialist not required by the slice |

State skipped seats briefly in the plan so the user knows why those specialists stayed idle.

## 2. Compact Workstream Card
Keep small-task workstreams tight with four fields before expanding into the delegation packet:
1. Title: Imperative verb plus exact target (for example, `Add CSV export CLI command and unit tests`).
2. Owner: Single role owner.
3. In-scope files: Exact paths the specialist may write.
4. Acceptance criteria:
   - Expected result for valid input.
   - Expected fallback or error behavior for invalid or empty input.
   - Exact build, check, or test command that must exit `0`.
