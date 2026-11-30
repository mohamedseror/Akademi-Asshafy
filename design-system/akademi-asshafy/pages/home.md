# Home page overrides

Applies to `index.html` only. Everything else follows `MASTER.md`.

## Pattern
Trust & Authority + Conversion: Hero → proof (stats) → programmes → quote → benefits → testimonials → news → FAQ → visit CTA.

## Hero
- Height 690px desktop / 590px small phone.
- Sentence-case Playfair Display headline, not the all-caps Astra style.
- Kicker and paragraph follow the active slide via `data-slides` in `scripts/build.mjs`.
- Auto-rotation 6s, with a visible pause/play button and an `aria-live` status.
- Stops on hover, focus, offscreen, hidden tab, reduced motion, or manual pause.

## Statistics band
Solid logo indigo (`#1f2a55`) rather than the cream background; numbers in Playfair Display, labels uppercase Inter 11px with 2px tracking.

## Programmes / news cards
Warm white cards on 1px `#e5dac8` borders; copper top border on hover only. Image scale 1.06 on hover over 600ms.

## Quote strip
Indigo → copper gradient with a large decorative quotation mark; Playfair italic quote, warm sand citation.
