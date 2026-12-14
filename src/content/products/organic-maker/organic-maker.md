---
title: "Organic Maker"
title2: "Botanical Formulation Studio"
description: "AI formulation studio and raw-material matcher built for Organic Makers (Malmo, Sweden) with Next.js 16, React 19, Drizzle ORM, PostgreSQL pgvector, Auth0, and the Vercel AI SDK."
tagline: "Botanical formulation studio with hybrid pgvector search, deterministic batch math, and Torrhetsgrad 0-10 matching."
date: "2026-11-29"
permalink: "organic-maker"
client: "Organic Makers"
agency: "Personal Project"
case_link_url: "https://organicmakers.ehsan-pourhadi.com/"
type: "product"
category:
  - AI Integration
  - Backend
  - Full-Stack
tag:
  - Next.js 16
  - React 19
  - Drizzle ORM
  - PostgreSQL
  - pgvector
  - Auth0
  - Vercel AI SDK
  - OpenAI
  - Zod
background_image: "cover.svg"
cover: "cover.svg"
logo: "logo.svg"
onHome: false
---

## Overview

Organic Maker (HerbalAI v2) is a botanical and cosmetic formulation web application built for Organic Makers in Malmo, Sweden. It pairs a structured PostgreSQL catalog of 270 cosmetic raw materials and 163 recipes and guides from Organic Makers Receptbloggen with an AI formulation studio and an interactive skin-type matcher.

Instead of letting a language model guess batch weights, lye ratios, or safety warnings, the application runs deterministic server-side calculations against the database and streams structured tool results alongside concise Swedish or English guidance.

## Core Capabilities

### Formulation Studio (`/studio`, `/inline`)

The streaming chat endpoint (`/api/chat`) uses the Vercel AI SDK (`ai` v7) with OpenAI `gpt-4.1` and four Zod-validated tools:

- `searchIngredients`: runs concurrent SQL keyword/metadata scoring and `pgvector` cosine similarity (`text-embedding-3-small`, 1536 dimensions, HNSW index), merged with Reciprocal Rank Fusion (`K = 60`).
- `searchRecipes`: searches Receptbloggen recipes and DIY guides and hydrates every `matched_ingredient_id` with live product URLs, SEK pricing, available package sizes, and `Torrhetsgrad` values.
- `filterByTorrhetsgrad`: queries oils and butters by Organic Makers' 0-10 dryness scale (`0` rich/heavy, `10` dry/light) and skin type.
- `calculateFormulation`: computes exact gram weights from ingredient percentages, weighted average `Torrhetsgrad`, NaOH and KOH saponification requirements from stored SAP values, package bundle pricing in SEK, and safety notices (GHS hazards, allergens, contraindications, and topical vs. aromatherapy route flags).

The system prompt enforces domain boundaries so off-topic requests are declined rather than answered outside Organic Makers' catalog.

### Interactive Skin Type Finder (`/hudtyp`)

A four-step client workflow lets users pick their base skin feel, up to three skin conditions, preferred `Torrhetsgrad` range, and routine complexity, or start from four presets.

- Computes a recommended `Torrhetsgrad` interval and fatty-acid profile immediately on the client without extra network waterfalls.
- Filters out non-skincare catalog entries (candle waxes, packaging, raw lye).
- Automatically removes GHS-hazard items, essential oils, and fragrance oils when sensitive or eczema-prone skin is selected.
- Groups matched raw materials into hydrolates, base oils and butters, and active extracts, plus matching DIY recipes.
- Provides a one-click hand-off (`/?prompt=...`) that opens a fresh Formulation Studio session and submits the tailored batch request.

### Catalog Explorers and Admin Analytics (`/library`, `/recipes`, `/admin`)

The `/library` and `/recipes` routes render server-side from cached PostgreSQL queries (`getCachedLibraryData`, `getCachedRecipesData`). The `/admin` dashboard is protected by Auth0 (`@auth0/nextjs-auth0`) with admin email gating and exposes persisted conversations, token usage counters (`input_tokens`, `output_tokens`, `total_tokens`), product impression and click tracking (`analytics_events`), and per-user or IP rate-limit controls.

## Architecture and Data Model

### Stack

- Next.js 16 (`16.4.6`) App Router, React 19 (`19.3.0`), TypeScript 5, and Tailwind CSS 4 (`@tailwindcss/turbopack`).
- PostgreSQL with `pgvector` and Drizzle ORM (`drizzle-orm`, `postgres`, `drizzle-kit`).
- Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`), OpenAI (`gpt-4.1`, `text-embedding-3-small`), and Zod (`4.6.7`).
- Auth0 (`@auth0/nextjs-auth0`) and Docker (`Dockerfile`, `docker-compose.yml`, `docker-compose.prod.yml`).

### Schema Highlights (`src/db/schema.ts`)

- `ingredients`: INCI, CAS, EINECS, origin, certifications, `torrhetsgrad`, SAP NaOH/KOH values, fatty acid profiles, bioactive compounds, GHS hazards, allergens, contraindications, stock status, sizes, and SEK prices.
- `ingredient_chunks` and `recipes`: chunked text and recipe records indexed with HNSW `vector_cosine_ops` on 1536-dimension embeddings.
- `conversations`, `conversation_messages`, and `analytics_events`: persistent chat history, token accounting, tool latency, and product impression/click telemetry.
