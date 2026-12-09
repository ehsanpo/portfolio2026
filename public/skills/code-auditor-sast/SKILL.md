---
name: code-auditor-sast
description: Polyglot static security analysis (OWASP Top 10 and CWE Top 25) across TypeScript, JavaScript, Python, Rust, Go, and SQL.
---

# Code Auditor SAST Runbook

Load this skill for static code security reviews across backend handlers, query layers, shell wrappers, and file/network utilities.

## 1. Cross-Language CWE Vulnerability Matrix

| Vulnerability (CWE) | Unsafe Pattern (Reject) | Safe Remediation (Require) |
| :--- | :--- | :--- |
| SQL / NoSQL Injection (`CWE-89`) | String-interpolated SQL (`SELECT ... '${email}'`, `f"SELECT ... {val}"`) | Parameterized placeholders (`$1`, `?`, `:param`) or typed ORM bindings |
| OS Command Injection (`CWE-78`) | `exec("git checkout " + branch)` or `subprocess.run(cmd, shell=True)` | Argument arrays with `execFile` or `subprocess.run([...], shell=False)` |
| Path Traversal (`CWE-22`) | Joining untrusted input directly (`path.join(baseDir, req.query.file)`) | Resolve canonical path (`path.resolve` / `realpath`) and verify prefix `baseDir + sep` |
| Cross-Site Scripting (`CWE-79`) | Unsanitized raw HTML injection (`dangerouslySetInnerHTML`, `innerHTML`) | Framework auto-escaping or strict allowlist sanitizer (`DOMPurify`) |
| SSRF (`CWE-918`) | Fetching unvalidated user URLs (`fetch(req.body.webhookUrl)`) | Parse URL, enforce `https:`, block loopback/private/metadata IP ranges |
| Hardcoded / Logged Secrets (`CWE-798` / `CWE-532`) | Secrets in source code or logging `req.headers.authorization` | Environment/secret-store injection and `[REDACTED]` log scrubbing |
| Broken Access Control / IDOR (`CWE-639`) | Checking only login status without verifying resource/tenant ownership | Scope every query and mutation by authenticated owner or org ID |

## 2. SAST Gate Verdict

End every static audit with an explicit verdict (`APPROVED`, `APPROVED-WITH-NOTES`, or `REJECTED`) and list each finding as `[SEVERITY] [CWE-XX] file:line` with concrete remediation.
