# ehsan-pourhadi.com

Personal portfolio, writing archive, product showcase, and public AI skills catalog built with Astro, React, and Tailwind CSS.

Live site: [ehsan-pourhadi.com](https://ehsan-pourhadi.com)

## Stack

- **Astro 7.5** (`astro` 7.5.1) — static output, `<ClientRouter />` View Transitions, MDX, and sitemap generation
- **React 19** — interactive islands for the audio deck, search, timeline, social feed, and skill installer
- **Tailwind CSS v4** (`@tailwindcss/vite`) on **Vite 8** — Sun & Ink design tokens (`src/styles/global.css`) with Light and Dark modes
- **TypeScript** — strict type checking via `astro check`
- **Algolia DocSearch** (`@docsearch/js`) — keyboard-accessible site search synced at build time to `portfolio1`
- **Motion & Media** — GSAP, Motion, PhotoSwipe, Zustand, and Brotli/gzip static asset compression

## Highlights

- **Aqua Splash Hero & 3D Coding Desk** — Pantone 2027 Aqua Splash homepage hero pairing an interactive 3D Canvas Coding Desk (`HeroVisualStage`) with ambient Bayer dithering (`PixelDotCanvas`) and binary smoke (`BinaryAsciifyCanvas`).
- **Dedicated Product Worlds** (`/products`) — bespoke landing pages for [AZ-Radi0](https://ehsan-pourhadi.com/products/az-radi0), [0perator](https://ehsan-pourhadi.com/products/0perator), [SWARM0](https://ehsan-pourhadi.com/products/swarm0), [Organic Maker](https://ehsan-pourhadi.com/products/organic-maker), and [Arcade0](https://ehsan-pourhadi.com/products/arcade0), each carrying its own visual system in Light and Dark mode.
- **Public AI Skills Catalog** (`/ai-skills`) — 36 curated standalone `SKILL.md` files served directly from `public/skills/` with copy-paste CLI install into `.agents/skills/<slug>/SKILL.md`. SWARM0 core orchestration, agent bundles, and UI remain private.
- **Blog Audio Narration & Global Audio Deck** — offline Pocket TTS narration pipeline (`scripts/tts-blog-post.mjs`) paired with a persistent header-docked skeuomorphic mini-deck (`GlobalAudioPlayer`), inline `/blog` listen controls, and a full cassette/visualizer player on `/music`.
- **Social Feed** (`/social`) — combines a build-time public GitHub stars snapshot with TikTok reels and LinkedIn posts.
- **Voice & Contributor Contract** — `AGENTS.md` defines the site's builder-first copy voice, design boundaries, and build safety rules, alongside `DESIGN.md` for visual tokens.

## Getting Started

Requires **Node 22.23.4+** (Node 24 LTS recommended) and **Python 3.10+** on `PATH` (for Algolia indexing and Pocket TTS scripts).

```bash
npm install
npm run dev
```

### Common Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local Astro dev server |
| `npm run check` | Run `astro check` (must pass with 0 errors and 0 warnings) |
| `npm run astro -- build` | Local Astro-only production build (skips Algolia sync) |
| `npm run build` | Full production build (`astro build && npm run sync:search`) |
| `npm run sync:search -- --dry-run` | Inspect Algolia search records without network writes |
| `npm run preview` | Preview the built `dist/` output locally |
| `npm run tts:blog -- <slug>` | Generate Pocket TTS narration audio for a single blog post |
| `npm run tts:blog:backfill` | Backfill Pocket TTS narration across blog posts |
| `npm run deploy-gh` | Deploy the static build to GitHub Pages |

## Environment Variables

Copy `.env.example` to `.env` (gitignored) and populate only the keys you need:

```env
# Optional: GitHub API token for authenticated public stars refresh on build
GITHUB_TOKEN=

# Browser search configuration (search-only API key)
PUBLIC_ALGOLIA_APP_ID=
PUBLIC_ALGOLIA_SEARCH_API_KEY=
PUBLIC_ALGOLIA_INDEX_NAME=

# Server-only credentials for build-time indexing
ALGOLIA_WRITE_API_KEY=
ALGOLIA_ADMIN_API_KEY=
```

Never commit `.env`, write keys, or tokens.

## Search Index on Build

`npm run build` runs Astro and then publishes canonical sitemap pages from `dist/` to Algolia `portfolio1` (including local runs of `npm run build`). Set `PUBLIC_ALGOLIA_APP_ID`, `PUBLIC_ALGOLIA_INDEX_NAME=portfolio1`, and `ALGOLIA_WRITE_API_KEY` in the environment or ignored `.env` / `.env.production`.

- Use an index-restricted write key with `browse`, `addObject`, and `deleteObject` permissions — never use the public search key or an admin key for the synchronizer.
- If Astro fails, no sync runs. If configuration, sitemap validation, or Algolia publishing fails, `npm run build` exits nonzero.
- The sync skips non-canonical, `noindex`, and redirect pages, replaces its deterministic records, waits for publishing, and removes only stale records matching its managed ID prefix.
- Use `npm run astro -- build` for local test builds that should not touch Algolia, or `npm run sync:search -- --dry-run` to inspect generated records offline.

## GitHub Stars on `/social`

Production builds refresh public GitHub stars for the account configured in `src/content/socialSources/feed.json`. Set the optional `GITHUB_TOKEN` to use GitHub's authenticated rate limit; non-public repositories are excluded.

A successful refresh atomically replaces `src/data/github-stars-cache.json` with the snapshot and its UTC fetch timestamp. If GitHub is unavailable or validation fails, the build warns and falls back to the last valid snapshot. Development reads the cached snapshot without making network requests.

## Blog Audio Pipeline (Pocket TTS)

Blog posts can ship with pre-rendered narration played through the global audio deck:

```bash
npm run tts:blog -- <slug> [--voice <path>] [--workers <n>] [--threads <n>] [--dry-run] [--force]
npm run tts:blog:backfill
```

## Tests

```bash
node --test tests/github-stars.test.mjs
python -m unittest tests/test_algolia_index.py
```

## Project Structure

```text
/
├── public/
│   ├── audio/              # Music tracks, blog TTS narration, deck SFX
│   ├── img/                # Product, portfolio, and UI imagery
│   └── skills/             # 36 public standalone SKILL.md files
├── scripts/                # Algolia sync, Pocket TTS pipeline, GitHub Pages deploy
├── src/
│   ├── blocks/             # Page section blocks (Hero, Selected Work, Testimonials, etc.)
│   ├── components/         # Astro & React UI components (hero, audio, social, portfolio)
│   ├── content/            # Markdown/MDX collections (blog, portfolio, products, social)
│   ├── data/               # JSON data & build-time caches (resume, ai-ecosystem, stars)
│   ├── layouts/            # Global layout, View Transitions, theme bootstrap
│   ├── pages/              # File-based routes
│   ├── styles/             # Sun & Ink tokens and global styles (global.css)
│   └── utils/              # Data loaders, skill markdown parser, audio/SFX helpers
├── tests/                  # Node and Python verification suites
├── AGENTS.md               # Site voice, tone, and contributor safety rules
├── DESIGN.md               # Design language contract
└── astro.config.mjs        # Astro, Tailwind v4, MDX, sitemap, and compression config
```

## Main Routes

- `/` — Homepage (Aqua Splash hero, 3D Coding Desk, selected work, testimonials, writing)
- `/work` — Work archive and case studies
- `/products` — Product index and dedicated product worlds (`/products/[slug]`)
- `/portfolio` — Visual portfolio and case plates
- `/blog` — Articles with optional on-site TTS audio playback
- `/ai-skills` — 36 curated public standalone `SKILL.md` skills with direct CLI install
- `/skills` — Engineering skills, interactive timeline, and AI workflow
- `/music` — Releases, tape rack, and audio visualizer
- `/social` — GitHub stars snapshot, TikTok reels, and LinkedIn feed
- `/about`, `/life`, `/cv`, `/roles`, `/contact`, `/credits` — Background, printable CV, role-focused pages, and contact
- `/style-guide` — Live component, surface band, and motion showcase
