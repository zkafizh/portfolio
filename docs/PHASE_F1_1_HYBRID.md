# Phase F.1.1: Hybrid Design Refinement

- Author: OpenCode (DeepSeek V4.1 Flash)
- Date: 2026-12-23
- Status: Hybrid prototype ready, approval gate closed. Awaiting explicit owner approval.
- Repository: `home:/portfolio-vercel`
- Branch: `portfolio-v3`
- Phase F baseline: `31dfccd81335b6a511805806ff22dcb707736527` (checkpoint `checkpoint/phase-f-polish`)
- Phase F.1 prototypes: `af48acf` (`/prototypes/editorial`, `/prototypes/showcase`, `/prototypes/minimal`, review board `/prototypes`)
- New route: `/prototypes/hybrid`
- Local preview: `http://localhost:3100/prototypes/hybrid` (with `npm run dev -- -p 3100`)

The owner reviewed Concepts A, B, and C and asked for a fourth isolated
prototype combining their strongest elements: 55% Editorial Developer, 40%
Engineering Showcase, and 5% Experimental Minimalism. This document records
the direction, the rendered design, the Concept B clipping investigation, and
the functional, responsive, accessibility, and performance findings.

Phase F.2, G, and H have not started. The production homepage at `/`,
Concepts A, B, and C, and all existing project, credential, GitHub, and resume
routes are untouched. Nothing was pushed, merged, or deployed.

---

## 1. Direction: 55% Editorial Developer, 40% Engineering Showcase, 5% Experimental Minimalism

**Design Read:** a personal developer portfolio for recruiters and technical
peers, in a warm editorial language with an embedded evidence workbench, where
one restrained blue geometric mark signs the portrait. Dial ENERGY 4 / RHYTHM 4
/ MOTION 3, with motion kept quiet and deliberate.

| Source | Share | What carried over |
| --- | --- | --- |
| Concept A: Editorial Developer | 55% | Warm ivory light theme, warm near-black dark theme, Newsreader display and project typography, Geist UI, Geist Mono metadata, asymmetric hero, hairline dividers, editorial section rhythm, ink Systems band, field-console terminal, colophon |
| Concept B: Engineering Showcase | 40% | Interactive nine-project stage, search, `/` shortcut, roving-tabindex keyboard navigation, real screenshots and honest no-media state, verified project metrics and evidence, case-study and repository actions, responsive project index |
| Concept C: Experimental Minimalism | 5% | One restrained Signal Blue circle peeking behind the portrait, italic serif accent, confident type pairing, controlled entrance and panel-swap motion. No Anton poster, no oversized full-screen name, no giant disc, no marquee |

Signal Blue (`#2563eb` fill, blue text tokens per theme) remains the only
chromatic accent.

---

## 2. How the hybrid answers the brief

| Requirement | Implementation |
| --- | --- |
| Use Concept A as primary visual identity | Warm ivory `#f7f3ea` / warm near-black `#11100d` themes, Newsreader + Geist + Geist Mono, editorial rules and three-column asymmetric hero, portrait plate, colophon footer |
| Reduce excessive hero typography | Headline reduced from Concept A's ~104 px to 64.8 px at 1440 (4.5vw clamp, 40.8 px at tablet, 39 px at 390), two lines instead of a poster wall |
| Avoid an overly magazine-like appearance | Removed the "In this issue" contents grid, marginal folio sprawl, and six long magazine spreads; the main body is a functional workbench, followed by compact evidence sections |
| Make professional identity immediately clear | Header carries name plus "Software builder"; hero top line reads "Muhammad Azka Hafizh · Software builder · Informatics, President University"; availability, focus areas, location, and a four-fact ledger are visible without scrolling |
| Keep primary CTA and Resume access above the fold | Verified at 1440×900, 1366×768, 768×1024, 390×844, and 360×780: name, headline, portrait, "Explore selected work", "Resume", and "Public CV · PDF" are all fully inside the first viewport |
| Reduce unnecessary vertical whitespace | Desktop page height fell from 11,869 px (Concept A) to 5,874 px; mobile height fell from 19,404 px to 10,799 px; section padding tightened to 54–56 px desktop and 44 px mobile |
| Make selected work visible earlier | Selected work begins at y = 523 px on a 1440×900 viewport (y = 735 px on 390×844); the section heading and the top of the project stage are inside the first screen |
| Integrate Concept B's interactive stage, searchable nine-project index, real screenshots, verified metrics/evidence, keyboard navigation, responsive presentation | New editorial `HybridProjectStage` client component: 9 searchable tabs, full keyboard support, real media, verified metric + evidence + stack per build, honest Gas Leak Alert state, three responsive index layouts |
| Restyle the stage to match Concept A rather than paste a SaaS dashboard | No browser chrome, no traffic lights, no rounded dashboard cards, no glow. The stage is a ruled two-column editorial spread: paper-2 index column with search and serif titles, paper evidence plate with hairline rules, figure captions, italic notes, serif metric figure, and the same square 2 px buttons and underline links as the rest of the page |
| Use Concept C selectively | Single 128 px Signal Blue circle behind the portrait's top-right corner (108 px tablet, 64 px mobile, 54 px at 320); italic serif accent in section headline phrases; no other Concept C motifs |
| Preserve content, themes, performance, no new runtime dependencies, no fabricated evidence | All copy comes from existing typed content; light/dark/system verified; no package changes; evidence metrics are existing case-study values; privacy checks pass; Phase F routes and bundles unchanged |

---

## 3. Page anatomy

1. **Header (sticky, 64 px, solid ivory/ink):** AH monogram, name + "Software
   builder", six desktop links (Work, Projects, GitHub, Credentials, About,
   Contact), Auto/Light/Dark segmented control, Resume, and a Menu sheet below
   1120 px containing all eight targets plus Resume, theme selector, status,
   location, and email.
2. **Hero:** name/role kicker, location, two-line Newsreader headline
   ("Building software. Exploring *intelligence.*"), explicit lede, primary
   "Explore selected work" button, Resume button, Public CV PDF and GitHub
   quiet links, availability/focus line, portrait plate with a restrained blue
   circle behind it, and a four-cell facts ledger (09 case studies, 06 featured
   builds, 12 credential records, live public repo count with feed label).
3. **01 Selected work (editorial project stage):** compact section heading, then
   the stage; a closing line and "Browse all projects" link sit below.
4. **02 Currently + field console:** three active builds as an editorial ledger
   beside the real `identity.sh` terminal restyled as an ink field console.
5. **03 Systems (ink band):** polarity-flipped warm black band with four
   chapters, architecture diagram, 49 / 4 / 3-35 metric ledger, snapshot note,
   and case-study link.
6. **04 About (ivory-2 band):** serif lead, body copy, skills ledger, academic
   record ledger (degree, GPA 3.63/4.00, Jababeka Scholarship, TOEFL 583), and
   an education + experience rail.
7. **05 Credentials & experience:** six featured records with verification
   links or "Issuer record", plus a twelve-record summary, category counts, and
   three certificate thumbnails.
8. **06 Open source:** GitHub stats (repos, stars, languages, live/snapshot
   feed), three repository entries, freshness badge, and link to `/github`.
9. **07 Contact:** serif email link, Copy email, Resume, Public CV PDF, note,
   location, and GitHub / LinkedIn / Instagram / Projects list.
10. **Footer:** colophon, prototype links, back to top.

Sections alternate paper, ivory-2, and one ink band; none repeats the stage
layout. The page is 5,874 px tall at 1440 px and 10,799 px tall at 390 px.

---

## 4. The editorial project stage

`components/prototypes/hybrid/hybrid-project-stage.tsx` is the only new
substantial client surface. It receives pre-mapped, serializable project data
from the server page.

### Desktop (1440, 1280, 1180)

- Two-column ruled spread: 312 px index column on ivory-2, evidence plate on
  paper, separated by a 1 px strong rule, with strong rules top and bottom.
- Index column: search field ("Search builds", `/` shortcut keycap, clear
  button when a query exists), live count ("N of 9 builds"), nine vertical tabs
  with serif titles, discipline and year, and status dots, plus keyboard hints
  and "All projects".
- Plate: meta row (index, disciplines, status badge, year and visibility),
  Newsreader title, deck, then a two-column body. The left column shows the
  real screenshot or diagram in a 1 px ink frame with a figure caption (portrait
  media switches to a 330 px tall portrait frame); the right column shows the
  verified metric between hairline rules, evidence bullets with blue tick
  marks, stack as mono inline text, case-study/repository/release actions, and
  an italic role + publication note.
- Gas Leak Alert has no screenshot; the plate shows a dashed editorial notice
  with the index number and "No public screenshot" rather than a placeholder
  image, while the metric reads "Simulated".
- Selection swaps the plate with a 180 ms transform-only rise; nothing zooms,
  loops, or moves on scroll.

### Tablet (768–1024)

- The stage becomes a single ruled block: search and count on top, then a
  three-column grid of nine project tiles, then the full-width plate with its
  two-column media/evidence body.

### Mobile (≤760 and ≤379)

- Deliberately composed, not a shrunken desktop:
  - **390–760 px:** two-column project grid (five rows for nine builds; 62 px
    minimum height; 160 px minimum width at 390) with serif titles wrapping to
    two or three lines; no horizontal scroll area or clipped labels.
  - **≤379 px (320 and 360):** the grid intentionally switches to a single-column
    ruled index of 52 px rows so long titles stay on one or two lines without a
    cramped two-up layout.
  - The plate stacks: meta (with year and visibility wrapping naturally), full
    width title and deck, full-width media frame (or dashed no-media notice),
    metric, evidence, stack, actions, and note.
  - Tapping a project tile reveals the plate automatically when it is below the
    fold (uses `scroll-margin-top` and respects reduced motion).
  - Search field, clear button, tabs, panel, and actions all meet 44 px targets.
- **No horizontal scrollers exist inside the stage at any breakpoint.**

### Keyboard and accessibility contract

- `role="tablist"` / `role="tab"` / `role="tabpanel"` with
  `aria-selected`, `aria-controls`, `aria-labelledby`, and roving tabindex.
- Arrow Up/Down/Left/Right move between visible tabs, Home/End jump to first and
  last, and the panel updates with the focused project.
- `/` anywhere outside an input focuses and selects the search field; Escape
  inside a non-empty search clears it; the clear button restores focus to the
  search field.
- Filter tokens match title, summary, year, status, visibility, discipline, and
  stack. Zero results show a real empty state with a "Clear search" action.
- Count updates are announced with `aria-live="polite"`.
- Every one of the nine tabs maps to its own `/projects/[slug]` link and loads
  its real image or honest no-media state.

---

## 5. Concept B right-edge clipping verification

The owner asked to verify the apparent right-edge clipping seen in Concept B
screenshots. Concept B was left unchanged as instructed; the investigation used
Edge with real scrollbars (no `--hide-scrollbars`), actual viewport widths, and
browser-zoom equivalents. Evidence: `docs/evidence/phase-f1-1/viewport-audit-showcase.json`
and `b-real-*.webp` screenshots.

### Method

- Engine: Microsoft Edge headless, 1440×900 window, real 15 px scrollbars on
  desktop widths (confirmed by `innerWidth - clientWidth = 15` at ≥768 px).
- Viewport widths: 320, 360, 375, 390, 414, 768, 820, 1024, 1180, 1280, 1366,
  1440, 1536, 1920 (light), plus 390, 768, 1440 in dark.
- Browser zoom equivalents: 125%, 150%, 175%, 200% on a 1440×900 window (CSS
  viewport 1152×720 down to 720×450 at matching DPR), 125/150/200% on 1366×768,
  and 150% on 1920×1080. This models how Chromium reflows at browser zoom: the
  CSS viewport shrinks and DPR rises.
- For every run: compare `documentElement.scrollWidth` and `body.scrollWidth`
  with `clientWidth`, list every visible element whose box extends past the
  viewport, classify each as inside a scrollable ancestor, a clipped ancestor,
  or document-level, and list horizontal scrollers and clipped text.

### Findings (Concept B, 25 runs)

| Measure | Result |
| --- | --- |
| Document overflow (`scrollWidth − clientWidth`) | **0** in all 25 runs (320 through 1920, both themes, all zoom levels) |
| Body overflow | **0** in all 25 runs |
| Elements extending past the viewport (excluding `sr-only` labels) | Present in **15 runs**, and **every one belongs to `.pb-tabs`** inside its `overflow-x: auto` scroll container |
| Runs affected | Widths ≤ 1024 px (including dark 390/768) and zoom ≥ 150% on 1440/1366 plus 200% on 1366 (CSS viewport ≤ 945 px) |
| `.pb-tabs` scroller | `scrollWidth` 1900 px versus `clientWidth` 254–919 px; native horizontal scrollbar visible on Windows at 768/820/1024 |
| Other clipped text | Intentional `.sr-only` labels; `.pb-deck-cmd-hint` ellipsis at 125% zoom on 1366 (99 → 110 px); `.pb-stage` chrome truncation at 320 |

### Conclusion

There is **no page-level right-edge overflow or broken layout in Concept B**.
The apparent clipping is the intentional horizontal tab strip: below 1024 px
(and at 150%+ zoom on desktop), `.pb-tabs` becomes a sideways-scrolling row
whose next tab is cut at the right edge and shows a raw horizontal scrollbar.
It behaves correctly as a scroller, but it reads as clipped because there is no
fade or explicit scroll affordance and the last visible tab is cut mid-label.
That finding directly shaped the hybrid: the hybrid never uses a horizontal
scroller for projects. Its index wraps as a three-column tile grid on tablet, a
two-column tile grid on phones, and a single-column ruled list on narrow
phones.

### Hybrid result (25 runs, same method, `viewport-audit-hybrid.json`)

| Measure | Result |
| --- | --- |
| Runs | 25 (14 widths light, 3 dark, 8 zoom equivalents) |
| Document / body overflow | **0** in every run |
| Elements beyond viewport | **0** (excluding `sr-only`, which are intentionally 1×1 px) |
| Horizontal scrollers inside page | **0** |
| Unintended clipped text | **0** (`sr-only` labels and one intentional ellipsis on the 3-credit certificate thumbnails) |
| Scrollbar width honored | 15 px at 768–1920 px; 0 px at touch widths |

Screenshots with real scrollbars visible: `hybrid-real-1440x900-light.webp`,
`hybrid-real-768x800-light.webp`, `hybrid-real-390x844-light.webp`,
`hybrid-real-320x844-light.webp`, `hybrid-real-zoom200-light.webp`.

---

## 6. Visual system summary

- **Light:** page `#f7f3ea`, secondary surface `#efe9dc`, ink `#1c1914`, muted
  `#453f33`, subtle `#635b4c`, rule `#d8cfbd`, strong rule `#aa9f89`.
- **Dark:** page `#11100d`, secondary surface `#181611`, ink `#f2ede2`, muted
  `#cdc5b6`, subtle `#aaa293`, rule `#2e2a22`, strong rule `#595345`.
- **Accent:** fill `#2563eb`, hover `#1d4ed8`, text `#1d4ed8` light / `#93b4ff`
  dark. The ink band uses `#1a1813` / `#17150f` with bone text and `#98b8ff`
  accents.
- **Type:** Newsreader (variable, optical sizing, italic) for the hero,
  section titles, project titles, metrics, timeline titles, email, and social
  list; Geist for body, buttons, labels; Geist Mono for folios, metadata,
  badges, stack, terminal, and keys. No new font family was added for this
  prototype; it uses the Newsreader already loaded by the `/prototypes` group
  layout.
- **Theme behavior:** uses the existing pre-paint script and
  `portfolio-theme` key; Auto, Light, and Dark verified, including live OS
  preference change and switching inside the mobile sheet.
- **Geometry:** 2 px button radius, 1 px rules, square portrait with one blue
  circle behind it. No rounded card walls.
- **Motion:** hero line rise (520 ms, transform only, no opacity gate), stage
  plate rise (180 ms, transform only), quiet hover/focus color and underline
  transitions, CSS-only sheet entrance. No marquees, parallax, scroll fades,
  carousels, or looping decoration. Reduced motion collapses every animation
  and transition.

---

## 7. Verification findings

### Build and code quality

- `npm run lint`: pass, 0 errors, 0 warnings.
- `npm run typecheck`: pass.
- `npm run build`: pass, 25 static pages, including the new
  `/prototypes/hybrid` and the four-card `/prototypes` review board; all
  existing routes still build.

### Functional checks (`functional-results.json`)

**44/44 passed** on the production build (`next start`):

- Above-the-fold checks at 1440×900, 1366×768, 768×1024, 390×844, 360×780:
  name, headline, portrait, primary CTA, Resume, and Public CV PDF fully in the
  first viewport; selected work section begins inside the first viewport at
  every size.
- Theme control: dark switch and persistence, system resolution, live OS
  change, mobile-sheet switching.
- Terminal: `help`, `contact`, `github`, unknown command, `clear`; focus stays
  in the input after submit.
- Copy email via real pointer gesture: changes to "Copied".
- Landmarks, one `h1`, one `main`, `lang`, title, images with `alt`, named
  controls, 13 internal routes including CV returning 200, all in-page anchors
  resolving, no phone number or restricted repo names.
- Stage: default state, `/` shortcut, search filtering, multi-token discipline
  search, empty state, clear + focus restore, ArrowDown, End, Home, no-media
  project, and all nine tabs mapping to the right case-study URL + media state.
- Mobile stage: two-column grid, five rows, 44 px+ targets, zero horizontal
  scrollers, tap selection updates the plate.
- Mobile menu: modal semantics, focus inside, inert main/footer, Tab wrap,
  theme switch inside sheet, Escape closes and restores focus.
- Reduced motion: hero line and plate animations collapse, content visible, no
  overflow.

### Accessibility and contrast (`audit-results.json`)

- **1,300 rendered text samples** (338 desktop light + 338 desktop dark + 312
  mobile light + 312 mobile dark), **0 contrast failures**.
- Lowest sampled ratios are above AA; dark band and blue accents were checked
  in both themes.
- All buttons, tabs, inputs, theme controls, menu triggers, nav links, and
  primary/secondary actions are 44 px or taller. Remaining sub-44 px items are
  inline text links in sentences/footer (WCAG 2.2 inline exception) and large
  linked headings (22–28 px tall, 156–356 px wide; above the 24 px minimum AA
  target size). Mobile project tiles measure at least 62 × 160 px at 390.
- One h1 per page, ordered h2/h3 sections, skip link first, visible focus ring
  everywhere including the ink console and mobile sheet.

### Responsive and zoom (`capture-report.json`, `viewport-audit-hybrid.json`)

- Capture checks: 14 runs (320, 360, 390, 768, 1024, 1280, 1440 × light/dark):
  0 document overflow, 0 body overflow, 0 elements beyond viewport, 0 console
  errors, 0 horizontal scrollers.
- Real-scrollbar and zoom audit: 25 runs, 0 overflow, 0 non-`sr-only` elements
  beyond viewport, 0 horizontal scrollers (see section 5).
- Full-page heights: desktop 5,874 px; tablet 8,821 px; mobile 10,799 px.
- Mobile screenshots are 390 px CSS width at 2× in 3,200 px slices; a dedicated
  320 px stage screenshot verifies the narrow single-column index.

### Performance findings (`perf-results.json`)

Local production build via `next start`, cold cache
(`Network.setCacheDisabled`), PerformanceObserver for LCP, CLS, and long tasks,
and `PerformanceResourceTiming.transferSize` for bytes. Single run per route
and viewport; synthetic local measurement, not field data.

| Route | Viewport | LCP | CLS | Long tasks | Total transfer (cold) | JS | CSS | Fonts (woff2) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Phase F homepage `/` | 1440×900 | 104 ms | 0 | 0 | 375.3 KiB | 202.8 KiB | 10.9 KiB | 82.3 KiB |
| Phase F homepage `/` | 390×844 | 104 ms | 0 | 0 | 295.0 KiB | 152.8 KiB | 10.9 KiB | 82.3 KiB |
| Hybrid `/prototypes/hybrid` | 1440×900 | 156 ms | 0 | 1 (64 ms) | 692.8 KiB | 213.6 KiB | 38.8 KiB | 367.3 KiB |
| Hybrid `/prototypes/hybrid` | 390×844 | 140 ms | 0 | 1 (56 ms) | 623.8 KiB | 163.6 KiB | 38.8 KiB | 367.3 KiB |

Comparison with the other prototypes on the same run: Concept A 706.8 / 627.8
KiB (LCP 128 / 136 ms), Concept B 712.5 / 620.9 KiB (LCP 112 / 124 ms). The
hybrid sits in the same band as Concepts A and B.

Why the prototype is heavier than Phase F: the `/prototypes` group layout
loads three extra font families (Newsreader, Anton, and instrument serif
italics) and one shared CSS bundle containing all prototype styles. Those
assets are scoped to `/prototypes/**` and do not touch Phase F routes. When an
approved direction is productionized into `/`, only the chosen fonts and CSS
would ship; Anton and unused prototype styles would not. The hybrid adds no
runtime dependencies, uses native lazy image loading for stage media except the
initial eager project image, preloads the hero portrait, and keeps zero layout
shift.

---

## 8. Screenshots and evidence

All files are in `docs/evidence/phase-f1-1/` (43 WebP screenshots, about 7.2 MB).

### Hybrid layout matrix

- `hybrid-desktop-light-hero.webp`, `hybrid-desktop-dark-hero.webp` (1440×900)
- `hybrid-desktop-light-full.webp`, `hybrid-desktop-dark-full.webp`
  (1440×5874 full page)
- `hybrid-mobile-light-hero.webp`, `hybrid-mobile-dark-hero.webp` (390×844 at 2×)
- `hybrid-mobile-light-full-1..4.webp`, `hybrid-mobile-dark-full-1..4.webp`
  (full 10,799 px page in 3,200 px slices at 780 px wide)
- `hybrid-tablet-light-hero.webp`, `hybrid-tablet-light-full.webp`,
  `hybrid-tablet-dark-hero.webp`, `hybrid-tablet-dark-full.webp` (768×1024)

### Hybrid interaction states

- `hybrid-desktop-light-stage-cinematic.webp` (portrait frame, light)
- `hybrid-desktop-dark-stage-survive.webp` (landscape frame, dark)
- `hybrid-desktop-light-stage-filter.webp` (search "game")
- `hybrid-desktop-light-stage-empty.webp` (empty state, clear action)
- `hybrid-desktop-light-stage-nomedia.webp` (Gas Leak Alert honest state)
- `hybrid-desktop-dark-console.webp` (field console after `github`)
- `hybrid-tablet-light-stage.webp` (three-column tile index)
- `hybrid-mobile-light-stage-index.webp`, `hybrid-mobile-320-light-stage-index.webp`
- `hybrid-mobile-light-stage-cinematic.webp`,
  `hybrid-mobile-dark-stage-canteen.webp`
- `hybrid-mobile-light-menu.webp`

### Real-scrollbar and zoom captures

- Hybrid: `hybrid-real-1440x900-light.webp`, `hybrid-real-768x800-light.webp`,
  `hybrid-real-390x844-light.webp`, `hybrid-real-320x844-light.webp`,
  `hybrid-real-zoom200-light.webp`
- Concept B clipping investigation: `b-real-1440x900-light.webp`,
  `b-real-768x800-light.webp`, `b-real-390x844-light.webp`,
  `b-real-320x844-light.webp`, `b-real-zoom200-light.webp`

### Review board with four concepts

- `review-board-desktop-light.webp`, `review-board-desktop-dark.webp`,
  `review-board-mobile-light.webp`

### Data files

- `capture-report.json` — hybrid frame checks and screenshot index
- `functional-results.json` — 44 hybrid behavior checks
- `audit-results.json` — contrast and target-size audit (1,300 samples)
- `viewport-audit-hybrid.json` — 25 real-scrollbar / zoom runs for the hybrid
- `viewport-audit-showcase.json` — 25 real-scrollbar / zoom runs for Concept B
- `perf-results.json` — local production performance probe

---

## 9. Preview instructions

```powershell
cd "$HOME/portfolio-vercel"
npm run dev -- -p 3100
```

Open:

- Review board: `http://localhost:3100/prototypes`
- Hybrid prototype: `http://localhost:3100/prototypes/hybrid`
- Existing concepts (unchanged): `/prototypes/editorial`, `/prototypes/showcase`,
  `/prototypes/minimal`

Production preview:

```powershell
npm run build
npm run start -- -p 3100
```

### Things to try

- Confirm the hero above the fold at desktop and mobile: name/role, portrait,
  "Explore selected work", "Resume", "Public CV · PDF".
- **Stage:** press `/`, type `game`, `mobile`, `canteen`, or gibberish; use
  ArrowUp/Down/Left/Right, Home, and End; select Cinematic Code Lyrics, Campus
  Canteen, Survive the Random Chaos, and Gas Leak Alert to see portrait,
  landscape, and honest no-media handling; open "Read case study" and
  "Repository".
- **Mobile:** resize to 390 and 320; note the two-column grid at 390 and the
  single-column ruled index below 380; tap a project and watch the plate come
  into view; open Menu, switch theme inside the sheet, press Escape.
- **Theme:** Auto / Light / Dark in the header and inside the mobile menu.
- **Terminal:** run `help`, `contact`, `github`, an unknown word, and `clear`.
- **Copy email:** click once for the "Copied" state.

### Re-running evidence scripts

With the preview server on port 3100:

```powershell
node scripts/hybrid-shots.mjs             # layout matrix + frame checks
node scripts/hybrid-interactions.mjs      # state screenshots + review board
node scripts/hybrid-functional.mjs        # 44 behavior checks
node scripts/prototype-audit.mjs hybrid   # contrast + target sizes
node scripts/prototype-viewport-audit.mjs showcase hybrid  # real scrollbar + zoom audit
node scripts/hybrid-perf.mjs              # production performance probe (run against next start)
```

---

## 10. Known limitations

- Verified in headless Microsoft Edge (Chromium) only; no Firefox, Safari,
  physical phone, screen reader, or real-world INP measurement.
- Browser zoom was modeled as CSS viewport divided by zoom at matching DPR (the
  same convention used in earlier phases), not through physical keyboard zoom
  shortcuts.
- The prototype shares the `/prototypes` font and CSS bundle with Concepts A,
  B, and C, which inflates its cold transfer to about 624–693 KiB. Production
  integration would ship only the hybrid fonts and CSS.
- Performance numbers are single-run local synthetic measurements with a cold
  cache, not Lighthouse scores or field data.
- The hybrid is a homepage prototype; `/projects`, case studies, `/github`,
  `/credentials`, and `/resume` still use the existing Phase D/E design.
- Live GitHub values in screenshots were fetched on 2026-12-23; fallback
  labeling remains intact when the API is unavailable.
- Copy email depends on clipboard permission with the existing mailto fallback.
- `AGENTS.md` has a pre-existing uncommitted `next dev` addition from before
  this pass; it was not modified by this work.

---

## 11. File map (new and changed)

New:

```text
app/prototypes/hybrid/page.tsx
app/prototypes/styles/hybrid.css
components/prototypes/hybrid/hybrid-header.tsx
components/prototypes/hybrid/hybrid-project-stage.tsx
components/prototypes/hybrid/hybrid-terminal.tsx
public/prototypes/hybrid-desktop-light.webp
public/prototypes/hybrid-desktop-dark.webp
scripts/hybrid-shots.mjs
scripts/hybrid-interactions.mjs
scripts/hybrid-functional.mjs
scripts/hybrid-perf.mjs
scripts/prototype-viewport-audit.mjs
docs/PHASE_F1_1_HYBRID.md
docs/evidence/phase-f1-1/ (43 screenshots + 6 JSON files)
```

Changed (review board and shared prototype plumbing only):

```text
app/prototypes/layout.tsx                   imports hybrid.css
app/prototypes/page.tsx                     review board: Concept D added
app/prototypes/styles/index.css             two-column four-card board + hybrid card highlight
components/prototypes/shared/theme-control.tsx  adds "hybrid" variant to union (same behavior)
scripts/prototype-cdp.mjs                   optional PROTO_HIDE_SCROLLBARS=0 for real-scrollbar audits
scripts/prototype-audit.mjs                 optional concept argument; default F.1 behavior unchanged
docs/PROGRESS.md                            F.1.1 status and row
```

Unchanged: `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, every existing
component outside `components/prototypes/**`, content modules, lib, sitemap,
robots, Next config, package manifests, and all Concept A, B, and C pages,
components, and styles.

---

## 12. Approval gate

This pass stops here.

- No concept has been selected on the owner's behalf.
- The production homepage at `/` has not been overwritten.
- Concepts A, B, and C were not modified.
- Phase F.1.1 is complete only as an isolated prototype; Phase F.2, Phase G,
  and Phase H have not started.
- Nothing was pushed, merged, or deployed.

**Decision requested from the owner:** approve `/prototypes/hybrid` as the
direction for production integration, request further changes, or specify a
different direction. No production overwrite or release work will begin until
the owner explicitly approves.
