# TCF — a student tribute (unofficial concept)

> **Unofficial student concept by Rayyan Ahmed — not affiliated with The Citizens Foundation.** Visit the official site at [tcf.org.pk](https://www.tcf.org.pk/). On the page this notice appears in the footer only (Rayyan, 14 Dec).

A one-page concept website about [The Citizens Foundation](https://www.tcf.org.pk/), the Pakistani education non-profit, made by Rayyan Ahmed, a TCF school and TCF College alumnus now studying at FAST-NUCES.

**Live:** https://ceoraynuc.github.io/tcf-web/

## What's on the page (round 4, 14 Dec 2026)

Green theme, very few words. Components follow the coffee-shop reference (`design-reference/LOOP_STYLE.md` in ceoraynuc/portfolio).

- **Welcome:** dark green screen, "Taleem" fades in, a thin line fills, the page appears (~1.5 s). Tap or any key skips; off with reduced motion.
- **Logo:** TCF's leaf logo in the top bar and footer, added at Rayyan's request (`public/tcf-leaf.png`, `public/tcf-logo-light.png`). Public use of TCF's logo normally needs TCF's permission.
- **Hero:** a real dotted map of Pakistan (district boundaries from geoBoundaries). District dots are green where TCF lists schools (darker = more campuses). Markers show TCF's vocational training districts (orange), clean-water plant districts (blue), offices (dark) and TCF College (yellow). Legend chips turn layers on and off; pointing at a district shows its name and what TCF runs there (no counts).
- **Our story · More than schools · Taleem wipe:** vision/mission, short timeline, programme carousel.
- **The 5Cs:** a ring with TCF's five names on it, a dot that travels the ring as you scroll, the step number in the centre and one big faded word per step. The panel stays fixed while you scroll through it (CSS sticky); only the dot, the step and the words change. Names exactly as on tcf.org.pk/education-programme.
- **Numbers + ALIPH:** rolling stats, then five big letter cards (Ardour, Leadership, Integrity, Perseverance, Humility). The short line shows on hover/focus. Labelled as Rayyan's memory as an alumnus.
- **Live across Karachi:** a real street map (Leaflet + OpenStreetMap tiles, tinted green) with all 198 Karachi campuses listed on tcf.org.pk at the coordinates from each campus page, plus the head office and TCF College. Campuses that share one pin share one marker. Paged list (8 per page, 5 on phones; no inner scroll bar) with search and filters Head office · Offices · College · Campuses. Picking a place flies the map to it and shows a "Now showing" card with Directions (Google Maps directions to the pin) and Source. The map drags with a finger or the mouse, zooms by pinch, the +/− buttons, or the wheel after a click; "Show all Karachi" resets it.
- **Stories:** dark reel strip with tilted, fanned 3D cards that move with scroll and can be dragged. Rayyan's featured card, three official TCF YouTube videos (click-to-load youtube-nocookie embeds) and three TCF alumni articles.
- **Get involved:** TCF's volunteer, internship, fundraising and careers pages.
- **Donate:** a light card with a big amount, Once/Monthly toggle, TCF's preset amounts, a custom amount field and the four TCF causes. One button: **Continue on tcf.org.pk** (new tab), plus TCF UK/USA/Canada. **No payments, no bank details.**
- **Contact:** TCF's public phone/email with copy buttons.
- **Footer:** near-black, a thin line with a dot and an outlined circle, a huge faded "The Citizens Foundation" wordmark, small links and the unofficial notice.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173/tcf-web/
npm run build      # production build in dist/
npm run preview    # serve the build
```

Stack: Vite + React + TypeScript, GSAP + ScrollTrigger, Lenis, Leaflet. `npm run gen:pakmap` regenerates the Pakistan dot map from `scripts/data/` (geoBoundaries) and `src/data/tcfPakistan.ts`.

`node scripts/shoot.cjs` (screenshots + interaction checks) and `node scripts/record.cjs` (walkthrough video) run against `npx vite preview --port 4173` with Playwright. Convert the video with `ffmpeg -i media/raw/*.webm -vf "setpts=PTS/1.8,format=yuv420p" -c:v libx264 -crf 26 media/walkthrough.mp4`.

## Edit the content

| What | File |
|---|---|
| **Rayyan's story** (journey, university offers, optional quote) | `src/data/story/rayyan.ts` — there's a `TODO` to add the other universities that made offers |
| **Karachi map places** | `src/data/locations.ts` (head office, college) and `src/data/karachiCampuses.ts` (campuses from tcf.org.pk) |
| **Pakistan map** (districts with schools, training, water plants, offices) | `src/data/tcfPakistan.ts`, then `npm run gen:pakmap` |
| **Videos** in the stories strip | `src/data/videos.ts` (official TCF videos only) |
| Alumni articles | `src/data/stories.ts` (only real, published stories, with their link) |
| Numbers, 5Cs, ALIPH, programmes, timeline, donate options, contact details | `src/data/site.ts` |
| **Logo** | `src/components/Brand.tsx` — the site uses an original wordmark. To use TCF's official logo (with TCF's permission), put it at `public/tcf-logo.svg` and set `LOGO_SRC` |
| Colours | `:root` variables at the top of `src/styles.css` |
| **Sounds** | drop `tick.mp3`, `pop.mp3`, `on.mp3` (or .ogg/.wav) into `public/sounds/`: see `public/sounds/README.md` |

When you change a fact, update `SOURCES.md` too.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` (base path `/tcf-web/`). Pages must be set to **GitHub Actions** as the source (Settings → Pages, or `gh api -X POST repos/ceoraynuc/tcf-web/pages -f build_type=workflow`).

## Media

`media/` has screenshots (desktop 1440×900 and phone 390×844) and a screen recording of the site. It isn't part of the deployed site.

## Sources

See [SOURCES.md](SOURCES.md) — every number on the page is listed there with its source.

## To do for Rayyan

- Add the other universities that offered you a place in `src/data/story/rayyan.ts` (and an optional quote).
- Ask TCF for permission to use its logo before sharing the site widely.
- TCF College is pinned at OpenStreetMap's "TCF School & college - Qayyumabad" (TCF School Road). Correct it if needed.
- No @tcfpak Instagram reel URL could be confirmed. To add reels, put the reel links in `src/data/videos.ts` and use Instagram's official embed.

## Hosting
One-click git import on Vercel, Netlify, Railway, Wasmer or Render: see [HOSTING.md](HOSTING.md).
