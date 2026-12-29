---
name: vaelis
description: >-
  Architectural CSS layout system for intentional web composition using native
  CSS Grid, Flexbox, Subgrid, and Container Queries. Use when designing,
  authoring, refining, or diagnosing responsive layouts, interfaces, or spatial
  scaffolds in projects using Vaelis.
---

# Vaelis — Intent-First Spatial Composition

Vaelis is a minimal, zero-runtime CSS layout system (`@layer vl-grid`) built on native CSS Grid (`.vl-grid`), Flexbox (`.vl-flex-grid`), Subgrid (`[vl-subgrid]`), and Container Queries (`.vl-composition`, `.vl-cq`).

- **Skill Version:** 0.2.0
- **Core Compatibility:** v0.3.0 (`vaelis.css` readable & `vaelis.min.css` minified)
- **Guiding Principle:** *Vaelis must serve the composition, rather than the composition serving Vaelis.*

---

## 1. Activation Boundaries

### Activate When:
- The project imports `vaelis.css` / `vaelis.min.css` or declares Vaelis markup (`.vl-grid`, `.vl-flex-grid`, `.vl-composition`, `.vl-container`).
- The user asks to build, refine, convert, or troubleshoot layouts with Vaelis.

### Do NOT Activate When:
- Working in projects that do not use or intend to adopt Vaelis.
- Styling typography, color palettes, motion, or micro-components with no layout relationship.
- Working inside an incompatible layout framework without an explicit migration request.

---

## 2. Intent-First Decision Model

Decide the spatial structure from the content, audience, and interaction goals **before** choosing implementation primitives:

1. **Composition before framework:** Determine hierarchy, reading/interaction priorities, pane relationships, and responsive behavior before fixing track counts. Treat Vaelis Core as a vocabulary for exploring original spatial arrangements, not merely translating a finished layout.
2. **Choose the right tool (Native CSS, Vaelis, or Hybrid):** Never maximize Vaelis primitive usage for its own sake. Because Vaelis lives in `@layer vl-grid`, unlayered native CSS composes cleanly alongside it. Use Vaelis where its containers, grids, subgrids, aspect ratios, or container collapse reduce boilerplate; use native CSS directly where mixed fixed/fluid tracks, intermediate tablet arrangements, intrinsic pill strips, or custom micro-layouts serve the design better—even if a region is implemented mostly or entirely in native CSS.
3. **Technical Authority vs. Creative Freedom:** [Architectural Laws](./references/architectural-laws.md) and [API Contracts](./references/api-contracts.md) are strict technical contracts—never invent `vl-*` attributes or guess ranges. Composition principles and specimens are contextual guidance, never mandatory templates or preferred ratios. Symmetry, dense grids, cards, and conventional layouts are completely valid whenever they serve the brief.

---

## 3. Context Routing Matrix (Progressive Disclosure)

Load **only** the references relevant to your current task—do not load the entire package. For open-ended composition, read Compose & Refine and the Composition Guide before selecting geometry; inspect user-supplied visual references directly when available, and route to the relevant domain context. Preserve the fast-path for specified layouts and local fixes.

| Task Intent | Primary Reference | Supporting Context (Load If Needed) |
| :--- | :--- | :--- |
| **API Syntax, Tokens & Ranges** | [API Contracts](./references/api-contracts.md) | [Architectural Laws](./references/architectural-laws.md) |
| **New Layout / Redesign** | [Compose & Refine](./workflows/compose-and-refine.md) | [API Contracts](./references/api-contracts.md); Composition Guide required for open-ended work (see above) |
| **Debugging / Layout Triage** | [Diagnose & Fix](./workflows/diagnose-and-fix.md) | [Anti-Patterns](./principles/anti-patterns.md), [API Contracts](./references/api-contracts.md) |
| **Editorial / Portfolio / Marketing** | [Editorial Reference Index](./editorial/index.md) | [Composition Critique](./editorial/critique.md) |
| **Game UI / Interactive Workspace** | [Game UI Index](./game-ui/index.md) | [Interaction & State](./game-ui/interaction.md) |
| **Illustrative Markup Examples** | [Curated Specimens](./examples/curated-specimens.md) | [API Contracts](./references/api-contracts.md) |
| **Failure Prevention & CSS Traps** | [Anti-Patterns](./principles/anti-patterns.md) | [Architectural Laws](./references/architectural-laws.md) |

---

## 4. Verification Responsibilities

- **Static Contract Check (Optional):** When Node.js is available, run the standalone zero-dependency validator (`vaelis-validate.mjs` or `npm run validate:markup -- <path>`) to catch unknown `vl-*` attributes, invalid ranges, and layout incompatibilities. Static analysis cannot resolve dynamic templates or external CSS cascade overrides—never treat passing static checks as proof of visual quality.
- **Browser Verification:** Verify actual rendered geometry, horizontal containment (`scrollWidth <= clientWidth` down to `320px`), responsive adaptation, focus order (WCAG 2.1 SC 1.3.2), and interactive states in a browser when tools permit. Before capturing full-page screenshots, wait for images to load and decode (`img.decode()`) and for `document.fonts.ready`.
- **Honest Reporting:** Distinguish executed browser checks from static-only review. Never claim tests or visual verification passed without running them.
