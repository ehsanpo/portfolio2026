---
name: react-color-system-engine
description: Programmatic color system engineering for AI agents. Defines structured UI token hierarchies (Neutral, Primary, Secondary, System) and enforces OKLCH scaling, dynamic dual-tone tag pairing, and guaranteed contrast compliance in React.
---

# 🎨 Programmatic Color System & Style Guide Engine (AI Coding Skillset)

When generating, refactoring, or building React UI style guides, design system pages, and component architectures, AI agents must strictly adhere to the following core token hierarchies, programmatic generation rules, dynamic pairing formulas, and style guide layout standards.


## 1. Core Structural Hierarchy & Token Categories

A robust productivity UI requires a structured, tiered token architecture:

* **Neutral Colors:** Used to segment the design into distinct blocks (backgrounds, borders, and text) without causing visual fatigue.

* **Primary Colors:** Used for brand identity, active links, primary call-to-action (CTA) buttons, and critical interactive elements.

* **Secondary Colors:** Distinct from primary/system colors; utilized for task category tags to help users visually classify different types of work.

* **Tertiary Colors:** Dedicated specifically to data prioritization (e.g., urgency indicators like high or medium priority).

* **System Colors:** Functional colors that provide immediate feedback on user actions (success, error, warning) and system status (loading, offline, active).


## 2. Token Generation Formula & Concepts (Programmatic Scaling)

Instead of relying on hardcoded static hex codes, scales must be derived programmatically using **OKLCH** (Lightness, Chroma, Hue) to guarantee uniform visual perception:

* **The Neutral Scale Concept:**
* *Light Mode:* Lightness ($L$) starts at peak white/near-white for canvas backgrounds ($L = 98\% \text{ to } 100\%$) and scales down incrementally to near-black ($L = 10\% \text{ to } 15\%$) for primary text and titles.
* *Dark Mode:* Inverted. Canvas backgrounds start low ($L = 10\%$), while text scales up to near-white ($L = 95\%$).


* **Conceptual Implementation Pattern:** Define ramps dynamically by mapping incremental steps across uniform lightness steps rather than guessing hex values.


## 3. Dynamic Tag Pairing Rule & Usage

When rendering colored tags, badges, or categories dynamically, never guess the text color or combine random contrasts. Enforce a strict **Dual-Tone Contrast Rule** to guarantee accessibility:

* **The Concept:**
* *Background Token:* High lightness, low chroma pastel tint ($L > 90\%$) so it sits safely behind content without visual strain.
* *Text Token:* Driven to low lightness ($L < 25\%$ in light mode) sharing the *exact same hue family*, guaranteeing WCAG contrast compliance against its paired background.


* **Conceptual Implementation Pattern:** Pass a hue angle into a token generator that pairs a high-lightness background tint with a low-lightness matching text shade.



## 4. Style Guide Page Layout & Structure Standards

When generating or rendering a design system / style guide view in React (following professional design system presentations):

1. **Live App Context Preview:** Display a fully functional mock UI screen (such as a Kanban productivity board) in both **Light Mode** and **Dark Mode** first to demonstrate how tokens perform in a real context.


2. **Neutral Token Ramps:** Showcase the complete Neutral grayscale ramp, explicitly defining their assignments across backgrounds, borders, and text lines.


3. **Primary Brand Palette Breakdown:** Display the brand color scale alongside its intended psychological role and UI mappings (CTAs, active links, headers).


4. **Secondary & Tag Swatch Grids:** Present secondary color pairs (Background tint + Text contrast shade) in an organized grid to emphasize multi-tag classification.


5. **System Status & Priority Matrix:** Group functional colors by intent (Success, Error, Warning, Info) alongside real component UI snippets (alert banners, confirmation dialogs, and destructive buttons).


6. **Master Overview Grid:** Conclude with a complete palette overview organizing all swatches by category (Neutral, Primary, Tertiary, System) for developer and designer reference.