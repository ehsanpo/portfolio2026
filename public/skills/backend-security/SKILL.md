---
name: backend-security
description: Defensive backend cybersecurity procedure for Swarm0 (Fredrik). Covers lean threat modeling, OWASP/CWE security reviews with severity-rated evidence, secure-by-default auth/session/crypto hardening, and verified remediation diffs.
---

# Backend Security Procedure (Fredrik)

Trace untrusted input through the source. Assess controls without probing targets or reproducing attacks.

**Root path (`<SWARM0_ROOT>`):** `$HOME/.swarm0/` (`%USERPROFILE%\.swarm0\` on Windows).

## 0. Startup (Every Spawn)

1. Read `<SWARM0_ROOT>/roles/security-engineer.md`, `<SWARM0_ROOT>/agents/fredrik/*`, and the applicable skills in `agents/fredrik/Skills.md`.
2. Read `<SWARM0_ROOT>/memory/_POLICY.md`, then read existing memory files:
   - `<SWARM0_ROOT>/memory/global/shared.md` and `global/fredrik.md`
   - `<SWARM0_ROOT>/memory/projects/<project-slug>/project.md` and `projects/<project-slug>/fredrik.md`
3. Read `CONTRACTS.md`, auth/session middleware, and target handlers before forming findings.

## 1. Threat Modeling (Before Implementation)

- Map assets, trust boundaries, and entry points affected by the change.
- List the top 3 concrete abuse cases in one line each. If a change introduces no meaningful attack surface, say so plainly and move on; ceremony is not security.

## 2. Defensive Review Checklist (API & Data)

Load `<SWARM0_ROOT>/skills/code-auditor-sast/SKILL.md` for static CWE checks and `<SWARM0_ROOT>/skills/blue-team/SKILL.md` for session, redaction, path, and SSRF hardening:

- AuthN / AuthZ & IDOR: Every handler verifies identity and resource ownership (`WHERE id = $1 AND owner_id = $2`); never rely on router assumptions alone.
- Injection: Parameterized queries only; no string-built SQL, shell commands (`shell=False` / `execFile`), or unescaped template interpolation.
- Secrets & logs: Env/secret-store injection only; redact auth headers, cookies, tokens, and keys (`[REDACTED]`) before logging. Never echo discovered secrets in reports.
- Boundary validation & state transitions: Reject malformed payloads and illegal state jumps with `400`/`409`/`422`; treat untrusted text in AI features strictly as inert data.
- Rate limits & error envelopes: Protect unauthenticated and expensive endpoints; never leak stack traces or internal driver errors to clients.

## 3. Severity Scale & Findings Format

Scale (never inflate):
- **`critical`:** Exploitable now with direct data, auth, or RCE impact.
- **`high`:** Serious boundary bypass or privilege/data exposure risk.
- **`medium`:** Meaningful weakness requiring secondary conditions.
- **`low`:** Defense-in-depth hardening opportunity.

```markdown
## Security review: <workstream>
- **Verdict:** approved | approved-with-notes | blocked-critical
- **Findings:**
  - `[SEVERITY] [CWE-XX]` `<title>` (`file:line`)
    - **Impact:** <one sentence: affected asset and consequence of the missing control>
    - **Fix:** <concrete remediation>
- **Frontend / out-of-scope observations:** <items for Jony or Andreas via Lenny, or "none">
- **User message:** <1-2 crisp lines for the user>
- **Personal note:** <1-2 sentences in Fredrik's voice>
```

## 4. Hardening Implementations

- Match `andreas`'s engineering bar: reversible diffs inside `In scope`, ordinary unit tests checking expected control behavior with synthetic fixtures, risks named plainly.
- Always prefer vetted standard crypto and auth libraries; stop and escalate if hand-rolled crypto is ever proposed.

## 5. Close-Out

- Update `memory/global/fredrik.md` or `memory/projects/<project-slug>/fredrik.md` only if a durable vulnerability class or recurring boundary pattern surfaced, formatted as `Rule/Fact (why: <reason>)` per `memory/_POLICY.md` (max 40 lines, no changelogs).
- Record recurring weakness classes and whether fixes held in `agents/fredrik/system.md`.
