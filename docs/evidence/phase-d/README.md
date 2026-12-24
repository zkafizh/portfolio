# Phase D Evidence — Projects Explorer & Case Studies

Date: 2026-12-18
Branch: `portfolio-v3` (local)
Baseline: `73a80addcc6b193f583dafb29579be6f9d49129f` (`checkpoint/phase-c-homepage`)
Scope: `/projects`, all nine `/projects/[slug]` case studies, the shared case-study
template, `ProjectMedia`, and `ProjectExplorer`. Nothing pushed, merged, or
deployed.

## Implementation summary

- `/projects` header uses the Signal Blue Geist display hierarchy with a
  sentence-case intro and restored single hairline boundary into the explorer.
- Explorer toolbar groups search, sort, live result count, and eight discipline
  filters with 44px controls, clear labels, blue active state, and a consistent
  focus ring. Mobile groups sort and live count on one row. Search clear and
  empty-state reset return focus to the search field.
- Project rows preserve all nine projects, order, links, visibility, metadata,
  and search/filter/sort behavior. Media uses intrinsic aspect ratios with
  portrait frames constrained to 260px (240px mobile) so no screenshots or
  diagrams are cropped or letterboxed.
- Shared case-study template adds Home / All projects / current breadcrumb,
  Geist display title, real hero media or honest placeholder, optional metrics,
  optional Overview sections (AI Agent Workspace), numbered content sections,
  sticky desktop metadata rail, content-first mobile DOM order, related
  projects, and flat previous/next navigation.
- Existing case-study data is rendered without additions: AI Agent Workspace's
  `metrics` and `sections` were previously unrendered and now appear; gallery
  items identical to the hero media are shown once in the hero rather than
  duplicated.
- Gallery layout is orientation-aware: landscape pairs stay two-up, wide
  single/odd items span the row, and portrait/square items are centered at
  readable widths. Videos keep `controls`, `preload="none"`, poster, poster
  alt, and native dimensions.
- `ProjectMedia` adds `fit`, `aspect`, `intrinsicAspect`, `showCaption`, and
  `preload`; `priority` was removed in favor of Next 16's `preload` API.
  Existing homepage callers use the same defaults and remain unchanged.
- No content schemas, substantive copy, assets, routes, metadata, JSON-LD,
  sitemap/robots logic, CV privacy handling, GitHub architecture, or runtime
  dependencies changed. No new uses of V2 compatibility aliases were added.

## Screenshots

All screenshots are PNG captured with Playwright in Edge/Chromium using a local
production-mode server (`VERCEL_ENV=production`). Before captures were taken at
`73a80ad`; after captures reflect the final implementation. Lazy media was
scrolled into view before full-page captures.

### /projects

- `before/projects-desktop-{light,dark}-viewport.png`
- `before/projects-desktop-{light,dark}-full.png`
- `before/projects-mobile-{light,dark}-viewport.png`
- `before/projects-mobile-{light,dark}-full.png`
- `before/projects-active-filter-desktop-light.png`
- `before/projects-search-desktop-light.png`
- `before/projects-empty-desktop-light.png`
- `after/projects-desktop-{light,dark}-viewport.png`
- `after/projects-desktop-{light,dark}-full.png`
- `after/projects-mobile-{light,dark}-viewport.png`
- `after/projects-mobile-{light,dark}-full.png`
- `after/projects-active-filter-desktop-light.png`
- `after/projects-search-desktop-light.png`
- `after/projects-empty-desktop-light.png`

### Nine case studies

Every slug has desktop/mobile, light/dark full-page captures:

- `before/case-{slug}-{desktop,mobile}-{light,dark}.png`
- `after/case-{slug}-{desktop,mobile}-{light,dark}.png`

Slugs: `obsidian-agent-bridge`, `survive-the-random-chaos`,
`cinematic-code-lyrics`, `motion-graphics-agent-skill`, `ppm-printing-service`,
`campus-canteen`, `ai-agent-workspace`, `coin-collector`, `gas-leak-alert`.

Representative after captures:

- `after/case-{slug}-desktop-light-viewport.png` for all nine case studies
- `after/case-oab-architecture-desktop-light.png`
- `after/case-oab-evidence-desktop-light.png`
- `after/case-oab-testing-desktop-light.png`
- `after/case-oab-related-desktop-light.png`
- `after/case-oab-pagination-desktop-light.png`
- `after/case-cinematic-portrait-desktop-light.png`
- `after/case-survive-gallery-desktop-light.png`
- `after/case-ppm-gallery-desktop-light.png`
- `after/case-ai-workspace-sections-desktop-light.png`
- `after/case-gas-empty-media-desktop-light.png`

## Visual inspection findings

Screenshots were inspected directly in both themes and at desktop/mobile sizes.
Defects found and fixed before final verification:

- V2 serif titles and uppercase monospace labels were replaced with Geist
  display/UI hierarchy and sentence-case labels; mono is limited to indexes,
  years, stack values, commands, and technical metadata.
- Explorer thumbnails were cropped or letterboxed for portrait/diagram assets.
  Intrinsic aspect frames and portrait max-widths now show the full asset.
- Duplicate hairline between the page intro and explorer toolbar removed.
- Input/select double focus border removed; the global Signal Blue focus ring
  remains.
- Results label alignment on desktop and stacked Sort/Results on mobile were
  reorganized into a single precision toolbar.
- Asymmetric gallery rows (wide video beside a half-width diagram, lone final
  portrait) were fixed with orientation-aware spans and centered portrait
  frames.
- AI Agent Workspace's existing metrics and Overview sections now render.
- Duplicate hero/gallery diagram removed from the gallery (the asset remains
  visible in the hero).
- Case-study prose was raised from 15px to 16px; test evidence remains a
  responsive definition list rather than introducing horizontal-scroll tables.
- Sticky metadata rail was verified to stay below the 72px header, fit within
  the 900px viewport, and never overlap the 8-column content column.

## Automated verification

### Functional (`functional-results.json`)

**454 checks, 454 passed, 0 failed** on the final build.

- 14 sitemap routes return 200; sitemap lists all 14 paths; three invalid
  routes/slugs return 404.
- Public CV PDF is 200 `application/pdf`; six private/local CV paths return 404.
- `/api/github` returns normalized live data with 6 displayed repositories.
- `/projects`: 9 projects, 9-row order, 8 discipline filters, 3 sort options,
  live result count, search (`android`, `sqlite`, `remotion`), filter+search
  combinations, sort name/newest/featured, empty state, reset, focus return,
  `aria-pressed`, and live status semantics all pass.
- All nine case studies: h1, breadcrumb, metadata rail, all base sections,
  optional overview/metrics/evidence presence, hero and gallery media loads,
  video controls/preload/poster/dimensions, project/rail links, related
  projects, previous/next hrefs, canonical URLs, Open Graph title, and
  CreativeWork JSON-LD all pass.
- Internal links, external project links, and every referenced media asset
  resolve; no broken assets.
- Homepage smoke: terminal `help`, `contact`, `clear`; six evidence
  disclosures; copy-email button; primary nav active state.
- Themes: Light/Dark/System selection, persistence after reload and navigation,
  OS preference changes in System mode, one `theme-color` meta, and expected
  color values pass.
- Mobile menu: trigger, dialog, 8 links, inert main/footer, body scroll lock,
  focus containment, Escape close, focus return, inert removal pass; mobile
  case-study metadata appears before objectives in DOM/reading order.
- No console errors, page errors, or hydration warnings.

### Accessibility (`axe-results.json`)

- Axe-core 4.14.1 with WCAG 2.0/2.1/2.2 A/AA tags.
- **44 runs** (home, `/projects`, all nine case studies × Light/Dark ×
  1440×900/390×844): **0 violations**, 0 page-level overflow, 1 `<h1>` and
  1 `<main>` per page, 0 console errors.
- Automated results are not a claim of complete WCAG compliance; manual
  keyboard, focus, zoom, and visual checks supplement them.

### Rendered contrast (`contrast-results.json`)

- **94 rendered state samples** across Light and Dark (explorer controls,
  filters active/inactive, metadata, buttons, links, headings, body, case-study
  rail, architecture chips, testing rows, captions, related/pagination, metrics,
  overview, focus ring, and control borders): **0 failures**.
- Lowest text contrast: **4.95:1** (12px project index in `--accent` on light
  `--bg`), above 4.5:1.
- Lowest non-text boundary contrast: **3.03:1** (dark search input border),
  above 3:1.

### Responsive and zoom (`responsive-results.json`)

- **100 combinations** (`/projects` + 9 case studies × 320/390/768/1024/1440 ×
  Light/Dark): **0 page-level horizontal overflow**, 0 missing visible h1.
- **8 zoom checks** at 720×450 CSS viewport with DPR 2 (equivalent to 200%
  browser zoom on 1440×900) across `/projects`, AI Agent Workspace, Obsidian
  Agent Bridge, and PPM Printing Service in both themes: **0 overflow**, h1
  visible, no overflowing elements.

## Performance comparison

Lighthouse 13.8.0, local production-mode server, Edge headless, mobile
emulation; three-run medians. Raw runs are in `lighthouse/` and the structured
summary is `performance-comparison.json`. Provided Phase B Projects baseline is
included alongside the fresh pre-change Phase D baseline measured on the same
machine.

| Surface | Baseline | After median | Result |
|---|---|---|---|
| `/projects` (Phase B provided) | 100 / 100 / 100 / 100; LCP 0.9s; TBT 20ms; CLS 0; 371 KiB | **100 / 100 / 100 / 100; LCP 918ms; TBT 87ms; CLS 0; 351.9 KiB** | Perf/A11y/BP/SEO targets met; transfer -5.1% vs provided Phase B |
| `/projects` (fresh before, `73a80ad`) | 100 / 100 / 100 / 100; LCP 908ms; TBT 89ms; CLS 0; 350.6 KiB | 100 / 100 / 100 / 100; LCP 918ms; TBT 87ms; CLS 0; 351.9 KiB | +0.4% transfer; no regression |
| AI Agent Workspace (text/overview/metrics) | 100 / 100 / 100 / 100; LCP 908ms; TBT 69ms; CLS 0; 331.6 KiB | **99 / 100 / 100 / 100; LCP 1064ms; TBT 114ms; CLS 0; 333.9 KiB** | +0.7% transfer; all targets |
| PPM Printing Service (image-heavy gallery) | 100 / 100 / 100 / 100; LCP 1133ms; TBT 31ms; CLS 0; 340.5 KiB | **99 / 100 / 100 / 100; LCP 1136ms; TBT 102ms; CLS 0; 342.2 KiB** | +0.5% transfer; all targets |
| Obsidian Agent Bridge (video + diagram) | 100 / 100 / 100 / 100; LCP 1057ms; TBT 32ms; CLS 0; 450.5 KiB | **98 / 100 / 100 / 100; LCP 1067ms; TBT 163ms; CLS 0; 452.1 KiB** | +0.4% transfer; first batch TBT variance investigated below |
| Homepage regression | Phase C: 100 / 100 / 100 / 100; LCP 0.9s; TBT 40ms; 344 KiB | **99 / 100 / 100 / 100; LCP 966ms; TBT 104ms; CLS 0; 344.4 KiB** | +0.1% transfer; shared media unchanged |

**TBT investigation:** OAB's first post-change 3-run batch had median TBT
163ms (runs 163/138/194) versus 32ms before; a repeat 3-run batch measured
121ms (runs 121/219/120), performance 99. Homepage TBT also shifted upward
(40ms Phase C -> 104ms) while transfer changed <0.1%, and the OAB JS payload
changed by only ~600 bytes (203,454 vs 202,854 bytes). Main-thread time varied
run-to-run on all surfaces, including unchanged homepage code, so this is
recorded as local measurement variance/CPU contention rather than a verified
bundle regression. All medians remain within the TBT <=200ms target; Phase G
should re-measure on a quiet machine.

## Known limitations

- Browser testing ran in headless Edge/Chromium only; no Firefox, Safari,
  physical-device, screen-reader, or real-world INP measurements.
- 200% zoom used the documented 720×450 CSS viewport at DPR 2 equivalent, not a
  physical display zoom or browser menu zoom.
- Lighthouse TBT showed material local run-to-run variance across both changed
  and unchanged pages (see investigation note).
- Credentials, GitHub dashboard, resume, 404, and OG image remain Phase E
  scope; V2 compatibility aliases in `app/globals.css` are retained for those
  pages.
- External link checks resolve from this local environment; GitHub link targets
  can change outside this repository.
- Local branch `portfolio-v3` has not been pushed or deployed; `main` and
  production remain unchanged.
