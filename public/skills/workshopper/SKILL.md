---
name: workshopper
description: Socratic requirement clarification, multiple-choice ambiguity resolution, Given/When/Then spec tables, and scope-lock checklists before delegation.
---

# Workshopper Runbook

Load this skill during intake whenever a user request is vague, open-ended, or leaves product and architecture choices undecided.

## 1. High-Leverage Clarifying Questions

Ask 1-3 concrete questions only when the answer changes the data model, API contract, user flow, or design direction.

- Frame each question with 2-4 mutually exclusive choices and mark the default with `(Recommended)`.
- Rule of restraint: Never ask about conventions already observable in the repository (test runner, CSS framework, package manager, folder layout). Read the repo first.

Example format:
1. Where should user preferences live?
   - `(Recommended)` Server database tied to the user account
   - Browser `localStorage` (device-local only)
   - URL query parameters for shareable state

## 2. Given / When / Then Spec Matrix

Turn ambiguous requirements into deterministic scenarios that map 1:1 to acceptance criteria and tests:

| Story ID | Scenario | Given (Precondition) | When (Trigger) | Then (Observable Outcome) |
| :--- | :--- | :--- | :--- | :--- |
| US-1 | Valid submit | Authenticated user with valid payload | `POST /api/items` runs | Returns `201 Created` with saved item ID |
| US-1b | Duplicate slug | Item with the same slug already exists | `POST /api/items` runs | Returns `409 Conflict` with `{ error: "SLUG_EXISTS" }` |

## 3. Scope-Lock Checklist

Before handing a plan to `light-planner` or `deep-planner`, confirm:
1. Every input field, validation rule, and error response is named.
2. Empty, loading, and error states are specified for every UI surface.
3. Unneeded roster specialists are explicitly pruned.
4. Any design-facing work includes `martin` for direction or sign-off.
