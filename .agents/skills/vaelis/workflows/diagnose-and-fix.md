# Vaelis Workflow: Diagnose and Fix

**Specification Version:** 0.2.0 (Aligned with Vaelis Core v0.3.0)  
**Purpose:** Concise runbook for isolating and repairing layout defects in Vaelis and hybrid native CSS compositions.

---

## 1. Diagnostic Sequence

`Observe -> Reproduce -> Inspect -> Identify -> Correct -> Verify`

1. **Observe & Reproduce:** Capture the exact symptom (overflow, broken offset, unexpected stretch, misaligned subgrid, missing collapse) and the viewport/container width where it reproduces.
2. **Static Pre-Check (Optional):** Run `vaelis-validate.mjs` (or `npm run validate:markup -- <path>`) to immediately flag unknown `vl-*` attributes, invalid ranges, Grid-in-Flexbox mismatches, or `grid-row: subgrid`.
3. **Inspect Computed Browser Geometry:** Check `getComputedStyle(el)` and browser DevTools Grid Inspector (`grid-template-columns`, `grid-column-start`, `grid-column-end`, `flex-basis`, `flex-grow`, `scrollWidth > clientWidth`).
   - **Note on `vl-debug`:** Pure-CSS `vl-debug` badges reflect *declared attributes* and *expected Vaelis collapse state*. Whenever unlayered native CSS overrides tracks, spans, or collapse rules, trust browser DevTools Grid Inspector for actual computed placement.

---

## 2. Common Defect Triage

| Symptom | Likely Root Cause | Minimal Fix |
| :--- | :--- | :--- |
| **Offset ignored or starts at track 1** | Unlayered CSS uses shorthand `grid-column: span N` (resets `grid-column-start`), or `--vl-offset` set without explicit `vl-offset="custom"`, or numeric `vl-offset` > `6`. | Use longhand `grid-column-end: span N`; for `0` or offsets `>= 7`, use `vl-offset="custom" style="--vl-offset: N;"` (nonnegative integer) or native `grid-column-start`. |
| **Flexbox item stretches 100% on partial row** | `vl-grow="1"` applied, or unspanned / invalid / `vl-col-span="custom"` item fell through to `flex-grow: 1` (Decision D-1). | Use numeric `vl-col-span="1..12"` without `vl-grow="1"`, or use native Flexbox for intrinsic pills/tags. |
| **Subgrid cards misalign or show unwanted mobile gap** | Missing explicit `vl-row-span="N"`, invalid `grid-row: subgrid`, or default `--vl-subgrid-gap: 0.75rem` on flush-bordered cards during mobile collapse. | Use `vl-subgrid="rows"` + `vl-row-span="N"` (`grid-template-rows: subgrid`); set `--vl-subgrid-gap: 0;` on flush-bordered cards. |
| **Grid does not collapse on narrow container** | Grid is not a **direct child** of `.vl-composition` (`.vl-composition > .vl-grid`), has `vl-collapse="none"`, or is `.vl-sidebar-grid` (which collapses via `@media (max-width: 40rem)`). | Make `.vl-grid` a direct child of `.vl-composition`, or add a targeted `@container` / `@media` rule for nested grids or intermediate tablet layouts. |
| **Horizontal overflow (`320px`–`480px`)** | Fixed inline pixel width (`width: 600px`), unbroken text outside `.vl-container`, browser default `margin-inline: 40px` on `<figure>`/`<blockquote>`, or `aspect-ratio` + rigid `min-height` transfer conflict. | Use `width: 100%; max-width: ...`, wrap in `.vl-container`, reset `margin: 0` on `<figure>`/`<blockquote>`, and omit or `@container`-gate `min-height` on `[vl-ratio]` items (see [Anti-Patterns](../principles/anti-patterns.md)). |
| **Full-bleed container leaves right gap** | Running an outdated pre-C1 copy of `vaelis.css` where `container-type="full-bleed"` lacked `width: 100%`. | Update to current `vaelis.css` / `vaelis.min.css` (or set `width: 100%` on the full-bleed container). |

---

## 3. Correct & Verify
- **Prefer the smallest justified fix:** Do not rewrite unrelated markup or styles when one property or wrapper resolves the root cause.
- **Verify in the rendered DOM** across target viewports (`320px`, `768px`, `1200px`+) and report the root cause, minimal fix, and actually executed checks.
