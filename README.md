# Akademi Asshafy — English Website (v2 Design)

A standalone redesign of the English recreation. Same structure, programmes, content, contact details and payment flow as v1, with a calmer editorial visual system built from the `ui-ux-pro-max` and `ui-styling` skill guidance.

## Run

```bash
npm run build      # regenerate all 24 pages
npm run dev        # http://localhost:3001
npm run validate   # links, assets and Malay-remnant check
```

No dependencies to install — the dev server is `scripts/serve.mjs`.

## What changed in v2

- **Palette drawn from the logo:** indigo `#1f2a55`, warm cream `#f7f1e5` and copper `#9a522c`, sampled from the logo's navy, cream and muted brass. This replaces the original bright navy/gold while staying visually close to the brand.
- **Typography:** Playfair Display for display headings, Inter for interface text (replacing Cairo + Roboto).
- **Layout:** more whitespace, 1200px container, 5-column benefits row, dark navy statistics band, editorial quote strip.
- **Hero:** copy follows the active slide, plus a visible pause/play control; auto-rotation stops on hover, keyboard focus, offscreen, hidden tab, reduced motion, or manual pause.
- **Icons:** five consistent SVG line icons for benefits instead of single letters.
- **Forms:** fieldsets now styled correctly, with a focusable error summary that links to each invalid field; success message is an `aria-live` status.
- **Design system source:** `design-system/akademi-asshafy/MASTER.md` plus page overrides in `design-system/akademi-asshafy/pages/`.

## Files

- `scripts/build.mjs` — static site generator (edit this, not generated HTML)
- `scripts/site-data.mjs` — navigation, hero, programmes, benefits, testimonials, news, FAQ
- `content-en.json` — English translations of the 19 reference pages
- `assets/css/style.css` — full v2 design tokens and responsive styles
- `assets/js/main.js` — menu, accessible slider, FAQ, testimonials, counters, form handoff
- `assets/img/` — original site images stored locally

## Forms and payments

The site is static: forms validate locally, then open WhatsApp with the completed enquiry ready to send. Payment instructions retain the RM50.00 registration fee, Billplz FPX and manual bank transfer with proof upload. A real gateway can replace the submit handler in `assets/js/main.js`.
