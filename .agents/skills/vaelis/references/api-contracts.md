# Vaelis API Contracts & Syntax Specification

**Specification Version:** 0.2.0 (Aligned with Vaelis Core v0.3.0)  
**Cascade Layer:** `@layer vl-grid`  
**Runtime Requirements:** 0 KB JavaScript, 100% native CSS.  
**Distributions:** Readable `vaelis.css` and deterministic minified `vaelis.min.css` (both carrying the full MIT copyright and permission notice). Both distributions are verified behaviorally equivalent across Chromium, Firefox, and WebKit.

> **Authoritative Reference:** This document is the single source of truth for Vaelis Core syntax, attribute ranges, and CSS contracts. Other Skill files reference these rules rather than duplicating them.

---

## 1. Design Tokens & Configurable Custom Properties

Defined on `:root` inside `@layer vl-grid`. Unlayered author CSS overrides any token cleanly without `!important`:

| Custom Property | Default Value | Purpose |
| :--- | :--- | :--- |
| `--vl-gutter` | `1.5rem` (`24px`) | Gap between `.vl-grid` and `.vl-flex-grid` tracks. |
| `--vl-grid-min-item-size` | `16rem` (`256px`) | Intrinsic track basis for unadorned `.vl-grid` and unspanned `.vl-flex-grid` items. |
| `--grid-container-offset` | `clamp(1rem, 3.5vw, 3.5rem)` | Fluid inline offset for `.vl-container` (`narrow`, default, `wide`) and `padding-inline` (`offset / 2`) for `full-bleed`. |
| `--container-max-width-narrow` | `48rem` (`768px`) | Max width for `container-type="narrow"`. |
| `--container-max-width-default` | `75rem` (`1200px`) | Max width for default `.vl-container` and `.vl-container__inner`. |
| `--container-max-width-wide` | `90rem` (`1440px`) | Max width for `container-type="wide"`. |
| `--vl-sidebar-width` | `16rem` (`256px`) | Sidebar track width in `.vl-sidebar-grid`. |
| `--vl-masonry-columns` | `3` | Column count in `.vl-masonry-grid`. |
| `--vl-flow-space` | `1rem` (`16px`) | Vertical spacing in `.vl-flow > * + *` (axial flow utility, distinct from `.vl-flex-grid`). |
| `--vl-section-space` | `clamp(2.5rem, 6vw, 6rem)` | Vertical interval between consecutive `.vl-composition` elements. |
| `--vl-subgrid-gap` | `0.75rem` (`12px`) | Vertical flex gap when `[vl-subgrid]` collapses on narrow containers. |

**Gutter utilities:** `.vl-gap-0` (`0`), `.vl-gap-2` (`0.5rem`), `.vl-gap-4` (`1rem`), `.vl-gap-6` (`1.5rem`), `.vl-gap-8` (`2rem`).

---

## 2. Containers (`.vl-container`)

```html
<div class="vl-container">Default (max 75rem)</div>
<div class="vl-container" container-type="narrow">Narrow (max 48rem)</div>
<div class="vl-container" container-type="wide">Wide (max 90rem)</div>
<div class="vl-container" container-type="full-bleed">
  <div class="vl-container__inner">Parent-relative full width with padded inner content</div>
</div>
```

- **Default / `narrow` / `wide`:** `width: min(var(--max-width), calc(100% - var(--grid-container-offset))); margin-inline: auto; min-width: 0; overflow-wrap: break-word;`.
- **`container-type="full-bleed"`:** Explicitly sets `width: 100%; margin-inline: 0; padding-inline: calc(var(--grid-container-offset) / 2);`. It fills **100% of its parent's available width** with internal inline gutters—it does **not** perform viewport (`100vw`) breakout and stays safely contained inside constrained parents.
- **Query Context Boundary:** `.vl-container` does **not** establish a CSS Container Query context (`vl-container="inline-size"` does not exist). Use `.vl-composition` or `.vl-cq` for container queries.

---

## 3. CSS Grid System (`.vl-grid`)

### Track Modes
- **Intrinsic (default):** `.vl-grid` without `vl-cols` or child `[vl-col-span]` uses `repeat(var(--vl-grid-placement, auto-fit), minmax(min(100%, var(--vl-grid-min-item-size)), 1fr))`. Switch placement with `.vl-grid--fill` (`auto-fill`) or `.vl-grid--fit` (`auto-fit`).
- **Implicit 12-Track Transition:** `.vl-grid:not([vl-cols]):has(> [vl-col-span])` automatically transitions to `repeat(12, minmax(0, 1fr))`.
- **Explicit Tracks:** `vl-cols="1"` through `"12"`, `vl-cols="16"`, or `vl-cols="custom"` with `style="--vl-cols: N;"` (integer `>= 1`).

### Grid Child Attributes

| Attribute | Supported Values | CSS Implementation | Notes |
| :--- | :--- | :--- | :--- |
| `vl-col-span` | `"1"`–`"12"`, `"custom"` (`--vl-col-span`) | `grid-column-end: span N;` | Longhand preserves `vl-offset` (F-05). Spans do not need to sum to 12. |
| `vl-row-span` | `"1"`–`"6"`, `"custom"` (`--vl-row-span`) | `grid-row: span N;` | Spans explicit row tracks. |
| `vl-offset` | `"1"`–`"6"`, `"custom"` (`--vl-offset`) | `grid-column-start: N + 1;` / `calc(max(0, var(--vl-offset, 0)) + 1);` | **Absolute** skip from column line 1 (e.g. `vl-offset="2"` starts at line 3; `vl-offset="custom" style="--vl-offset: 8;"` starts at line 9). |
| `vl-order` | `"-4"`–`"4"` | `order: N;` | Unconditional visual order (preserves DOM sequence; audit reading order). |

### Offset Contracts & Edge-Value Behavior
- **Explicit Activation Required:** Custom offsets require explicit `vl-offset="custom"` paired with `--vl-offset`. Setting `--vl-offset` alone does **not** activate grid placement (preventing substring/reference collisions and preserving numeric `vl-offset="1..6"`).
- **Nested-Grid Isolation:** `.vl-grid > *` resets `--vl-offset: initial;` inside `@layer vl-grid` so outer `--vl-offset` values do not leak via CSS inheritance into nested grids.
- **Recommended Valid Inputs vs. Observed Browser Degradation:** Always supply a nonnegative integer for `--vl-offset` (`0, 1, 2, ...`). For two non-overlapping explicit siblings sharing a row (`B` after `A`), maintain `offset_B >= offset_A + span_A` and `offset + span <= N` inside an `N`-track grid. If invalid inputs occur, observed cross-engine behavior (Chromium, Firefox, WebKit) is: missing or negative `--vl-offset` clamps to line `1`; fractional values (e.g. `2.5`) round per CSS Values 4 (`calc(2.5 + 1) = 3.5 -> 4`); non-numeric tokens fall back to `auto`; `offset + span > N` creates implicit CSS Grid tracks. Do **not** rely on negative or fractional values as intended inputs.
- **Never Invent Attributes:** Only `vl-cols`, `vl-col-span`, `vl-row-span`, `vl-offset`, `vl-order`, `vl-grow`, `vl-subgrid`, `vl-collapse`, `vl-ratio`, and `vl-debug` exist (never `vl-span`, `vl-width`, `vl-columns`, or `vl-flex-col`).

---

## 4. Flexbox Grid System (`.vl-flex-grid`)

Used for one-dimensional proportional rows and natural wrapping.

### Growth Contract (Decision D-1)
- Direct children inherit `flex: 1 1 var(--vl-grid-min-item-size)` (`16rem`), so unspanned items grow fluidly.
- Supported numeric spans (`vl-col-span="1..12"`) set gutter-aware `flex-basis` and `flex-grow: 0` (preserving unoccupied row space).
- Out-of-range (`"13"`), empty (`""`), or Grid custom spans (`"custom"`) fall through to `flex-grow: 1` at `16rem` basis.
- Opt-in growth modifiers: `vl-grow="0"` | `"1"` | `"2"` | `"3"` (declared after span rules at equal specificity `(0, 2, 0)`).
- **Shrink Disclaimer:** `flex-shrink: 1` remains active on all items, but active shrinking does not prevent overflow if `min-content` exceeds container width.
- **Native CSS Note:** For short intrinsic pill, tag, or button strips, use plain native CSS `display: flex; flex-wrap: wrap; gap: 0.5rem;` rather than `.vl-flex-grid` (which applies a `16rem` minimum item basis to unspanned children).

---

## 5. CSS Subgrid (`[vl-subgrid]`)

- `vl-subgrid` or `vl-subgrid="rows"` -> `display: grid; grid-template-rows: subgrid;`
- `vl-subgrid="cols"` -> `display: grid; grid-template-columns: subgrid;`
- `vl-subgrid="both"` -> both axes set to `subgrid`.
- **Syntax Invariant:** Always declare explicit parent track span via `vl-row-span="N"` (or `grid-row: span N`). Never write invalid `grid-row: subgrid`.
- **Mobile Collapse Gap:** When `.vl-composition` collapses a `[vl-subgrid]` item, it switches to `display: flex; flex-direction: column; gap: var(--vl-subgrid-gap, 0.75rem);`. For flush-bordered cards where no gap is wanted between stacked internal regions, set `--vl-subgrid-gap: 0;` on the card.

---

## 6. Responsive Compositions (`.vl-composition` & `.vl-cq`)

`.vl-composition` establishes `container-type: inline-size` and collapses **direct-child** `.vl-grid` elements (`.vl-composition > .vl-grid`) to a single column (`minmax(0, 1fr)`), resetting `[vl-col-span]` to `1 / -1` and `[vl-offset]` to `auto`:

- `vl-collapse="sm"`: collapses at container width `<= 32rem` (`512px`).
- Default (no attribute or `"md"`): collapses at `<= 48rem` (`768px`).
- `vl-collapse="lg"`: collapses at `<= 64rem` (`1024px`).
- `vl-collapse="none"`: disables container collapse.

> **Direct-Child Scope:** Container collapse intentionally targets `.vl-composition > .vl-grid` only, preventing outer compositions from accidentally collapsing nested micro-grids (such as a 2-column slot grid inside a sidebar). Wrap an inner grid in its own `.vl-composition` only if independent container collapse is desired. For intermediate tablet arrangements (e.g. `768px` multi-pane workspaces), pair `vl-collapse="sm"` with an unlayered native `@media` or `@container` rule.

---

## 7. Aspect Ratio Framing (`vl-ratio`) & Specialized Utilities

- **Aspect Ratios (`vl-ratio`):** `16/9`, `4/3`, `1/1` (`square`), `3/4`, `golden` (`1.618/1`), `silver` (`1/1.414`). Child `img`, `video`, `iframe`, `picture` receive `width: 100%; height: 100%; object-fit: cover; display: block;`.
- **Sidebar Grid (`.vl-sidebar-grid`):** `minmax(0, var(--vl-sidebar-width, 16rem)) minmax(0, 1fr)`; collapses via `@media (max-width: 40rem)`.
- **Masonry Grid (`.vl-masonry-grid`):** CSS multi-column (`--vl-masonry-columns: 3`) progressively enhanced with `grid-template-rows: masonry`; collapses via `@media (max-width: 40rem)`.
- **Vertical Flow (`.vl-flow`):** `.vl-flow > * + * { margin-block-start: var(--vl-flow-space, 1rem); }`.
- **Lattice Visualizer (`vl-debug`):** Pure-CSS guides and badges (`N / 12` on 12-track numeric grids, `span N` on non-12-track grids, `span custom` on custom spans, `subgrid` on unspanned subgrids, `1 / 1 (declared N)` and `offset N (collapsed)` during `.vl-composition` collapse). **Pure-CSS Limitation:** Badges reflect *declared HTML attributes* and *expected Vaelis collapse state*, not actual computed browser placement when unlayered native CSS overrides grid tracks, spans, or collapse behavior; use browser DevTools Grid Inspector when inspecting native CSS overrides.

---

## 8. Native CSS Integration & Executable Validation

- **Cascade Layer Escape Hatch:** All Vaelis rules live inside `@layer vl-grid`. Unlayered project CSS (mixed fixed/fluid tracks like `grid-template-columns: 21rem minmax(0, 1fr) 22.5rem`, intermediate tablet `@media` overrides, `align-self`, `align-items: stretch`, or intentional track overlap) overrides Vaelis cleanly without `!important`.
- **Optional Consumer Markup Validator (`vaelis-validate.mjs`):** Standalone zero-dependency CLI (`node vaelis-validate.mjs <path>` or `npm run validate:markup -- <path>`, with `--json` and `--strict`). Deterministically checks unknown `vl-*` attributes, invalid ranges, missing/invalid custom properties, incompatible Grid/Flexbox attributes, invalid `grid-row: subgrid`, and potential unintended implicit tracks (`data-vl-allow-implicit` opts out). **Static-Analysis Limitations:** Dynamic template expressions (Astro, JSX/TSX, Vue, Svelte, Mustache/ERB/Liquid), CSS math expressions (`calc()`, `var()`), and custom properties or overrides in external stylesheets cannot be resolved statically and are reported as non-fatal `info`. Always verify actual rendered geometry, overflow, and interactions in a browser.
