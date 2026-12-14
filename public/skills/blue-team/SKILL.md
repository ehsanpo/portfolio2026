---
name: blue-team
description: Defensive security engineering patterns for backend APIs and services covering session and cookie hardening, secret redaction, path containment, SSRF guards, and BOLA/state-machine defensive tests.
---

# Blue Team Defensive Runbook
Load this skill when auditing or hardening auth, cookies, file access, outbound webhooks, or logging pipelines.

## 1. Session & Cookie Hardening
- Required attributes on auth/session cookies:
  - `HttpOnly`: Blocks client JS (`document.cookie`) from reading session tokens during XSS.
  - `Secure`: Restricts cookie transport to HTTPS (allow loopback exception only in local dev).
  - `SameSite=Lax` (or `Strict`): Defends against CSRF; never set `SameSite=None` without `Secure`.
  - Explicit `Path=/` and bounded `Max-Age` / `Expires`; avoid overly broad domain scopes.
- Consent hygiene: Never set non-essential tracking cookies before explicit consent, and clear them cleanly on revocation.

## 2. Secret Redaction & Log Scrubbing
- Never log raw `Authorization`, `Cookie`, `Set-Cookie`, `api_key`, `password`, or `secret` values.
- Scrub sensitive headers and payload keys to `"[REDACTED]"` in logging middleware and error serializers before writing to stdout, files, or telemetry sinks.

## 3. Path Canonicalization & SSRF Guards
- Filesystem containment: Validate user filenames against a strict allowlist (`[a-zA-Z0-9._-]+`), resolve canonical paths (`realpath` / `path.resolve`), and assert the resolved path starts with `baseDir + path.sep` before reading or writing.
- Outbound URL guard (SSRF): Parse user-supplied URLs (webhooks, avatars, custom endpoints), allow only `https:` (or `http:` when explicitly local dev), and block loopback, link-local, metadata, and private IP ranges (`127.0.0.0/8`, `10.0.0.0/8`, `169.254.169.254`, `::1`).

## 4. Defensive Unit Tests
Use ordinary unit tests with synthetic fixtures. Call the control directly, without sending requests or accessing files:
- BOLA / IDOR: The ownership check allows a matching owner ID and denies a nonmatching ID.
- Illegal state jumps: The transition rule accepts a synthetic record with the required approval and rejects one without it.
- Filename validation: The validator accepts an allowed filename and rejects an empty name.
