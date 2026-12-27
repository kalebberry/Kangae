# Original visual studies and implementation

These diagrams are original abstractions, not screenshots or reproductions. The text descriptions are the offline fallback. Neither diagram nor markup has been browser-tested in this revision.

## Hierarchy
![Equal peers compared with a dominant item and two supporting items](./studies/hierarchy.svg)

Choose equal weight for peers; choose an anchor when one story leads. An 8:4 split is one option, not a requirement.

```html
<section class="vl-composition">
  <div class="vl-grid">
    <article vl-col-span="8"><h2>Lead story</h2><p>Primary narrative.</p></article>
    <aside vl-col-span="4"><h3>Related stories</h3><p>Supporting context.</p></aside>
  </div>
</section>
```

## Rhythm
![Repeated equal sections compared with varied section weights](./studies/rhythm.svg)

Retain shared alignment while varying section density. Use a centered reading passage between wider features if appropriate.

```html
<section class="vl-composition">
  <div class="vl-grid">
    <article vl-col-span="8" vl-offset="2"><h2>Reading passage</h2><p>Supporting narrative.</p></article>
  </div>
</section>
```

## Intervals
![Uniform gaps compared with grouped elements separated by larger intervals](./studies/interval.svg)

Use close spacing within related groups and larger spacing between narrative units. Use native CSS for section spacing; do not invent Vaelis attributes.

## Image and text
![Image-led composition compared with text-led composition](./studies/image-text.svg)

Select the anchor according to the brief. For a text-led page, give the heading enough space and make supporting media secondary. For an image-led page, preserve useful alternative text and meaningful cropping. Use native CSS for type and image treatment.

## Staggered diagonal matrix (unboxed 4-track editorial)

```text
Row 1: [ Heading + intro ] [       .       ] [ Portrait 3/4 ] [       .       ]
Row 2: [        .        ] [ 01 Text block ] [   (spans)    ] [ 02 Text block ]
```

Use a 4-track grid with deliberate empty cells, a tall bridging image (`vl-row-span="2"`), and lower-aligned numbered passages separated by hairline top rules (`border-top`) instead of boxed cards. Effective for exhibition programs, essays, and structured narratives where negative space creates calm diagonal movement. Skip when users need rapid side-by-side comparison of equal items.

```html
<section class="vl-composition">
  <div class="vl-grid" vl-cols="4">
    <header vl-col-span="1">
      <h2>Structure</h2>
      <p>Concise framing note; leave the space beneath open.</p>
    </header>
    <figure vl-col-span="1" vl-row-span="2" vl-offset="2" vl-ratio="3/4" style="margin: 0;">
      <img src="/study.webp" alt="Vertical architectural study" />
    </figure>
    <article vl-col-span="1" vl-offset="1" style="grid-row: 2; align-self: end;">
      <span>01</span>
      <h3>First principle</h3>
      <p>Hairline-ruled passage anchored below the intro.</p>
    </article>
    <article vl-col-span="1" vl-offset="3" style="grid-row: 2; align-self: end;">
      <span>02</span>
      <h3>Second principle</h3>
      <p>Balances the right edge across the portrait frame.</p>
    </article>
  </div>
</section>
```

## Alternating mixed-ratio rows

```text
Row A: [ Copy + bottom meta ] [ Tall 3/4 media ] [ Wide 4/3 media ]
Row B: [ Tall 3/4 media     ] [ Copy + meta    ] [ Wide 4/3 media ]
```

On a steady 3-column grid (`vl-cols="3"`), alternate which track carries the text block and pair two contrasting aspect ratios (`3/4` beside `4/3`) rather than repeating uniform square thumbnails. Pin secondary metadata (dates, pricing, duration) to the bottom of the text track (`display: flex; flex-direction: column; justify-content: space-between;`) so it aligns flush with the lower edge of the taller image. Skip in dense catalogs where users expect identical scan positions on every row.

## Four-corner hero & flush-bottom split

```text
Hero:  [ Thesis (top-left)       ]            [ Meta stack (top-right) ]
       [                         full-bleed media                      ]
       [ Display title (8 tracks, bottom-left) ] [ Date + CTA (end)    ]
```

Instead of defaulting to a side-by-side split, anchor display typography and compact metadata to the corners of a full-bleed band (using native CSS Grid row tracks and `align-self: end`), ensuring high text contrast over imagery via a dark gradient scrim. In follow-up editorial splits (`4:8` or `5:7` inverted, text left / media right), push the action button to the bottom of the text column so its baseline aligns flush with the bottom edge of the adjacent media.

## Quiet pause bands & edge-straddling overlap

Alternate high-density grids with a low-density breathing band: a single centered pull-quote (`vl-offset="2" vl-col-span="8"`) or an edge-to-edge visual interlude with generous `--vl-section-space`. For deliberate grid breaking, layer a narrow centered inset or caption across the top/bottom boundary of a full-bleed band using native CSS Grid overlap on top of `@layer vl-grid`, and reset to a linear stack inside `@container (max-width: 48rem)` to preserve containment and reading order.

All examples assume Core v0.3.0 and an existing project stylesheet. See [API contracts](../references/api-contracts.md) and [Compose and Refine](../workflows/compose-and-refine.md). Verify actual content, reading order and narrow-container behavior before claiming correctness.
