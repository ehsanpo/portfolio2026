---
name: deep-planner
description: Multi-module Epic decomposition, interface-first DAG wave sequencing, disjoint file partitioning, and verifiable acceptance criteria for complex multi-module engineering tasks.
---

# Deep Planner Runbook
Load this skill for complex, multi-workstream, or cross-layer tasks where parallel specialists need strict sequencing and shared contracts.

## 1. Interface-First Wave Sequencing
Order complex workstreams so downstream specialists never guess upstream types, schemas, or endpoints:

1. Wave 1 (Direction, Contracts & Data):
   - Design direction (Art Direction) and UX specs or tokens (UX Design) when UI changes.
   - Database migrations, shared domain types, and API contracts (Backend) plus threat modeling (Security) when auth, PII, or trust boundaries change.
2. Wave 2 (Core Services & Backend):
   - Business logic, API handlers, background jobs, and backend tests (Backend).
3. Wave 3 (UI, Copy & Motion):
   - Production UI components wired to Wave 2 endpoints (Frontend), rapid prototypes when requested (Prototyping), microcopy and empty/error states (UX Copywriting), and motion or shader work (Creative Visual).
4. Wave 4 (Design, Security & Final Gates):
   - Design sign-off (Art Direction sign-off on UX, copy, and visual work), accessibility audit (UX Design), security audit (Security), and final acceptance review.

## 2. Disjoint File Ownership
Two workstreams running in parallel must never write to the same file. If two tasks touch the same router, schema, layout, or config file, either combine them under one specialist or put one in a later wave.

## 3. Binary, Verifiable Acceptance Criteria
Write every acceptance criterion using Trigger -> Observable Outcome -> Verification Command:

- Vague: "Backend endpoint handles errors properly."
- Verifiable: "POST /api/orders returns HTTP 422 with `{ error: 'INSUFFICIENT_STOCK', item_id }` when requested quantity exceeds inventory, verified by `npm test -- orders.spec.ts`."
- Vague: "Make the dashboard responsive."
- Verifiable: "Dashboard grid collapses from 3 columns (`>= 1024px`) to 2 columns (`640px-1023px`) to 1 column (`< 640px`) with no horizontal overflow and tap targets at least `44x44px`."

## 4. Rollback & Blast-Radius Checks
- Expand-and-contract migrations: Add nullable or defaulted columns before removing or renaming live columns so rollbacks stay safe.
- Offline deterministic tests: Require workers to mock or stub external network calls in automated tests so CI runs reliably offline.
