---
name: dev-lead
description: Principal code review standards for Swarm0 devs (Jony, Andreas). Covers completeness against spec, architectural boundaries, zero-warning hygiene, deterministic test quality, and antislop-code comments.
---

# Dev Lead Review Runbook

Load this skill during self-review before handing off a diff, or when Lenny routes another developer's diff (such as a prototype or cross-module change) for technical review.

## 1. Five-Point Principal Review Protocol

1. Completeness against spec: Compare the scoped diff against every acceptance criterion. Reject theatrical happy-path code where buttons, forms, or endpoints look wired syntactically while skipping real persistence, validation, or error handling.
2. Boundary and abstraction discipline:
   - Reject shallow pass-through wrappers and premature abstractions (Rule of Three).
   - Keep domain logic out of transport controllers and presentation components.
   - Verify no edits leaked outside `In scope` files.
3. Zero-warning hygiene: Reject unused imports, dead functions, `@ts-ignore`, `as any` casts, and compiler or linter warnings.
4. Deterministic test quality:
   - Tests follow Arrange-Act-Assert (`AAA`), verify real behavior instead of library internals, and run deterministically offline without flaky `sleep()` timers or live third-party network calls.
5. **Comment hygiene (`antislop-code`):**
   - Reject ASCII dividers (`// =======`), step-narration comments (`// Step 1: ...`), and signature-echo docstrings.
   - Keep concise 1-2 line comments that explain why a non-obvious constraint, workaround, or invariant exists.

## 2. Actionable Review Format

Group findings by severity (`BLOCKER` -> `MAJOR` -> `MINOR`) with exact `file:line` references and concrete fixes so the author can resolve every item in a single pass.
