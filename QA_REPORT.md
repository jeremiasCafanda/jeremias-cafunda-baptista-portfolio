# Quality Assurance Report

Portfolio: **Jeremias Cafunda Baptista — BEYOND THE INTERFACE**
Environment: Windows, Node v24.13.0, npm 11.6.2 · Next.js 15.5.29 · React 19 · Fiber 9
Verified in the in-app Chromium browser against the production build
(`npm run build` + `npm run start`), viewport ≈1000px wide unless noted.

## Results summary

| Check | Result |
| --- | --- |
| `npm run typecheck` (strict TS) | ✅ Pass (after fixing dictionary widening + DOM event handler types) |
| `npm run build` | ✅ Pass — static route `/`, 14.6 kB page, 163 kB first-load JS |
| Console errors (browser) | ✅ None |
| Lighthouse — Accessibility | ✅ **100** (final run) |
| Lighthouse — Best Practices | ✅ **100** |
| Lighthouse — SEO | ✅ **100** |
| Sections rendered (`hero, about, work, expertise, lab, journey, contact`) | ✅ All present |
| Hero WebGL canvas | ✅ Present (819×819 backing store), sculpture renders with pointer-reactive lighting |
| Language switcher EN → PT | ✅ Verified: nav/CTAs switch, `aria-pressed` states correct |
| Contact form — empty submit | ✅ 3 inline PT errors (name / email / message), `role="alert"` |
| Contact form — valid submit | ✅ Errors clear; honest “backend not configured” status shown (no fake success) |
| Creative Lab experiments | ✅ Particle canvas present; 6 magnetic letters; GSAP shapes present, timeline returns to rest |

## Visual inspection (screenshots reviewed)

- **Hero:** monumental three-line name (solid / outlined / accent),
  metallic torus-knot sculpture with wireframe shell behind the type,
  lime rim lighting, magnetic CTAs legible. Entrance timeline plays
  (char mask reveals + scene fade/scale).
- **Selected Work:** heading rhythm, generated cover with clip-path
  reveal completed, asymmetric alternating layout, clearly-badged
  placeholder/conceptual states, disabled demo/repo chips (no fake links).
- **Creative Lab:** three isolated experiment cards render (particles,
  `CREATE` magnetic type, timeline shapes at rest).

## Accessibility iterations driven by Lighthouse

1. **Color contrast (96 → fixed):** About word-reveal started at
   opacity 0.14 (1.38:1). Raised to 0.45 so unrevealed words already
   meet ≥3:1 for large text; the illumination effect remains visible.
2. **Label/content mismatch (fixed):** brand link `aria-label` now
   contains the visible text (`JCB® — home`).
3. **Prohibited ARIA (fixed):** `aria-label` on a `<span>` in the
   magnetic-type experiment now carries `role="img"`.

Final Lighthouse run: **Accessibility 100 · Best Practices 100 · SEO 100, zero failures.**

Built-in safeguards verified in code: `prefers-reduced-motion` disables
Lenis, reveals, parallax, marquee and continuous canvas drift (static
final states); custom cursor mounts only on fine pointers; skip-to-content
link; visible `:focus-visible` outlines; form errors use
`aria-invalid`/`aria-describedby`/`role="alert"`; decorative canvases
are `aria-hidden`.

## Known limitations (honest)

- **Contact backend not configured** — by design; see README
  “Contact form integration”. The `mailto:` path works today.
- **Placeholder content pending real data:** profile email/socials,
  two real-project slots, experience timeline rows. All are explicitly
  marked in the UI and isolated in `src/data/`.
- **Mobile viewport:** the browser tool could not resize the viewport,
  so a dedicated phone-size pass was not captured. The layout is
  breakpoint-driven (menu below `lg`, stacked grids, reduced hero
  density) and the mobile menu button renders at the tested width —
  recommend one manual check on a real device before launch.
- **Browser automation quirks during QA:** pointer `click`/`scroll`
  actions failed on this long Lenis page (`DOM.getNodeForLocation`),
  even though `elementFromPoint` confirmed the submit button was the
  topmost element at its location. Form behaviour was therefore
  verified via DOM `requestSubmit()` (validation + status rendering),
  and the language toggle via a real click.

## Stage 7 refinements applied after first visual pass

- Hero display type `11.5vw → 10vw` (max 9.5rem) so the composition
  fits short landscape viewports without pushing CTAs below the fold.
- Sculpture material lightened (`#43434a → #4e4e58`, roughness 0.16 → 0.2)
  for clearer form readability.
- Particle field density increased (divisor 14000 → 6500, min 36) so
  the experiment reads at card size.
