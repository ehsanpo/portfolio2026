---
title: "Arcade0"
title2: "Autonomous Multi-Agent Engineering Workspace"
description: "Local-first Rust and Tauri v2 desktop workspace for supervised multi-agent software engineering with metered LLM gating, SQLite vector memory, isolated git worktrees, and MCP tooling."
tagline: "Rust and Tauri v2 desktop workspace for supervised multi-agent coding, metered LLM gating, and isolated git worktrees."
date: "2026-11-14"
permalink: "arcade0"
client: "Self"
agency: "Personal Project"
type: "product"
category:
  - Desktop Apps
  - Developer Tools
  - AI Tools
tag:
  - Rust
  - Tauri v2
  - Axum
  - SQLite
  - sqlite-vec
  - FastEmbed
  - MCP
  - React 19
  - TypeScript
background_image: "cover.png"
cover: "cover.png"
logo: "logo.png"
onHome: false
---

## Overview

Arcade0 is a local-first desktop workspace and headless CLI for supervising multi-agent software engineering across isolated git worktrees. Built as a five-member Rust workspace (`edition = 2021`, `rust-version = 1.80`) with a Tauri v2 desktop shell and a React 19 interface, it runs agent workflows against real repositories while enforcing strict token budgets, circuit breakers, and automated build/test verification before any pull request is merged.

## Workspace Architecture

The repository is structured into four core Rust crates and one desktop/CLI application:

- `crates/arcade0-memory`: Local vector memory engine built on `rusqlite`, `sqlite-vec`, and `fastembed`. Supports UTF-8 safe sliding-window chunking, project-isolated vector search (`~/.arcade0/arcade0-vectors.db`), OpenViking progressive disclosure (`L0Abstract`, `L1Overview`, `L2FullSource`), OpenRig team topology presets (`starter`, `workshop`, `factory`) with `.rigbundle` checksum verification, and a FIFO seat typing guard that queues automated handoffs while an operator is actively steering.
- `crates/arcade0-gate`: Local HTTP and SSE reverse proxy on `:20129` routing `/v1/chat/completions`, `/v1/messages`, and card/role-scoped endpoints (`/:card_id/:role/...`). Records every proxied call in SQLite (`~/.arcade0/arcade0-gate-ledger.db`) and enforces three circuit breakers (`TokenBudget`, `RateLimit`, `ErrorStorm`) with a `$1.50` / `150k`-token per-card cap and `$5.00` daily spend limit.
- `crates/arcade0-supervisor`: Worktree and process supervisor that creates `feat/card-<id>` git worktrees, injects a shared `CARGO_TARGET_DIR` build cache, tracks a five-stage terminal lifecycle (`Allocated`, `Provisioned`, `HooksWired`, `SubprocessActive`, `TornDown`), monitors runs with a stall watchdog (silence timeout plus 3x identical error-storm kill), executes stateless `cargo check` and `cargo test` reviews, wires provider activity hooks (`.claude`, `.codex`, `.dsh`), and runs `git merge-tree` conflict inspection for open PRs.
- `crates/arcade0-mcp`: Pure JSON-RPC 2.0 stdio MCP server (routing tracing logs to `stderr`) exposing `memory_query`, `submit_for_review`, and `TOOL_REQUEST`, plus Serena AST code intelligence (`find_symbols`, `file_outline`, `read_symbol`, `search_code`), REA binary triage and verification, and Archify standalone HTML architecture explainers.
- `apps/arcade0-desktop`: Dual-binary package shipping both the Tauri v2 + Axum + Tokio desktop shell (`arcade0-desktop`) and the headless CLI runner (`arcade0`), paired with a React 19, TypeScript, Vite 8, Tailwind CSS 4, Zustand, `@xyflow/react`, and `@xterm/xterm` frontend.

## Key Engineering Flows

### Supervised Worktree Execution and Review

Cards require a locked specification before moving to `ready_to_launch` (`HTTP 400` if unlocked). On launch, the supervisor writes `TASK_INSTRUCTION.md` and `.mcp.json` into the card's git worktree, runs the selected CLI harness (`claude`, `codex`, `mimo`, `agy`, `opencode`, `dsh`, `openclaw`, `nanobot`) under the watchdog, and runs stateless verification before opening a GitHub PR or starting an isolated `:3031` live preview.

### Circuit Breakers, Root-Cause Distillation, and Steer/Resume

When a circuit breaker trips, Arcade0 snapshots the worktree as a WIP commit, distills a three-bullet root-cause summary, and pauses the card. From the UI (`POST /api/cards/:id/steer`), the operator can reset the breaker, top up the token budget (`+50k` tokens), append steering notes to `TASK_INSTRUCTION.md`, and resume execution.

### Multi-Agent Roster and Continuity

Dynamic `.agents/` resolution loads specialist roles across design, discovery, execution, planning, review, security, and special categories with inline instruction, checklist, and mistake-ledger editing. A visual `@xyflow/react` workflow graph supports parallel model queries with judge synthesis (`fusion`), Agent Mailbox, shift handover tickets, and live Arcade Floor telemetry (`GET /api/floor`).

The built-in Design Studio syncs `DESIGN.md` into `FastEmbed`, checks WCAG AA contrast and 44x44px hit targets, renders an 8-state component showcase, and exports W3C Design Tokens and Figma JSON.

## Production Contracts (`CONTRACTS.md`)

- Inbound IPC/HTTP payloads and CLI arguments validate at the boundary via typed `serde` deserialization (`#[serde(deny_unknown_fields)]`), rejecting empty identifiers, path traversal (`..`, `/`, `\`), and invalid UTF-8.
- SQLite operations use parameterized prepared statements only, and no `Mutex`, `RwLock`, or open transaction is held across outbound HTTP or subprocess `.await` boundaries.
- Outbound clients enforce explicit connect, read, and inactivity timeouts (`120s`), bounded retries (`max_retries: 1`), and concurrency limits (`max_concurrency: 4`) through the local gate proxy.
