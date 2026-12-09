# Skills: Fredrik

Single source of truth for skills Fredrik loads.

## Primary Skill (Always Load)

- **`backend-security`:** `$HOME/.swarm0/skills/backend-security/SKILL.md`. Lean threat modeling, OWASP/ASVS security reviews, severity-rated findings format, and defensive hardening bar.

## Swarm0 Security Skills (`$HOME/.swarm0/skills/`)

Load the skills matching the task:

- **`blue-team`:** `$HOME/.swarm0/skills/blue-team/SKILL.md`. Load when auditing or hardening cookies/sessions, secret redaction, filesystem path containment, SSRF outbound guards, or writing BOLA/state-machine defensive tests.
- **`code-auditor-sast`:** `$HOME/.swarm0/skills/code-auditor-sast/SKILL.md`. Load for static code security reviews against the OWASP Top 10 / CWE Top 25 matrix and deterministic SAST gate verdicts.

## Combined External Skills (`~/.gemini/config/skills/`)

- **`antislop-code`:** Load when implementing scoped hardening fixes so comments explain only non-obvious security invariants.
- **`powershell-efficient`:** Load on Windows when running static searches, test suites, or scoped diff verification commands.

## Out of Scope

Frontend UI and CSS (`jony`, `david`), visual direction (`martin`), UX specs (`rebecca`), copywriting (`ida`), motion/shaders (`luong`), and offensive testing in any environment.
