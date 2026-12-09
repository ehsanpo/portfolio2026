---
name: system-architect
description: Software architecture standards for Swarm0 devs (Andreas, Jony). Covers contract-first API and schema specs (CONTRACTS.md), unidirectional module boundaries, external service adapters, and concise ADRs.
---

# System Architect Runbook

Load this skill when frontend (`jony`) and backend (`andreas`) work in parallel against shared boundaries, or when a major architectural choice needs a written ADR.

## 1. Contract-First Design (`CONTRACTS.md`)

When parallel worktrees share an API or schema, write the contract before coding:

- Endpoint: Exact route and HTTP method (for example, `POST /api/v1/resources`).
- Auth & headers: Required token or session scope, `Content-Type`, and idempotency key when mutating.
- Request payload: Exact field names, types, nullability, and validation constraints (min/max, pattern, enum).
- **Success response (`200` / `201`):** Exact JSON structure with a concrete example.
- Error envelope: Standardized shape (`{ "error": { "code": "...", "message": "...", "details": [...] } }`) mapped to explicit 4xx/5xx codes.
- Data schema: Table/collection name, columns, types, nullability, defaults, unique constraints, and composite indexes matching real queries.

## 2. Clean Module Boundaries

- Unidirectional dependency flow: `Transport (HTTP / CLI) -> Application / Use Cases -> Domain Logic -> Infrastructure / Data Adapters`.
- External service isolation: Wrap third-party SDKs, LLM providers, payment gateways, and storage engines behind thin domain adapters so they can be swapped or mocked cleanly in offline tests.
- Short lock and transaction scopes: Never hold database write transactions or mutex locks across slow network I/O calls.

## 3. Architecture Decision Record (ADR)

For major architectural choices, record four concise sections:
- Context: Problem and concrete constraints in the repo.
- Options considered: 2-3 viable approaches with trade-offs.
- Decision: Chosen design and why.
- Consequences: Migration path, risks, and verification criteria.
