# Progress log

## Round 3 — 9 Dec 2026 (scheduled run)

**Plan:** apply Rayyan's round-3 feedback (simpler welcome, globe hero, clean 5Cs ring, ALIPH letter cards, Karachi-only map, reel strip with official videos, light donate card, dark footer, fewer words), then test at 1440×900 and 390×844.

**Loop 1 — build:** new Intro, HeroGlobe (Three.js points), Ring, Aliph letters, Karachi map (stylised SVG + 13 sourced places), Stories reel strip (3 official TCF YouTube videos, click-to-load), Donate card, Footer. Marquee and the particle book removed; copy cut across the page.
**Test 1:** all checks pass (filters 1/1/1/11/13, map fly + route + "Now showing", drag strip, donate opens tcf.org.pk/donate in a new tab, copy button, mobile menu, reduced motion, 0 px overflow, no console errors). Issues seen in screenshots: Pakistan drawn as a solid white blob and glows too large; Pakistan drifting off-centre; footer wordmark cut off at 1440 px; ALIPH heading pushed right by an old grid rule.
**Loop 2 — fix:** smaller, sparser Pakistan dots; smaller glows; gentler rotation; footer wordmark size; ALIPH heading layout.
**Test 2:** all checks pass again, no console errors, screenshots look right. Walkthrough recorded (56 s, 1.8× speed).

**Left for Rayyan:** other university offers in `src/data/story/rayyan.ts`; exact TCF College location; @tcfpak reel links if he wants Instagram embeds.

## Round 4 — 14 Dec 2026 (Rayyan's live feedback)

**Asked:** add TCF's logo; replace the "weird" Karachi map with a real map from real campus locations; show the unofficial notice only in the footer; replace the hero world globe with a real Pakistan map that highlights TCF areas in dots, a different colour per type.
**Built:** TCF leaf logo (top bar, footer, favicon). Hero: dotted Pakistan from geoBoundaries districts, green by TCF school campuses per district, markers for training centres, water plants, offices and the college, toggleable legend and district hover. Karachi: Leaflet + OpenStreetMap tiles with all 198 Karachi campuses scraped from tcf.org.pk campus pages (coordinates from each page's map link), head office and TCF College from OpenStreetMap, search box. Notice removed from the top strip, donate section, mobile menu and tab title; kept in the footer. Three.js removed.
**Test:** found CARTO tiles now need an API key → switched to OpenStreetMap tiles; hero map enlarged. Final pass at 1440×900 and 390×844: all interactions pass, tiles load, no console errors, no overflow.

## Onto `main` — 15 Dec 2026, 1:19 AM check-up
Rounds 3 + 4 lived only in the project doc `claude/tcf-web-src-latest.tar.gz.b64`; `main` still had round 2. Copied the round-4 source onto `main` (CI workflow kept). **Test:** `npm run build` ok; `scripts/shoot.cjs` at 1440×900 and 390×844 + reduced motion: all interactions pass (200 places, filters, search, map fly + route, tiles load, drag strip, donate → tcf.org.pk/donate in a new tab, copy, mobile menu), 0 console errors, 0 px overflow. New `media/screens/` and a 55 s `media/tcf-walkthrough.mp4`.

## Round 5 — 16 Dec 2026 (Rayyan's notes)
**Asked:** hover blinks and the district counts clutter the hero; replace the sound (Rayyan picks it); the 5Cs parts move up and down while scrolling; "Live across Karachi" has a big scroll bar and the map should move by touch; campus directions look wrong.
**Built:** hero hover now picks the nearest dot (the gaps between dots used to clear it every few pixels), tooltip has a fixed size and shows tags, no counts. 5Cs panel uses CSS sticky instead of a GSAP pin, and the word and number only fade. Karachi list is paged with no inner scroll bar; shared pins grouped; fake curved route removed; Directions opens real Google Maps directions; map refits once visible, "Show all Karachi" button, zoom buttons bottom right, map layers kept under the top bar, `data-lenis-prevent` on the map. Sounds load from `public/sounds/` when present.
**Test:** `npm run build` ok; hover steady across districts; 5Cs title, ring and name stay at the same y through all five steps; list has no scroll; touch drag moves the map (Chrome touch emulation). Map tiles couldn't load in the test environment (tile host blocked there), so the map shows grey in this round's video.
