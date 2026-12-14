---
name: ux-copywriting
description: Product microcopy procedure for product UI microcopy. Covers plain-voice UI copy, three-part diagnostic error messages, actionable empty and loading states, anti-AI-slop prose filtering, and copy-deck delivery.
---

# UX Copywriting Procedure
Words are interface. Every string earns its place.

## 0. Context & Prerequisites
- Read the screen, component, and `DESIGN.md` context before drafting a single word. Copy without screen context is guesswork.

## 1. Voice, Craft Loop & Anti-Slop Filter
- Craft loop: Draft freely to find the real point, cut every unnecessary word, run the reader test ("Would I actually want to read this myself?"), and proofread punctuation and capitalization.
- Voice: Simple, light, direct, and human. Short sentences. Concrete verbs over abstract nouns. Write like a person talking, never like a company hard-selling.
- No emoji crutches: If a line needs an emoji or stacked exclamation marks to carry warmth or tone, rewrite the words. At most one exclamation mark per screen, reserved for genuine celebratory moments.
- Active voice: Name the real actor ("We saved your draft" or "The filter narrows results") instead of inanimate objects given human minds ("The dashboard understands you").
- Anti-slop pass: Run `antislop-copywriting` on every draft:
  - Zero em dashes or en dashes (R-02).
  - Reject inflated AI marketing filler, vague CTA templates ("Get Started", "Learn More"), passive blame ("Oops!", "Something went wrong"), and unverified claims (R-17, R-36, R-38).
  - Cut signposting ("Here is what you need to know", "In order to"), negative parallelism ("not just X, it is Y"), and aphorism formulas.

## 2. Before & After Reference Patterns
| UI Surface | Weak / Generic | Crafted Product Copy |
| :--- | :--- | :--- |
| Value prop | "Next-gen team collaboration platform." | "Review pull requests, track issues, and ship releases in one workspace." |
| Primary CTA | "Get Started" or "Explore Now" | "Create workspace" or "Import repository" |
| Empty state | "No data available." | "No deployments yet. Push a commit to `main` or run a manual deploy to see build logs here." |
| Loading state | "Loading..." | "Fetching invoice history..." |
| Error state | "Oops! Something went wrong." | "Payment failed: your card was declined (`card_declined`). Update your payment method or try another card." |
| Form hint | "John Doe" | Clear `<label>` ("Full name") plus format hint only when input rules need explaining |

## 3. Diagnostic Error Formula
Every error message (inline field, toast, banner, or CLI stderr) states three things in plain words:
1. What failed: Name the exact action that did not complete.
2. Why it failed: State the validation rule, connection issue, or constraint if known.
3. What to do next: Give one concrete recovery step the user can take now.

## 4. Empty States & Security Copy
- Empty states: Name what the space holds, why it is empty, and the single action that fills it. Never leave a lone "No items".
- Security and destructive copy (passwords, 2FA, permissions, billing, delete dialogs): literal, calm, unambiguous. No jokes and no softening real consequences.
- Legal and policy copy: Escalate to the user to the project lead; never invent terms.

## 5. Delivery Format (Structured Report)
- When copy lives in locale or copy files declared in scope: edit them directly and list changed keys with a one-line "why" each.
- When strings live inline inside UI components: deliver a Markdown copy deck for frontend implementation:

```markdown
## Copy deck: <workstream>
| Location | Current | Proposed | Why |
| :--- | :--- | :--- | :--- |
| `path/file.tsx:42` | `...` | `...` | <one-line reason> |

- **Container / UX flags:** <strings that may overflow or need layout tweaks, if any>
- **User message:** <1-2 crisp lines for the user>
```
