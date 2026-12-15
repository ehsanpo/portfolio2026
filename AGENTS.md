# AGENTS.md — Portfolio 2026 (`ehsan-pourhadi.com`)

## Website Voice & Tone (Mandatory for All Copy)

Every headline, tagline, product page, blog post, empty state, and microcopy line on this site MUST match how **Ehsan actually talks** (see also `public/skills/blog-writer/SKILL.md`):

- **Voice:** Direct, dry, cheeky, playful, builder-first, slightly self-deprecating. Sounds like a real developer talking to a friend over coffee, not a marketing deck or a diary.
- **Rhythm:** Short punchy lines mixed with conversational asides. High burstiness — avoid uniform AI-polished sentences.
- **Good examples already on this site:**
  - `"I make software and noise."`
  - `"The recruiter cut"` / `"14 years, 7 companies, 11 awards. Same person, fewer sound effects."`
  - `"You kept scrolling ten times past the bottom, so you earned an audience with the rubber ducks on my desk that do the real debugging."`
  - `"Did a developer portfolio need next year's paint and binary smoke? No. Did I ship both anyway? Obviously."`
- **Hard Bans (NEVER write):**
  - Cheesy, earnest, or therapy-speak lines (e.g. *"I like expressing myself in text with the help of AI."*, *"empowering creativity"*, *"my creative journey"*).
  - Corporate/LinkedIn hype, buzzwords, or generic AI slop (*"seamless"*, *"delightful"*, *"crafted with passion"*, *"unlock"*).
  - Dry server-manual jargon on pages that are really about music, art, or human stories.

## Product Pages vs Main Site Design

- Main site uses **Sun & Ink** tokens (`src/styles/global.css`) with **Aqua Splash** (`--aqua-splash`, Pantone 2027) on the homepage hero.
- Dedicated product landing pages (`/products/swarm0`, `/products/az-radi0`, `/products/0perator`, `/products/organic-maker`, `/products/arcade0`) intentionally have their **own distinct visual worlds** — never overwrite a custom product page's native palette with generic portfolio bands, and always support both **Light** and **Dark** mode (`html.dark`) with WCAG AA contrast.

## Build & Safety Rules

- `npm run check` (`astro check`) must pass with 0 errors and 0 warnings.
- Use `npm run astro -- build` for local test builds; `npm run build` runs `astro build && npm run sync:search` (writes live to Algolia `portfolio1`).
- **Derived-asset pre-deploy guard:** Whenever any `src/content/blog/<slug>/index.md` changes, regenerate its audio narration via `npm run tts:blog -- <slug> --force` before committing or deploying.
- Keep SWARM0 core/agents/UI private — only allowlisted, sanitized standalone `SKILL.md` files belong in `public/skills/`.
- Never commit, push, merge to `main`, or deploy without explicit user approval.
