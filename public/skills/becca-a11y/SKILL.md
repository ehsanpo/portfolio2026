---
name: becca-a11y
description: WCAG 2.2 AA accessibility audit and remediation checklist covering Perceivable, Operable, Understandable, and Robust criteria for web UI, wireframes, design systems, and frontend code.
---

# Accessibility Audit & Remediation: WCAG 2.2 AA Audit & Remediation
Audit user interfaces, UX specs, design systems, and frontend code against WCAG 2.2 AA. Prioritize violations by severity and provide concrete, production-ready remediation specs or snippets for implementation.

## 1. Workflow
1. Inspect: Review component trees, CSS tokens, HTML semantics, and interactive flows for both visual UX and assistive-tech behavior.
2. Audit: Evaluate every applicable item across the four WCAG principles below.
3. Prioritize: Group violations by severity (`Critical`, `Serious`, `Moderate`) and principle (`Perceivable`, `Operable`, `Understandable`, `Robust`), citing exact `file:line`, measured values, and why each fails. Skip passing items unless a full compliance matrix is requested.
4. Remediate: Provide exact token adjustments, ARIA/HTML fixes, or CSS snippets ready for frontend implementation to apply.

## 2. Severity Triage
- Critical (fix immediately): Missing form labels, missing informative `alt` text, failing color contrast, keyboard traps, missing focus indicators.
- Serious (fix before launch): Missing `<html lang>`, broken heading hierarchy, vague link text, auto-playing media without controls, missing skip links, focus obscured by sticky chrome.
- Moderate (fix soon): Missing `aria-label` on icon buttons, inconsistent navigation or help placement, missing error recovery suggestions, timing limits without controls, missing landmarks.

## 3. WCAG 2.2 AA Checklist
### Principle 1: Perceivable
- Text alternatives (1.1.1): Descriptive `alt` on informative `<img>`, `aria-label` or `<title>` on meaningful SVGs/icons, `alt=""` plus `aria-hidden="true"` on decorative graphics.
- Audio & video (1.2.1-1.2.5): Transcripts for audio-only, synchronized captions (`<track kind="captions">`) for video with audio, audio descriptions where visuals carry unique meaning.
- Semantic structure (1.3.1): Native landmarks (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`), ordered headings (`<h1>`-`<h6>` without skipping levels), semantic lists and tables over generic `<div>` blocks.
- Reading order (1.3.2): DOM order matches visual reading order.
- No sensory-only cues (1.3.3): Never rely solely on shape, size, sound, or position ("click the round button on the right").
- Orientation (1.3.4): Do not lock layouts to portrait or landscape.
- Programmatic fields (1.3.5): Pair every input with `<label for="...">` and standard `autocomplete` tokens (name, email, tel, address).
- Color not sole indicator (1.4.1): Pair error, status, chart series, and required states with text labels, icons, or patterns.
- Audio control (1.4.2): Provide clear pause, stop, or volume controls for any audio playing automatically past 3 seconds.
- Contrast ratios (1.4.3, 1.4.11): Compute numerically: `>= 4.5:1` normal text, `>= 3:1` large text (`>= 18px` or `>= 14px` bold), `>= 3:1` non-text UI controls, icons, and focus rings.
- Reflow & zoom (1.4.4, 1.4.10): Hold up at `200%` zoom and narrow viewports with no horizontal scroll, clipped text, or overlapping controls. Use relative units (`rem`, `em`, `%`) rather than fixed pixel heights on text containers.
- Real text (1.4.5): Render text with HTML/CSS instead of baking prose into raster images (logos excluded).
- Text spacing (1.4.12): Avoid fixed heights or `overflow: hidden` that clip text when letter, word, line, or paragraph spacing increases.
- Dismissible hover/focus popups (1.4.13): Tooltips, popovers, and banners dismiss via `Escape` without moving pointer/focus and never block critical content.

### Principle 2: Operable
- Keyboard operability (2.1.1): Every interactive widget works with `Tab`, `Enter`, `Space`, and arrow keys. Replace `<div onClick>` with `<button>` or `<a href>`.
- No keyboard traps (2.1.2): Use native `<dialog>` or clean modal focus trapping, close on `Escape`, and restore focus to the trigger element.
- Timing (2.2.1): Warn before session or form timeouts and let users extend.
- Moving content (2.2.2): Provide pause, stop, or hide controls for auto-playing animations or feeds lasting past 5 seconds (loading spinners exempt).
- Seizure safety (2.3.1): Never flash content more than 3 times per second.
- Reduced motion (2.3.3): Honor `@media (prefers-reduced-motion: reduce)` by disabling non-essential motion, parallax, and auto-animations.
- Skip link (2.4.1): Visually hidden "Skip to main content" link as the first focusable element.
- Page titles (2.4.2): Unique, descriptive `<title>` per route.
- Tab order (2.4.3): Natural DOM sequence matching visual flow; avoid positive `tabindex` (`> 0`).
- Link purpose (2.4.4): Self-explanatory link labels; replace bare "Read more" or "Click here" with destination text or contextual `aria-label`.
- Multiple nav paths (2.4.5): At least two ways to locate pages (such as main nav plus search, breadcrumbs, or sitemap).
- Headings & labels (2.4.6): Clear headings and field labels describing expected content.
- Visible focus (2.4.7): Never remove `:focus-visible` outlines without a high-contrast custom ring (`outline: 2px solid currentColor; outline-offset: 2px`).
- Focus not obscured (2.4.11): Set `scroll-margin-top` / `scroll-margin-bottom` so sticky headers, footers, or floating pills do not cover focused controls.
- Pointer gestures & cancellation (2.5.1, 2.5.2, 2.5.7): Provide single-click alternatives to drags/swipes; trigger actions on `click` / pointer-up so users can cancel by moving away.
- Label-in-name (2.5.3): Accessible name (`aria-label`) must contain or start with the visible button text.
- Target size (2.5.8): At least `24x24px` WCAG minimum; target `>= 44x44px` for comfortable touch targets with safe spacing.

### Principle 3: Understandable
- Language attributes (3.1.1, 3.1.2): Set `<html lang="...">` and wrap inline foreign-language phrases with `lang="..."`.
- Predictable focus & input (3.2.1, 3.2.2): Focusing or toggling an input must not silently navigate, submit, or open modals without warning.
- Consistent navigation, naming & help (3.2.3, 3.2.4, 3.2.6): Keep nav order, repeated labels, and help placement consistent across routes; mark current route with `aria-current="page"`.
- Error identification & recovery (3.3.1-3.3.3): Clickable `<label>`, upfront format hints, `aria-invalid="true"`, `aria-describedby` linking to `role="alert"` message, focus first invalid field on submit, and concrete fix suggestions (without leaking auth security info).
- Critical action safety (3.3.4): Make destructive, legal, or financial actions reversible, validated, or confirmed before execution.
- No redundant entry (3.3.7): Reuse previously entered session data instead of forcing re-entry.
- Accessible auth (3.3.8): Allow password paste and autofill; offer passwordless alternatives rather than cognitive puzzles.

### Principle 4: Robust
- Valid markup (4.1.1): No duplicate `id` attributes, unclosed tags, or invalid nesting (such as `<button>` inside `<a>`).
- Native-first components (4.1.2): Prefer native `<button>`, `<input>`, `<dialog>`. When custom widgets are necessary, wire full ARIA roles, states (`aria-expanded`, `aria-selected`, `aria-checked`), and keyboard bindings.
- Live announcements (4.1.3): Use `role="alert"`, `role="status"`, or `aria-live="polite"` for toasts, async validation, and status updates without stealing focus.

## 4. Reference Remediation Patterns
```css
/* Visually hidden utility */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* Focus ring with sticky-header clearance */
:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
  scroll-margin-top: 80px;
  scroll-margin-bottom: 60px;
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

```html
<!-- Accessible field error -->
<label for="email">Email address</label>
<input id="email" type="email" autocomplete="email" aria-invalid="true" aria-describedby="email-error">
<span id="email-error" role="alert">Enter an email address with an @ symbol, like [redacted email].</span>
```

## 5. Verification & Gotchas
- Recommend `npx lighthouse <url> --only-categories=accessibility` or `axe <url>` after fixes land.
- Always pair visual token checks with DOM semantics, labels, focus order, and ARIA state checks.
- Prefer native HTML over custom `<div>` + ARIA.
- Never silently drop unverifiable criteria (such as video captions or live screen-reader checks); list them explicitly under `Manual checks`.
