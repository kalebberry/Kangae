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
- For open-ended composition, read the [Composition Guide](../principles/composition-guide.md). Inspect supplied visual references before choosing geometry when accessible. Distinguish observed spatial relationships from inferred intent: note visual entry points, relative scale, grouping, alignment, intervals, density, and transitions. Translate those relationships to the new content, not the reference's exact layout, styling, or track counts. If images cannot be inspected, disclose that limitation and use available descriptions; do not claim visual inspection.

### Step 2: Determine Information & Interaction Priorities
- Decide what must be seen or acted upon first, what supports it, and what is secondary or contextual.
- For interactive interfaces, identify primary tasks, persistent controls, state visibility (selected, equipped, error, loading), scrolling behavior, and keyboard/touch focus paths.

### Step 3: Identify Meaningful Spatial Relationships
- Map which elements belong together closely, which need separation, which benefit from equal peer comparison, and which require dominant scale or breathing room.
- Consider how pane widths, media aspect ratios, reading measures, and primary actions should adapt across desktop, intermediate tablet, and narrow mobile widths.
- For a multi-section page, map the reading sequence across section boundaries before settling individual layouts. Identify recurring alignment anchors, changing visual weight, meaningful intervals, and where a passage introduces, continues, or resolves a relationship. For persistent interfaces, prioritize stable task landmarks and interaction continuity instead of imposing editorial pacing.

### Step 4: Explore Alternative Directions (When Justified)
- For open-ended greenfield or substantial redesign tasks, briefly consider 2–3 genuinely different arrangements of the actual content using Vaelis Core's spatial vocabulary (containers, tracks, spans, offsets, row spans, subgrid and flow). Vary relationships, not merely ratios: a change in reading sequence, grouping, dominant element, or density should have a reason. Compare against the brief and references, including whether a simpler arrangement is better. Do not require user approval or a separate mockup unless requested.
- **Skip this step** when the task is minor, localized, or the user already specified the desired composition.

### Step 5: Select a Composition Independently of Framework Capabilities
- Choose the spatial arrangement that best serves the content and user. Derive track counts and placement from the selected relationships rather than starting from a ratio menu. Use Vaelis primitives to invent and refine the composition directly; do not force them where native CSS is more accurate.
- Confirm consequential architectural trade-offs with the user only when appropriate; proceed autonomously on routine or reversible choices.

### Step 6: Choose Native CSS, Vaelis, or a Hybrid Implementation
- Evaluate each region on technical suitability:
  - **Use Vaelis** where `.vl-container`, `.vl-grid`, `.vl-flex-grid`, `[vl-subgrid]`, `vl-ratio`, `.vl-flow`, or `.vl-composition` collapse cleanly expresses the chosen layout with less boilerplate. Consult [API Contracts](../references/api-contracts.md) for verified attributes and ranges.
  - **Use Native CSS** (alone or layered cleanly above `@layer vl-grid`) where mixed fixed/fluid tracks (e.g. fixed rails flanking a fluid workspace), intermediate tablet `@media` arrangements, intrinsic pill/tag flex strips, sticky positioning, persistent mobile bars, or micro-placements are simpler and more accurate.
- Keep semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<figure>`, `<h1>`–`<h6>`) and logical DOM reading order.

### Step 6a: Composition rehearsal and expressive passes (when justified)

For substantial open-ended visual work, author a low-fidelity but real Vaelis composition with representative content and media proportions. Inspect the whole-page render and local relationships at wide and narrow sizes; make a targeted revision if needed before investing in polish. Reuse the working markup rather than translating an unrelated mockup. A rehearsal can be the first implementation pass; do not require a separate artifact, user approval, or a fixed number of iterations. Skip for the Fast-Path.

- **Surface pass:** Once the spatial relationships work, select real, suitable imagery when available and permitted. Choose focal crops, masks, clipping, layering, material or contrast treatments only when they reinforce content, tone or hierarchy. Prefer actual raster artwork/photography over synthetic decorative SVG stand-ins for artwork-led briefs; placeholders are valid for geometry rehearsal. Verify subject visibility, captions, contrast, stacking, and narrow layouts. Keep source attribution and rights records; never imply fictional authorship of real artwork. Use ordinary CSS for surface effects rather than new Core APIs.
- **Motion pass:** Where the brief benefits from movement, add purposeful hover/focus/press feedback, restrained reveals or transitions. Keep the static composition complete and legible, preserve keyboard/touch access and reduced-motion preferences, avoid layout shifts, and do not hide essential content behind JavaScript or hover. Test actual interactions and motion-disabled states. No animation is a valid choice; do not impose an aesthetic or effect quota.
- **Review between passes:** Distinguish spatial, surface and motion problems and revise the responsible layer. Record meaningful changes and unresolved issues when evaluating the workflow; do not claim a visual or motion check without evidence.

### Step 7: Render, Critique & Refine
- **When browser tools are available:** Inspect rendered desktop, intermediate tablet, and narrow mobile views. Critique against the brief's actual domain—use [Editorial Critique](../editorial/critique.md) for editorial/portfolio/marketing pages, or [Game UI Interaction & Patterns](../game-ui/interaction.md) for interactive game/app interfaces. Check hierarchy, legibility, contrast, spacing, clipping, and narrow-width usability. For multi-section pages inspect the full-page silhouette and neighboring transitions as well as individual sections; compare the intended relationships against the actual render, including cross-axis alignment, heading-to-content/action intervals, spacing between groups, redundant boundaries and spacing after responsive stacking. Refine the specific relationship instead of globally changing gutters or adding arbitrary offsets. A valid grid is not evidence of an effective composition.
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
