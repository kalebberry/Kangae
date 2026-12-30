# Vaelis Composition Guide: Contextual Spatial Reasoning

**Specification Version:** 0.2.0 (Aligned with Vaelis Core v0.3.0)  
**Scope:** Contextual spatial principles for choosing layout structure, proportions, density, and responsive adaptation across websites and interactive interfaces. For exact syntax and token defaults, see [API Contracts](../references/api-contracts.md).

> **Guidance Tier:** [Architectural Laws](../references/architectural-laws.md) are strict engineering invariants. The principles below are contextual design guidance—never mandatory formulas or preferred ratios.

---

## 1. Choosing Between Native CSS, Vaelis, and Hybrid Layouts

Choose geometry from the content and primary user activity first, then choose the simplest accurate implementation:

| Spatial Need | Suitable Implementation | Rationale |
| :--- | :--- | :--- |
| Multi-axis page regions, editorial spreads, or proportional grids | **Vaelis `.vl-grid`** (intrinsic `auto-fit`, `vl-cols="1..12"`, `"16"`, or `"custom"`) | Declarative track math and automatic container-query collapse when wrapped in `.vl-composition`. |
| Mixed fixed/fluid workspaces (e.g. bounded rails flanking a fluid list/canvas) | **Native CSS Grid** (e.g. `grid-template-columns: 21rem minmax(0, 1fr) 22rem`) | Keeps sidebars readable without squeezing the primary workspace into equal fractional columns. |
| One-dimensional proportional rows with deliberate negative space | **Vaelis `.vl-flex-grid`** (`vl-col-span="1..12"` or unspanned fluid items) | Gutter-aware proportional bases with non-growing defaults (Decision D-1). |
| Short intrinsic pill, tag, nav, or button strips | **Native CSS Flexbox** (`display: flex; flex-wrap: wrap; gap: 0.5rem`) | Avoids inheriting `.vl-flex-grid`'s `16rem` minimum item basis. |
| Cross-card row/column track alignment across siblings | **Vaelis `[vl-subgrid]`** (`vl-subgrid="rows"` + `vl-row-span`) | Synchronizes internal card tracks without fixed heights or JavaScript. |
| Single-element micro-placements, sticky bars, or custom alignment | **Native CSS** (`margin-inline: auto`, `align-self`, `position: sticky`) | Simpler and more direct than adding grid wrappers. |

---

## 2. Content-Driven Relationships, Density & Hierarchy

- **Content and Activity Lead Geometry:** Let reading measure (`45–75` characters for sustained prose), media aspect ratio, scannable data density, and interaction frequency determine region widths—not a fixed ratio menu. Twelve columns is one option, not a default requirement.
- **Hierarchy & Grouping:** Decide whether a passage has a single dominant focal anchor or equal peer items. Symmetry, cards, and repeated grids are completely appropriate when items are true peers (catalogs, comparison tables, inventory slots); unboxed typography, hairline-divided grids (`.vl-gap-0`), or contrasting scale work well when narrative flow or visual hierarchy leads.
- **Information Density & Contextual Disclosure:** Match density to user goals. Editorial essays and artist portfolios often benefit from generous intervals (`--vl-section-space`) and container-width contrast (`narrow` vs. `wide` vs. `full-bleed`). Interactive tools, dashboards, and dense workspaces often benefit from compact telemetry, scannable tables, and progressive disclosure (such as collapsible filter rails, docked drawers, or preset-first gateways) so primary controls stay visible above the fold.
- **Stable Landmarks & Expressive Framing:** Keep recurring navigation, status summaries, and primary actions in predictable locations across sibling views. Expressive framing (overlap, angled headers, breakout imagery) and functional clarity are not opposites—verify that contrast scrims, hit targets, and aligned data remain legible wherever visual expression meets interaction.
- **Negative Space Is an Option, Not Dogma:** Unoccupied tracks (`vl-offset`, partial rows, non-growing flex items) create calm emphasis when intentional, but dense edge-to-edge layouts are equally valid when the brief calls for them.

- **Intervals Express Relationships:** Distinguish spacing within a group (heading, prose, caption, action), between related groups within one composition, and between narrative sections. Give large headings a readable pause before prose or an action; preserve their association. Derive intervals from type scale, density and intent rather than prescribing fixed values or making every gap large. Use flow spacing, grid row/column gaps, section spacing and native logical margins as appropriate; avoid accidental overlap from negative margins.
- **Cross-Axis Alignment:** Choose a shared vertical anchor for horizontal peers. Navigation and control rows typically use `align-items: center` on the actual flex or grid parent, including nested groups; mixed text may benefit from baseline alignment, and editorial spreads may intentionally align to start or end. Inspect the rendered row rather than relying on default alignment.

---

## 3. Responsive Adaptation, Scrolling & Persistent Controls

- **Container Queries vs. Intermediate Tablet States:** `.vl-composition` collapses direct-child `.vl-grid` regions straight to a single column (`N -> 1`) at its threshold (`sm`, default `md`, `lg`). That binary collapse suits many editorial spreads, but multi-pane workspaces and dense interfaces often benefit from an intermediate tablet arrangement (e.g., `768px` 2-row or 2-column layout) before stacking on phones. Pair `vl-collapse="sm"` with an unlayered native `@media` or `@container` rule for intermediate tiers rather than accepting a prematurely tall single column.
- **Responsive Spatial Continuity:** When a row stacks, reassess the new vertical interval between content groups independently of horizontal gutters. Preserve heading-to-copy/action spacing and caption association; retain meaningful media clusters where legible. Adjust row gaps or logical margins using the relevant query, rather than globally increasing every gap. Compact functional interfaces may need tighter spacing.
- **Viewport Media Queries & Nested Grids:** Viewport `@media` queries remain legitimate and necessary for macro chrome (headers, navs, print, `prefers-reduced-motion`, tablet reorganizations). Independent nested grids are legitimate whenever a child region needs its own internal track system (subgrid is only needed when siblings must share tracks).
- **Scrolling & Persistent Controls:** In interactive interfaces, plan explicitly which regions scroll independently, which stay sticky (e.g., an inspector alongside a long list), and how primary actions remain reachable on narrow screens (e.g., a persistent mobile action bar, drawer, or drill-down path rather than burying actions below long lists).

---

## 4. Layering, Intentional Grid Breaking & Reading Order

- **Clean Layering (`@layer vl-grid`):** Unlayered native CSS can place elements on overlapping tracks (`grid-column` / `grid-row` + `z-index`), align supporting blocks vertically (`align-self: end`), or break container rhythm with `container-type="full-bleed"` (parent-relative `100%` width with internal gutters). Always verify contrast over imagery and clean single-column stacking at `320px`.
- **DOM Order Is Reading Order:** Screen readers and keyboard focus follow DOM source order, not visual CSS coordinates. Audit any visual reordering (`vl-order`, `vl-offset`, or native `order`/`grid-column`) against WCAG 2.1 SC 1.3.2 and keep semantic heading levels (`h1`–`h6`) intact.
