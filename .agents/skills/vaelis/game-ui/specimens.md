# Illustrative Game UI Structural Specimens

Concise structural excerpts from three original, browser-verified hybrid fixtures (tested across Chromium, Firefox, and WebKit at `1440px`, `1024px`, `768px`, `390px`, and `320px`). These are **abbreviated structural excerpts illustrating how Vaelis and native CSS divide responsibilities—not mandatory layouts, fixed ratios, or complete applications**. Wire data, filtering, stat math, and input routing in application code.

## 1. Equipment Management Cockpit (Mixed Tracks + Tablet Bridge + Mobile Persistence)

Uses `.vl-container[container-type="wide"]`, `.vl-grid[vl-cols="2"]`, intrinsic `.vl-grid`, and `[vl-ratio="1/1"]` for uniform slots and tiles, while unlayered native CSS Grid owns the asymmetric 3-track desktop shell, `768px` 2-row tablet bridge, sticky inspector, and persistent mobile bottom action bar:

```html
<div class="vl-container" container-type="wide">
  <main class="cockpit-shell" aria-label="Equipment and Inventory Management">
    <section class="pane pane--loadout vl-flow" aria-labelledby="loadout-heading">
      <h2 class="pane-title" id="loadout-heading">Equipped Loadout</h2>
      <div class="vl-grid vl-gap-2" vl-cols="2" id="slot-grid"></div>
      <table class="stat-table" aria-label="Character Attributes">...</table>
    </section>

    <section class="pane pane--vault vl-flow" aria-labelledby="vault-heading">
      <h2 class="pane-title" id="vault-heading">Reliquary Vault</h2>
      <div class="vault-scroll">
        <div class="vl-grid vl-gap-2 vault-grid" id="vault-grid"></div>
      </div>
    </section>

    <aside class="pane pane--inspector vl-flow" aria-labelledby="inspector-heading">
      <h2 class="pane-title" id="inspector-heading">Active Inspector</h2>
      <div id="inspector-body" class="vl-flow"></div>
    </aside>
  </main>
</div>
```

```css
.cockpit-shell {
  display: grid;
  grid-template-columns: minmax(15.5rem, 19rem) minmax(0, 1fr) minmax(16.5rem, 21rem);
  gap: 1rem;
  align-items: start;
}
.pane--inspector { position: sticky; top: 1rem; }

@media (max-width: 60rem) and (min-width: 34rem) {
  .cockpit-shell { grid-template-columns: minmax(0, 1.2fr) minmax(15rem, 1fr); }
  .pane--loadout { grid-column: 1 / -1; }
}
@media (max-width: 33.99rem) {
  .cockpit-shell { grid-template-columns: minmax(0, 1fr); }
  .pane--inspector { position: static; }
  .mobile-bar { display: flex; }
}
```

## 2. Expressive Choice Overlay (Breakout Framing + Aligned Comparison Stack)

Uses default `.vl-container` and `.vl-flow` for the 3-choice vertical comparison stack inside a native `<dialog>`, while native CSS Grid overlaps a chamfered breakout emblem cleanly beside (never over) the interactive rows and restores focus to the trigger on close:

```html
<dialog class="covenant-modal" id="covenant-dialog" aria-labelledby="covenant-title">
  <div class="modal-stage">
    <div class="breakout-emblem" aria-hidden="true">IV — Keeper of Embers</div>
    <div class="modal-body vl-flow">
      <h2 id="covenant-title">Choose One Blessing</h2>
      <div class="vl-flow" role="group" aria-label="Available blessings">
        <button type="button" class="choice-card">...</button>
      </div>
    </div>
  </div>
</dialog>
```

```css
.modal-stage { display: grid; grid-template-columns: 11rem minmax(0, 1fr); }
.breakout-emblem { grid-column: 1 / 2; grid-row: 1; z-index: 2; margin-inline-end: -1.5rem; }
.modal-body { grid-column: 2 / 3; grid-row: 1; padding-inline-start: 2.5rem; }
```

## 3. Adaptive Gameplay HUD (Native Safe-Area Anchoring + Scoped Vaelis Track)

Demonstrates intentional restraint: native CSS `position: fixed` and `env(safe-area-inset-*)` anchor corner HUD regions over a `pointer-events: none` layer with dark contrast scrims, while `.vl-grid[vl-cols="5"]` is used strictly for the 5-segment boss health meter:

```html
<div class="hud-layer" role="region" aria-label="Encounter HUD">
  <div class="hud-boss" role="progressbar" aria-valuemin="0" aria-valuemax="5" aria-valuenow="5">
    <div class="vl-grid vl-gap-2" vl-cols="5">
      <div class="boss-seg"><div class="boss-seg__fill"></div></div>
      <!-- 4 additional segments -->
    </div>
  </div>
</div>
```
