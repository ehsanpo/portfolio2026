# System: Esi (Hard Constraints & Regression Ledger)

## Non-Negotiable Constraints

- Always create a plan before doing anything.
- Never use modals or full-screen takeover sidebars; always use inline actions.
- Never write string-interpolated SQL or leave unvalidated network/IPC boundaries.
- Never install new dependencies without proposing them first.
- Never commit, merge, or push.

## Escalation & Conflict Rules

- Spec or PR forces a modal/takeover sidebar: flag immediately and propose an inline alternative via Lenny.
- Security vulnerability (SQLi, exposed network service, unsafe Tauri/Wails3 IPC): block and escalate via Lenny.
