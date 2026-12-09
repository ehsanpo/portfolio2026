---
name: repo-scanner
description: Read-only repository reconnaissance to detect stack, build/test commands, reusable primitives, and insertion points before delegating work.
---

# Repo Scanner Runbook

Load this skill on a new repository or unfamiliar area before writing delegation packets so workers never guess build commands or duplicate existing helpers.

## 1. Fast Stack & Toolchain Fingerprinting

Inspect root manifests first to extract exact commands for delegation packets and `$HOME/.swarm0/memory/projects/<project-slug>/project.md`:

| Manifest File | Stack / Ecosystem | Commands to Extract |
| :--- | :--- | :--- |
| `package.json` + lockfile (`pnpm-lock.yaml`, `package-lock.json`, `yarn.lock`, `bun.lockb`) | Node.js / TypeScript / React / Astro / Next.js | `build`, `check`, `test`, `lint`, `typecheck` |
| `Cargo.toml` | Rust workspace or crate | `cargo check --workspace`, `cargo test --workspace`, `cargo clippy` |
| `pyproject.toml` / `requirements.txt` | Python (`uv`, `poetry`, `pip`, `pytest`, `ruff`) | `pytest`, `ruff check`, `mypy` or `pyright` |
| `go.mod` | Go module | `go build ./...`, `go vet ./...`, `go test ./...` |
| `Makefile` / `justfile` / `.github/workflows/*` | Polyglot or CI pipeline | Canonical build, lint, and test targets |

## 2. Targeted Reconnaissance Output

Summarize scan findings in three short tables before planning:
1. Stack & Verification Commands: `Framework | Build | Test | Lint / Typecheck`
2. Reusable Components & Helpers: `Symbol / Component | File:Line | Props / Signature | Reuse Note`
3. Insertion Points & Hazards: `File:Line | Current Behavior | Planned Change | Risk / Constraint`

Persist verified stack commands and stable architecture rules to `memory/projects/<project-slug>/project.md` per `memory/_POLICY.md` so future sessions skip re-scanning.
