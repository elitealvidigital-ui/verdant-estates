# Verdant Estates — local UI/UX benchmark build

A front-end architecture study of an editorial luxury real-estate layout, rebuilt for a
**fictional** brand. Brand name, emblem, copy, imagery, projects, addresses and legal text are
all original placeholders; layout, tokens, motion and interaction patterns follow the
supplied build specification.

> **Sandbox only.** `noindex, nofollow` meta + `robots.txt` + `_headers`. Every form is
> front-end only (`e.preventDefault()`, local validation, confirmation state) — there is no
> backend, fetch, webhook, mailto or storage. QA confirms zero outbound requests on submit.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build && npm run preview   # production build on http://localhost:4173
npm run lint       # ESLint, zero warnings
npm run check:copy # verifies copy character counts against the spec
```

Stack: Vite 5 · React 18 · React Router 6 · Tailwind CSS 3 · GSAP 3 (ScrollTrigger) · Lenis.
Fonts are self-hosted via @fontsource (Montserrat, Cormorant Garamond, Pinyon Script).

## Media

All photographs are real stock photos from Unsplash (free licence), saved locally in
`public/images/` so the site works offline. `npm run dev` and `npm run build` download any
missing file automatically; you can also run:

```bash
npm run fetch:media    # download all 58 photos, convert to WebP (two sizes each), verify
npm run verify:media   # check files on disk: real WebP, expected resolution
```

`public/images/` is committed, so the site and deployments need no network. `footer-watercolor.webp` is
painted from the hero photo by `scripts/paint-watercolor.py`.

Every photo ships as `name.webp` (max 1920 px) and `name-sm.webp` (phones); `src/components/Img.jsx`
builds the `srcset`, below-the-fold images are lazy-loaded and the first hero frame is preloaded.
Home page image weight: about 0.4 MB for the first screen and 1.1 MB for the whole page on desktop
(was 1.8 MB / 5.7 MB as JPEG). Re-measure with `python3 qa/perf.py`.
The hero uses three photographs (exterior → balcony → living room) with scroll-scrubbed zoom
and cross-dissolve; there is no video file. The only SVGs left are UI icons, the emblem, the
line-art sketch, the schematic floor plans and the contact-page map.

## Where things live

| Path | What |
|---|---|
| `src/data/siteConfig.js` | **Single source of truth** — brand, contact, address, legal entity, nav, residences, retreats, articles, all page copy |
| `tailwind.config.js` | Design tokens (colours measured from the reference where possible, spec values otherwise) |
| `src/sections/home/*` | The 12 home-page sections |
| `src/pages/*` | All routes |
| `src/components/*` | Header + dropdowns, mobile menu, sticky rail, footer, modals, forms, icons, emblem |
| `src/lib/smooth.js` | Lenis ↔ ScrollTrigger wiring |
| `public/images/` | Photographs, downloaded by `npm run fetch:media` (list and sources in `scripts/fetch-media.mjs`) |
| `qa/` | Playwright scripts used for verification |

## Routes

`/` · `/about-us` · `/directors-desk` · `/projects` · `/projects/:slug` (4) · `/upcoming-projects` ·
`/upcoming-projects/:slug` (4) · `/careers` · `/blog` · `/blog/:slug` (6) · `/news` · `/news/:slug` (3) ·
`/contact` · `/privacy-policy` · `/terms-and-conditions` · 404.

SPA fallbacks for static hosts are included (`public/_redirects`).

## GitHub Pages

`npm run build:pages` builds into `dist-pages/` with the `/verdant-estates/` base path and a `404.html`
copy of the app so deep links work. The contents of `dist-pages/` are what the `gh-pages` branch serves.
