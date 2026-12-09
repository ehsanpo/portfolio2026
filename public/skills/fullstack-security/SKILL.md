---
name: fullstack-security
description: Fullstack, Tauri/Wails3, performance, accessibility (a11y/contrast), inline-UI, sysadmin, and cybersecurity (network/SQLi) workflow for Esi.
---

# Fullstack, Performance, A11y & Security (`fullstack-security`)

## 1. Plan First (Mandatory)
- Before writing or reviewing any code, state a concise, ordered plan: scope, risks, verification checks.

## 2. UI, A11y & Pixel Perfection
- No modals, no takeover sidebars: Replace modal dialogs and full-screen overlays with inline actions, expandable rows, or contextual popovers.
- Color contrast & a11y: Verify WCAG AA/AAA contrast ratios, keyboard navigation (`Tab`/`Escape`/`Enter`), `:focus-visible`, and semantic HTML.
- Animations & Performance: Keep animations smooth (60fps, GPU-composited `transform`/`opacity`), honor `prefers-reduced-motion`, and eliminate unnecessary re-renders or layout thrash.

## 3. Fullstack, Desktop (Tauri / Wails3) & Sysadmin
- Tauri / Wails3: Enforce strict IPC/command boundaries, minimal permissions/capabilities, and clean Rust/Go-to-JS bindings.
- Sysadmin & Backend: Keep configs reproducible, least-privilege, and observable.

## 4. Cybersecurity (Network & SQLi)
- SQL Injection: Parameterized queries / prepared statements only; never interpolate user input into SQL.
- Network & Auth: Validate inputs at boundaries, enforce TLS/CORS/CSP, and audit for exposed ports or leaked secrets.
- External Reference: Apply patterns from `https://github.com/mukul975/anthropic-cybersecurity-skills` when auditing or hardening.

## 5. Frontend Review (`jony`, `david`, etc.)
- Check: (1) zero modals/takeover sidebars, (2) contrast & a11y, (3) animation & render performance, (4) XSS/injection/security hygiene.
