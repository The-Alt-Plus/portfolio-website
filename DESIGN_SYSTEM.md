# Visual Design System · Tomás Mena / THE ALT+

## 1. Core Identity & Polarity
One unified architectural-editorial system spanning two connected sites:

| Surface | Context | Ground | Surface / Panel | Primary Ink | Accent |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Technical Portfolio** (`index.html`, `about.html`, `projects.html`) | Swiss Technical Index (Default Light, `ON/OFF` dark invert) | `#FFFFFF` | `#FAFAFA` | `#111111` | `#E1251B` (subtle interactive/active indicator) |
| **THE ALT+** (`alt-plus.html`, `ring-visualizer.html`) | Industrial / Bauhaus Studio (Default Dark, `ON/OFF` warm paper invert) | `#141413` | `#1C1B19` | `#F4F1EA` | `#E1251B` (Signal Red) |

Both modes share exact structural geometry: `0px` border-radius, `1px` hairline rules, flat elevation (no drop shadows or blurred pill badges), and `180ms cubic-bezier(0.2, 0, 0.2, 1)` transitions.

---

## 2. Typography (Unified IBM Plex Superfamily)
All pages use **one single font superfamily** (`IBM Plex Sans` + `IBM Plex Mono`) so display titles, body text, and technical indices share identical x-height, cap height, and proportion:

- **Display & Body (`--sys-font-sans`)**: `IBM Plex Sans` (400, 500, 600, 700)
  - Hero / Page titles: `clamp(2rem, 4vw, 3.375rem)`, weight `600`, tracking `-0.025em`
  - Section headings: `clamp(1.5rem, 2.6vw, 2.25rem)`, weight `600`, tracking `-0.02em`
  - Card / Entry titles: `1.125rem–1.1875rem`, weight `600`, line-height `1.22`
  - Body prose: `1rem` (`16px`), weight `400`, line-height `1.6`
- **Hero Wordmark Exception (`THE ALT+` only)**: The animated hero wordmark (`.glitch-title` in `alt-plus.html` / `alt-plus.css`) retains `Syne` (800) so the Bauhaus logo-to-title glitch morph keeps its original width and display proportions.
- **Metadata & Navigation (`--sys-font-mono`)**: `IBM Plex Mono` (400, 500, 600)
  - Nav links, section numbers, eyebrows, buttons, timestamps: `11px` (`0.6875rem`), uppercase, tracking `0.07em`

---

## 3. Card & Component Anatomy (3-Element Rule)
Every project card and accordion entry is limited to **3 clean visual layers**:

1. **Media** — Unobstructed image, video, or clean monochrome hairline diagram (no floating overlay pills or text stamped over images).
2. **Index Meta** — One single `11px` mono line (`YEAR · CONTEXT` or `CATEGORY · YEAR`).
3. **Title + Summary / Action** — Concise title, one short statement (max 2 lines), and a single `INSPECT →` / `Open Project ↗` trigger. Detailed tech stacks, full process galleries, and multi-step specs live inside the project modal (`#specModal`).

---

## 4. Layout & Page Restraint
- **Header**: Brand mark + concise navigation + `ON / OFF` theme toggle + `CV / PDF` drawer trigger (on Technical Portfolio).
- **Content Sections**: Alternating `1px` hairline-divided bands (`index.html`, `about.html`, `projects.html`) or numbered collapsible index bands (`alt-plus.html`).
- **Sidebar / Metadata Panels**: Max 1–3 structured blocks per page (`about.html` consolidated from 7 boxes to 3; `index.html` consolidated to 1 concise profile/stack block).
- **Footer**: Single clean 3-column index + 1 bottom line (no synthetic colophons).

---

## 5. Implementation Files
- [`tokens.css`](tokens.css) — Shared font, scale, color, and geometry tokens
- [`style.css`](style.css) — Technical Portfolio (`index.html`, `about.html`, `projects.html`)
- [`alt-plus.css`](alt-plus.css) — THE ALT+ (`alt-plus.html`)
- [`ring-visualizer.html`](ring-visualizer.html) — Dual-viewport 3D acoustic & ring visualizer
