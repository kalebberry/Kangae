# Vaelis Architectural Laws & Physical Bounds

**Specification Version:** 0.2.0 (Derived from Normative Architectural Laws Spec v2.0)  
**Purpose:** Establish immutable engineering invariants, behavioral guarantees, and explicit physical limitations. For exact attribute syntax and token tables, see [API Contracts](./api-contracts.md).

---

## Law I — Containment
> *Vaelis compositions must respect their available layout space under explicitly defined and supported content and sizing conditions.*

- **Guarantee:** Compositions do not cause unintended horizontal overflow (`scrollWidth <= clientWidth`) on viewports down to `320px`.
- **Mechanisms:** `.vl-container` (`min(var(--max-width), calc(100% - var(--grid-container-offset)))` and `overflow-wrap: break-word`; `width: 100%` with internal `padding-inline` for `full-bleed`), `min-width: 0` on `.vl-grid > *` and `.vl-flex-grid > *`, and `max-width: 100%; display: block;` on replaced media (`img`, `video`).
- **Explicit Bounds:**
  - `min-width: 0` does **not** override explicit inline pixel widths (e.g. `style="width: 800px"`).
  - Active shrinking (`flex-shrink: 1`) does **not** prevent overflow when `min-content` exceeds container width or unbroken strings sit outside `.vl-container`.
  - Simultaneous `aspect-ratio` + rigid `min-height` can transfer a minimum inline size wider than narrow mobile viewports (see [Anti-Patterns](../principles/anti-patterns.md)).

---

## Law II — Flow
> *Vaelis provides predictable automatic sizing, proportional sizing, growth, distribution, and wrapping.*

- **Guarantee:** `.vl-flex-grid` distributes children along one axis with gutter-aware math; unspanned children grow fluidly (`16rem` basis), numeric spans `1..12` default to `flex-grow: 0` (Decision D-1), and `vl-grow="0..3"` explicitly controls expansion. Spans do not need to sum to 12.
- **Explicit Bounds:** Flex items wrap as atomic boxes, and `flex-shrink: 1` remains active under narrow containers.

---

## Law III — Alignment
> *Vaelis establishes shared spatial track relationships across independent DOM subtrees using native CSS Subgrid.*

- **Guarantee:** `[vl-subgrid]` inherits parent `.vl-grid` row and/or column tracks (`grid-template-rows: subgrid`, never invalid `grid-row: subgrid`).
- **Explicit Bounds:** Subgrid enforces **track-level spatial alignment**, not typographic baseline alignment (which requires explicit typography rules or `align-items: baseline`).

---

## Law IV — Nesting
> *Vaelis compositions compose recursively without geometric interference or style leakage between nesting tiers.*

- **Guarantee:** Grid-in-Grid, Grid-in-Flexbox, and Flexbox-in-Grid establish discrete local formatting contexts. `--vl-offset` and debug tokens reset on `.vl-grid > *` so outer placement values do not inherit into nested grids.
- **Explicit Bounds:** `.vl-composition` container-query collapse targets direct-child `.vl-grid` elements only, protecting nested micro-grids and nested `.vl-flex-grid` regions. Independent nested grids (without subgrid) are completely valid when a component needs its own local coordinate system.

---

## Law V — Accessibility
> *Vaelis layouts must maintain a legible, logical relationship between DOM reading order and visual flow.*

- **Guarantee:** Default compositions follow DOM source order.
- **Explicit Bounds:** Visual reordering (`vl-order`, `vl-offset`, or native CSS `order`/`grid-column`) alters visual coordinates without changing DOM focus/reading order. Authors and agents must verify logical reading sequence (WCAG 2.1 SC 1.3.2). Auditing DOM sequence is necessary but does not by itself constitute full WCAG compliance.

---

## Law VI — Portability
> *Vaelis Core functions identically across standards-compliant modern web environments without runtime JavaScript or framework ties.*

- **Guarantee:** 100% native CSS inside `@layer vl-grid`, 0 KB runtime JS, distributed as both readable `vaelis.css` and minified `vaelis.min.css`. Unlayered project CSS composes cleanly above `@layer vl-grid`.

---

## Law VII — Determinism
> *Given identical container constraints and markup inputs, Vaelis compositions evaluate to mathematically deterministic track geometry across supported browser engines.*

- **Guarantee:** Verified across Chromium (Blink), Firefox (Gecko), and WebKit (Safari equivalent) for both readable and minified Core distributions.
- **Explicit Bounds:** Browser zoom and display scaling may introduce subpixel rounding (`±0.5px`), absorbed by native CSS track math.
