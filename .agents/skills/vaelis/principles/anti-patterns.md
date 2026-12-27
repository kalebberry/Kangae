# Vaelis Anti-Patterns & Common Failure Modes

**Specification Version:** 0.2.0 (Aligned with Vaelis Core v0.3.0)  
**Purpose:** High-value CSS failure modes, containment traps, and judgment errors with remedies. For full attribute syntax and ranges, see [API Contracts](../references/api-contracts.md).

---

## 1. Static Syntax Traps (Also Caught by `vaelis-validate.mjs`)

Run the optional standalone validator (`vaelis-validate.mjs` or `npm run validate:markup -- <path>`) to catch these deterministically:

1. **Hallucinated Attributes:** Using non-existent attributes like `vl-span`, `vl-width`, `vl-columns`, `vl-flex-col`, or `vl-container="inline-size"`. Use only verified attributes in [API Contracts](../references/api-contracts.md).
2. **Confusing `.vl-flow` with `.vl-flex-grid`:** `.vl-flow` is strictly a vertical margin utility (`.vl-flow > * + *`); horizontal wrapping flexbox uses `.vl-flex-grid` (or plain native Flexbox for short pill/tag strips).
3. **Shorthand `grid-column` Colliding with `vl-offset` (F-05):** Author CSS writing `grid-column: span 4` resets `grid-column-start: auto`, erasing `vl-offset`. Use longhand `grid-column-end: span 4` alongside `vl-offset` (shorthand `grid-column: 1 / -1` is valid when full track reset is intended).
4. **Grid-Only Attributes in `.vl-flex-grid`:** `vl-offset`, `vl-row-span`, and `vl-subgrid` have no effect on flex children, and `vl-col-span="custom"` falls through to `flex-grow: 1` (Decision D-1). Use numeric `vl-col-span="1..12"` or native `flex-basis` in Flexbox, or switch to `.vl-grid`.
5. **Out-of-Bounds Numeric Offsets:** Numeric `vl-offset` supports `"1"` through `"6"`. For `0` or positions beyond track 7 (e.g. columns 9–12), use explicit `vl-offset="custom" style="--vl-offset: 8;"` (nonnegative integer) or native `grid-column-start`.
6. **Invalid Subgrid CSS (`grid-row: subgrid`):** `grid-row` is a placement shorthand; always use `grid-template-rows: subgrid` (via `vl-subgrid="rows"`) paired with an explicit `vl-row-span`.

---

## 2. Contextual & Compositional Traps

### 7. The "Greedy Fill" vs. "Dogmatic Negative Space" Extremes
- **Greedy Fill:** Adding `vl-grow="1"` blindly to every spanned `.vl-flex-grid` item destroys deliberate proportional widths on partial rows.
- **Dogmatic Negative Space:** Refusing to fill a row or expand density when the brief calls for edge-to-edge distribution or high-density utility. Negative space is an option, not a rule—use `vl-grow="1"` or dense grids willingly when content justifies it.

### 8. Rejecting Legitimate `@media` Queries or Nested Grids
- Viewport `@media` queries are valid and often necessary for macro chrome, headers, print styles, `prefers-reduced-motion`, and intermediate tablet arrangements (`768px`).
- Independent nested grids are valid whenever a child component needs its own internal track system; `vl-subgrid` is only required when sibling cards must synchronize tracks.

### 9. Forcing Vaelis Where Native CSS Is Simpler
- Do not wrap a centered button, short pill/tag list, or mixed fixed/fluid cockpit (`grid-template-columns: 21rem minmax(0, 1fr) 22rem`) in Vaelis grid abstractions when native CSS expresses the intent more cleanly. `@layer vl-grid` is designed for seamless hybrid authoring.

### 10. Visual Reordering Breaking Reading Sequence (Law V)
- Using `vl-order`, `vl-offset`, or native `order` to move primary content visually without matching DOM source order breaks keyboard and screen-reader reading sequence (WCAG 2.1 SC 1.3.2). Structure semantic DOM order first.

---

## 3. High-Impact Browser Containment Traps

### 11. Unintentional Horizontal Overflow & User-Agent Margins (Law I)
- **Fixed Pixel Widths & Unbroken Strings:** Inline fixed widths (`style="width: 600px"`) override `min-width: 0`. Use `width: 100%; max-width: 600px;` and keep long text inside `.vl-container` (`overflow-wrap: break-word`).
- **User-Agent Margins on `<figure>` and `<blockquote>`:** Browsers apply default `margin-inline: 40px` to `<figure>` and `<blockquote>`. Because Vaelis Core intentionally avoids global element resets, declare `margin: 0;` on `<figure>` and `<blockquote>` inside grid tracks to prevent mobile gutter blowout.

### 12. Conflicting Multi-Axis Sizing (`aspect-ratio` + Block-Axis Minimums)
- **Symptom:** An element with `aspect-ratio` (e.g. `16 / 9` or `vl-ratio="16/9"`) AND a rigid block minimum (e.g. `min-height: 220px`) overflows narrow viewports (`320px`–`360px`) even when `min-width: 0` is set.
- **Why It Occurs (CSS Box Sizing Level 4):** `min-height` transfers across `aspect-ratio` into an automatic minimum inline size:
  `transferred min-inline-size = (min-height - block-padding/border) * ratio + inline-padding/border`.
  For `min-height: 220px`, `aspect-ratio: 16/9`, and `24px` padding (`box-sizing: border-box`), the transferred minimum width is `~354px`, overflowing a `326px` mobile track in Chromium (or distorting the aspect ratio in WebKit).
- **Remedies:**
  1. **Omit rigid `min-height`** on aspect-ratio media frames so they scale proportionally from `1440px` down to `320px`.
  2. **Gate `min-height` inside `@container (min-width: 480px)`** so it applies only when inline width can accommodate the transferred size.
  3. **Clamp with `max-width: 100%`** if slight aspect-ratio distortion on very narrow screens is acceptable.
- **Legitimate Exception:** Combining `aspect-ratio` and `min-height` is safe when the container is guaranteed wider than the transferred inline size.
