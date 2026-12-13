# Verification report — 52-point checklist + routes

Verified with Playwright against the production build (`vite preview`) at **1440×900** and **390×844**.
Console errors: **0** (both viewports) · Broken images: **0** · `#` placeholder links: **0** ·
Outbound requests on form submit: **0** · ESLint: **0 warnings** · Copy char-count lock: **50/50**.

"Brand swap" = the item passes structurally; the text/name differs by design (fictional brand).

| # | Item | Status |
|---|---|---|
| 1 | Fixed 74px header, transparent over hero → solid `#0B2B1E` after hero | PASS (measured `rgb(11,43,30)`) |
| 2 | Emblem stacked above uppercase serif wordmark | PASS · brand swap (VERDANT) |
| 3 | 7 nav items | PASS |
| 4 | One outlined 9999px ENQUIRE NOW pill | PASS |
| 5 | Corporate → 2 links | PASS |
| 6 | Projects → 4 links | PASS · brand swap |
| 7 | Upcoming Projects → 4 links | PASS · brand swap |
| 8 | Media → 2 links (Blog, News) | PASS |
| 9 | Hovered label turns gold | PASS (gold measured from live site `#E2A724`) |
| 10 | Right rail hidden at y=0, appears after hero | PASS (opacity 0 → 1) |
| 11 | Rail: WhatsApp, Phone, vertical REQUEST A CALLBACK, Instagram | PASS |
| 12 | Hero pinned 3-stage scrub, 0 arrows / dots / autoplay | PASS |
| 13 | Stage 1: 37-char eyebrow, 35-char 2-line H1, SCROLL cue + line | PASS |
| 14 | Stage 2: zoom toward facade, 32-char 2-line H1 | PASS |
| 15 | Stage 3: into living room, 32-char H1, reverses on scroll up | PASS |
| 16 | Section 2 cream, 2-line 20-char H2 above 294-char paragraph | PASS |
| 17 | Wide 0-radius photo above 3 pillars | PASS |
| 18 | Each pillar: centred rule, serif title, muted subtitle | PASS |
| 19 | Dark band, 3 vertical 0-radius photos, 16-char display title across | PASS |
| 20 | 115px frosted LEARN MORE circle over centre photo (cursor parallax) | PASS |
| 21 | 13-char eyebrow, 16-char H2, 106-char subtitle | PASS |
| 22 | 2 underlined group headers with wave / mountain icons, 2 cards each | PASS |
| 23 | 4 cards: 4:3 photo, eyebrow, title, 2-line clamp, EXPLORE → | PASS |
| 24 | Card hover zoom inside 0-radius frame | PASS |
| 25 | Sage `#3F6A5D` band, line-art sketch, white / gold 2-line statement | PASS |
| 26 | Eyebrow, 2-line white/gold H2 (17), 127-char body over night aerial | PASS |
| 27 | 3 highlights under one hairline | PASS |
| 28 | Hover: gold ring + white text, others dimmed | PASS |
| 29 | Header row: eyebrow + H2 left, "All residences →" right | PASS |
| 30 | 42/58 split, LOCATION + BUILT FORM rows | PASS |
| 31 | 4 bordered spec boxes that highlight on hover | PASS |
| 32 | VIEW RESIDENCE pill above ‹ › circles | PASS |
| 33 | 4 equal tabs, active solid emerald; tabs 2–4 + arrows switch content | PASS (all 4 + wrap-around verified) |
| 34 | Pinned dark interior, 4 scroll-driven text states | PASS |
| 35 | Gold script words over 177 / 118 / 114-char bodies | PASS |
| 36 | 5 panels (3 full + 2 edge) with white gaps, 3-line overlay (gold middle) | PASS |
| 37 | Vertical gold heading + circular ALL ARTICLES → /blog | PASS |
| 38 | 2 framed 14px cards, NEWS badges, dates, 79 / 75-char titles | PASS |
| 39 | Card hover: thumbnail zoom + frame brighten | PASS |
| 40 | Get in Touch, 2-line 32-char H2, 92-char subtitle | PASS |
| 41 | Underline-only inputs, 2-col rows 1–2, full-width row 3 | PASS |
| 42 | Unchecked consent (176 chars) + centred emerald REQUEST A CALLBACK | PASS (validation + success verified) |
| 43 | Full-width watercolor meeting the footer | PASS |
| 44 | Footer `#072E1E`, 5 columns | PASS |
| 45 | CORPORATE: 5 links | PASS |
| 46 | PROJECTS: 4 links | PASS · brand swap |
| 47 | EXPLORE: 4 links | PASS |
| 48 | GET IN TOUCH: phone, email, hours, 6 social icons | PASS · placeholder contact details |
| 49 | Hairline, © line left, credit right | PASS · brand swap (44 chars vs 42 — longer brand name) |
| 50 | 102-char tagline + 2-line address | PASS · fictional address |
| 51 | Retreat hero: breadcrumb, gold COMING SOON badge, H1 | PASS (`/upcoming-projects/ridgewood`, breadcrumb 36 chars) |
| 52 | 112-char description, gold STAY UPDATED + outlined DOWNLOAD BROCHURE | PASS |

## Routes (28 crawled, all render, desktop + mobile)

`/`, `/about-us`, `/directors-desk`, `/projects`, 4 × `/projects/:slug`, `/upcoming-projects`,
4 × `/upcoming-projects/:slug`, `/careers`, `/blog`, 6 × `/blog/:slug`, `/news`, 3 × `/news/:slug`,
`/contact`, `/privacy-policy`, `/terms-and-conditions` (+ `/about` alias and 404).

## Interactive states verified

Hover dropdowns (4) · ENQUIRE NOW modal (open, focus trap, Esc close) · REQUEST A CALLBACK modal
(rail button, validation) · residences tabs 1–4 + arrows · connectivity hover · inline form errors
+ success · contact form success with zero network calls · mobile hamburger drawer with accordion
→ navigation · mobile bottom contact bar.

## Known differences from the reference

- Fonts: reference uses commercial faces (adelora / bizantheum); this build uses Cormorant
  Garamond / Pinyon Script with Montserrat (exact match for the sans).
- Imagery: Unsplash photographs fetched by `npm run fetch:media`. All 59 files downloaded, verified (`npm run verify:media`) and checked by eye; Playwright crawl of 28 routes at 1440 and 390 shows 0 broken images.
- Hero is a 3-photo zoom + cross-dissolve (no video).
- Footer watercolor is painted from the hero photograph by `scripts/paint-watercolor.py` (ink-and-wash filter), not hand-drawn.
- ENQUIRE NOW opens a modal (the reference links to /contact); the contact page is also built.
