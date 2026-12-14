# TCF — a student tribute (unofficial concept)

> **Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation.** Visit the official site at [tcf.org.pk](https://www.tcf.org.pk/).

A one-page concept website about [The Citizens Foundation](https://www.tcf.org.pk/), the Pakistani education non-profit, made by Rayyan Ahmed, a TCF school and TCF College alumnus now studying at FAST-NUCES.

**Live:** https://ceoraynuc.github.io/tcf-web/

## What's on the page

Green TCF-style theme. Components remixed from Rayyan's design references (the coffee-shop site, his portfolio redesign and a money-app UI) and adapted for TCF:

- **Intro:** "education" flashes in Urdu, English, Sindhi and Pashto with a glitch-slice transition (tap or any key skips; off with reduced motion).
- **Hero:** TCF's vision in big type and an interactive WebGL open book. Its ink particles swirl when you move across it, then re-form into "taleem". Has a Reset button.
- **Marquee → chips:** the 5Cs and ALIPH run in two opposite marquees, then burst into coloured pill chips as you scroll.
- **Our story:** vision/mission cards and a scroll-filled timeline from 1995 to today.
- **Circle wipe:** a green circle grows to fill the screen with floating shapes ("Taleem for every child").
- **More than schools:** a pinned 3D card carousel of TCF's programmes (floating, tilted, blurred neighbours, vertical progress dots, fact chips and source pills).
- **The 5Cs:** a pinned circular diagram. A dot travels the ring as you scroll, and you can click any step.
- **Numbers + ALIPH:** odometer-style rolling stats and a bento grid of the five values.
- **Across Pakistan:** a stylised SVG map with filters (Head office · Regional offices · Colleges · Schools). Picking a place flies the map to it and draws a route from the head office. Each place has a Google Maps "Directions" link and its source.
- **Stories:** Rayyan's featured journey card, then a carousel of real alumni stories published by TCF.
- **Get involved:** links to TCF's official volunteer, internship, fundraising and careers pages.
- **Donate:** a phone-style gift planner with a Give once / Monthly toggle, cause chips, TCF's preset amounts, a keypad for a custom amount and slide-to-review. The review screen opens **TCF's official donate page** in a new tab, with chapter links for donors abroad. **This site never collects payments and shows no bank details.**
- **Contact:** "Say hello." with TCF's public phone, email and address, copy buttons, and a form that opens your own email app (`mailto:`).
- **Footer:** giant TCF wordmark, the unofficial notice and the full source list.

Also: optional synthesized UI sounds (off by default), smooth scrolling (Lenis), reduced-motion support, keyboard and screen-reader friendly, mobile-first.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/tcf-web/
npm run build      # production build in dist/
npm run preview    # serve the build
```

Stack: Vite + React + TypeScript, GSAP + ScrollTrigger, Lenis, Three.js, d3-geo.

`node scripts/shoot.cjs` (screenshots) and `node scripts/record.cjs` (walkthrough video) run against `npm run preview` with Playwright.

## Edit the content

| What | File |
|---|---|
| **Rayyan's story** (journey, university offers, optional quote) | `src/data/story/rayyan.ts` — there's a `TODO` to add the other universities that made offers |
| **Map places** (add an office, college or school) | `src/data/locations.ts` — copy an entry, set `type`, approximate `lat`/`lng`, and a `source` URL |
| Other alumni stories | `src/data/stories.ts` (only real, published stories, with their link) |
| Numbers, 5Cs, ALIPH, programmes, timeline, donate options, contact details | `src/data/site.ts` |
| **Logo** | `src/components/Brand.tsx` — the site uses an original wordmark. To use TCF's official logo (with TCF's permission), put it at `public/tcf-logo.svg` and set `LOGO_SRC` |
| Colours | `:root` variables at the top of `src/styles.css` |

When you change a fact, update `SOURCES.md` too.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (base path `/tcf-web/`). Pages must be set to **GitHub Actions** as the source (Settings → Pages, or `gh api -X POST repos/ceoraynuc/tcf-web/pages -f build_type=workflow`).

## Media

`media/` has screenshots (desktop 1440×900 and phone 390×844) and a screen recording of the site. It isn't part of the deployed site.

## Sources

See [SOURCES.md](SOURCES.md) — every number on the page is listed there with its source.
