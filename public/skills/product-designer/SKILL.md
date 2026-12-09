---
name: product-designer
description: Design system engineering (DESIGN.md, token scales), OKLCH color architecture, 8-state component contracts, fluid motion defaults, and responsive reflow rules.
---

# Product Designer Runbook

Load this skill when defining design tokens, specifying interactive components, or auditing design-system consistency.

## 1. Five-Tier Semantic Token Architecture

Define colors by semantic role rather than raw color names:

1. Neutral Surfaces & Text (OKLCH Lightness Progression):
   - `bg-background`: Primary canvas (`L ~98-100%` light; `L ~10-12%` dark).
   - `bg-card`: Elevated container surface separated by contrast or a `1px` hairline border.
   - `bg-muted`: Secondary surface for code blocks, filter wells, and inactive tabs.
   - `text-foreground` and `text-muted-foreground`: Both must pass `>= 4.5:1` contrast against both `bg-background` and `bg-muted`.
2. Primary Brand Accent:
   - Keep active accents restrained: 2-3 neutral core values plus 1 deliberate primary accent reserved for primary actions, active nav markers, and focus rings.
3. Dual-Tone Category Tags:
   - Pair a high-lightness, low-chroma tint (`L > 90%` light / `L < 22%` dark) with a contrasting text shade (`L < 25%` light / `L > 85%` dark) in the same hue family to guarantee `>= 4.5:1` contrast.
4. **System Status Tokens (`success`, `warning`, `destructive`, `info`):**
   - Always pair semantic color with an icon and text label so state never relies on color alone.
5. Typography & Optical Sizing:
   - Display headings: tight line-height (`1.1-1.25`) and slight negative tracking (`-0.02em`).
   - Body copy: `14px-16px` (`0.875rem-1rem`), line-height `1.45-1.6`, neutral tracking (`0`).
   - Numeric tables and telemetry: monospace or `font-variant-numeric: tabular-nums` so numbers stay aligned.

## 2. Eight-State Interactive Component Matrix

Every component spec defines all eight states:
- `default`: Resting surface, border, and typography tokens.
- `hover`: Subtle surface or border shift on pointer devices, with a clear touch equivalent.
- `focus`: High-contrast (`>= 3:1`) `:focus-visible` ring; never strip outline without a custom replacement.
- `active`: Immediate pointer-down response (`transform: scale(0.98)` or darker surface step).
- `disabled`: Reduced opacity (`0.5`), `aria-disabled="true"`, non-interactive.
- `loading`: Contextual skeleton or inline spinner with accessible status text.
- `empty`: Explains why no data exists and offers the primary action to create or import data.
- `error`: Inline diagnostic message explaining what failed and how to recover.

## 3. Fluid Motion & Responsive Reflow

- Critically damped springs: Default UI transitions use `damping: 1.0`, `response: 0.3s-0.4s`; reserve bounce (`damping ~0.8`) for momentum drag or flick gestures.
- Spatial consistency: Drawers, sheets, and popovers enter and exit along the same path, anchor `transform-origin` to their trigger, and close with `Escape`.
- Content-driven breakpoints: Reflow layout where content actually breaks (1 column mobile -> 2 columns tablet -> multi-column desktop) rather than shrinking desktop layouts onto phones.
