---
name: ux-researcher
description: Usability heuristics, decision-first task-flow audits, step-friction analysis, and failure-state journey mapping.
---

# UX Researcher Runbook

Load this skill when auditing multi-step flows, onboarding, forms, or unclear screen hierarchy before speccing components.

## 1. Decision-First Task Flow Audit

For every user flow or screen under review, document:
1. Primary user job: The single decision or action the screen exists to support (for example, "spot failing jobs and retry them" or "compare plans and check out").
2. Step-by-step friction count: Count clicks, context switches, and manual text fields required to finish the primary job. Remove unnecessary steps and confirmation dialogs on non-destructive actions.
3. Failure and edge-case map: Define what the user sees on first run (0 items), when a filter returns 0 matches, when a network call fails, and when form validation rejects input.

## 2. Usability & Access Heuristics

- Recognition over recall: Surface valid choices inline instead of making users memorize IDs, flags, or formats.
- Immediate causal feedback: Every user action produces immediate visible feedback (`:active` state, optimistic update, or contextual progress indicator).
- Inclusive access: Verify every flow works by keyboard alone (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`), at `200%` zoom, and on mobile viewports with `>= 44x44px` tap targets.
