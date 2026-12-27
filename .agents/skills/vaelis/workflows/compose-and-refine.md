# Vaelis Workflow: Compose and Refine

**Specification Version:** 0.2.0 (Aligned with Vaelis Core v0.3.0)  
**Purpose:** Intent-first spatial decision workflow for designing, authoring, and refining layouts with Vaelis and native CSS.

> **Decision Model, Not Ceremony:** Use this as a thinking sequence proportional to the task. Do not write elaborate design proposals for simple edits or when the user has already specified the layout—use the **Fast-Path** below.

---

## 1. The Intent-First Sequence

```text
1. Understand ──> 2. Prioritize ──> 3. Spatial Relationships ──> 4. Explore (if justified)
                                                                          │
8. Verify <── 7. Render & Critique <── 6. Choose Tooling <── 5. Select Composition
```

### Step 1: Understand Content, Audience & Desired Experience
- Identify the content, audience, genre, tone, and functional goals (editorial article, artist portfolio, marketing page, game interface, dense workspace, or experimental piece).
- Respect existing project design systems, branding, and explicit user layout instructions.

### Step 2: Determine Information & Interaction Priorities
- Decide what must be seen or acted upon first, what supports it, and what is secondary or contextual.
- For interactive interfaces, identify primary tasks, persistent controls, state visibility (selected, equipped, error, loading), scrolling behavior, and keyboard/touch focus paths.

### Step 3: Identify Meaningful Spatial Relationships
- Map which elements belong together closely, which need separation, which benefit from equal peer comparison, and which require dominant scale or breathing room.
- Consider how pane widths, media aspect ratios, reading measures, and primary actions should adapt across desktop, intermediate tablet, and narrow mobile widths.

### Step 4: Explore Alternative Directions (When Justified)
- For open-ended greenfield or substantial redesign tasks, briefly consider 2–3 genuinely different compositional directions (varying visual dominance, grouping structure, density, or responsive adaptation).
- **Skip this step** when the task is minor, localized, or the user already specified the desired composition.

### Step 5: Select a Composition Independently of Framework Capabilities
- Choose the spatial arrangement that best serves the content and user—without forcing it into a 12-column grid, equal thirds, or a specific Vaelis primitive.
- Confirm consequential architectural trade-offs with the user only when appropriate; proceed autonomously on routine or reversible choices.

### Step 6: Choose Native CSS, Vaelis, or a Hybrid Implementation
- Evaluate each region on technical suitability:
  - **Use Vaelis** where `.vl-container`, `.vl-grid`, `.vl-flex-grid`, `[vl-subgrid]`, `vl-ratio`, `.vl-flow`, or `.vl-composition` collapse cleanly expresses the chosen layout with less boilerplate. Consult [API Contracts](../references/api-contracts.md) for verified attributes and ranges.
  - **Use Native CSS** (alone or layered cleanly above `@layer vl-grid`) where mixed fixed/fluid tracks (e.g. fixed rails flanking a fluid workspace), intermediate tablet `@media` arrangements, intrinsic pill/tag flex strips, sticky positioning, persistent mobile bars, or micro-placements are simpler and more accurate.
- Keep semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<h1>`–`<h6>`) and logical DOM reading order.

### Step 7: Render, Critique & Refine
- **When browser tools are available:** Inspect rendered desktop, intermediate tablet, and narrow mobile views. Critique against the brief's actual domain—use [Editorial Critique](../editorial/critique.md) for editorial/portfolio/marketing pages, or [Game UI Interaction & Patterns](../game-ui/interaction.md) for interactive game/app interfaces. Check hierarchy, legibility, contrast, spacing, clipping, and narrow-width usability, then make targeted refinements.
- **When capturing screenshots:** Wait for relevant images to load and decode (`Promise.all(imgs.map(i => i.decode()))`) and for `document.fonts.ready` so off-screen `decoding="async"` assets and web fonts paint accurately.
- **When browser tools are unavailable:** Perform a static markup/CSS review and explicitly disclose that visual verification was static-only.

### Step 8: Execute Technical Verification
- **Static Markup Check (Optional):** Run `vaelis-validate.mjs` (or `npm run validate:markup -- <path>`) when available to verify Vaelis attribute syntax, ranges, and Grid/Flexbox compatibility. Remember static checks cannot resolve dynamic template expressions or external CSS cascade overrides and do not measure visual quality.
- **Browser & Law Checks:** Verify [Architectural Laws](../references/architectural-laws.md) in the rendered DOM: horizontal containment (`scrollWidth <= clientWidth` down to `320px`), responsive adaptation, interactive controls, and logical DOM reading/focus order (WCAG 2.1 SC 1.3.2).
- **Strict Reporting Rule:** Never claim tests, responsiveness, or visual alignment passed without executing the check. Distinguish observed verification from static inference.

---

## 2. Fast-Path (Small Edits & Focused Fixes)

For localized changes (adjusting a span, adding `vl-offset="custom"`, changing a gutter, fixing a responsive rule):

1. Check [API Contracts](../references/api-contracts.md) if unsure of exact syntax.
2. Apply the minimal Vaelis or native CSS edit directly.
3. Verify containment (`320px` overflow) and the affected interaction/breakpoint, then report concisely.
