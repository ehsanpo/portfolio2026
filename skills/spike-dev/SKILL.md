---
name: spike-dev
description: Time-boxed feasibility prototyping and hypothesis testing returning a clear GO, NO-GO, or PIVOT brief for production handoff.
---

# Spike Dev Runbook
Load this skill when starting a time-boxed technical feasibility check instead of a screen prototype.

## 1. Hypothesis-First Workflow
1. State the unknown: Frame the technical risk as a falsifiable question (for example, "Can component X render 5,000 rows smoothly under a 16ms frame budget?").
2. Build the smallest harness: Write an isolated script or sandbox route inside `In scope` that tests only the risky boundary with minimal boilerplate.
3. Stress the edge cases: Test malformed input, narrow viewports, empty states, or load limits right away.
4. Hand off cleanly: Distill the working pattern into a brief snippet and list every pitfall frontend or backend engineers must guard against in production.

## 2. Spike Decision Brief
```markdown
## Spike report: <topic>
- **Verdict:** GO | NO-GO | PIVOT
- **Hypothesis:** <question tested>
- **Observed behavior:** <measured timing, render behavior, or API output>
- **Traps found:** <gotchas discovered>
- **Production handoff:** <recommended structure and next specialist>
```
