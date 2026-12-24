# Phase E Evidence — Remaining Pages & Design System Migration

Date: 2026-12-18
Branch: `portfolio-v3` (local)
Baseline: `2c93aed376598492c030fe8dcda1c164fe41bf0e` (`checkpoint/phase-d-projects`)
Scope: `/credentials`, certificate preview dialog, `/github`, `/resume`, 404,
Open Graph image, and removal of V2 compatibility aliases. Nothing pushed,
merged, or deployed.

## Implementation summary

- **Credentials page** uses the shared Signal Blue Geist display hierarchy
  (`03 / Credentials`, `Always learning.`, 18px lede, factual record/redaction
  note). The explorer has a precision toolbar (`search`, clear action with
  focus return, live status count, four category filters with blue filled
  active state and 44px targets) and 12 editorial rows with fixed `640/452`
  certificate frames, sentence-case metadata, full descriptions, verification
  links, and reset/empty state.
- **Certificate preview** replaces the inverted page-background overlay with a
  dedicated semantic `--overlay` token (`rgba(17,20,24,0.72)` light,
  `rgba(0,0,0,0.84)` dark). It uses a solid framed panel, compact header/footer,
  desktop side navigation and mobile footer navigation, readable image
  constraints, Next 16 `preload`, and preserves focus trap, Escape, arrow keys,
  focus restoration, and scroll lock. No modal dependency was added.
- **GitHub dashboard** is a restrained Vercel-inspired dashboard: Geist header,
  tabular account/repository stats (keeping total public vs displayed eligible
  counts distinct), honest freshness row, hairline featured repository list,
  search/language/sort/origin precision toolbar with live count, repository
  rows, language distribution bars, and empty/reset states. The GitHub API
  architecture, normalization, cache/fallback logic, visibility rules, and
  repository links are unchanged.
- **Resume** is a recruiter-friendly editorial page with prominent public CV
  download, preserved verified facts (GPA, scholarship, TOEFL, program,
  projects, experience, credentials), social/email links, and no new factual
  claims.
- **404** includes SiteHeader/SiteFooter, concise explanation, a functional
  return-home action, and four useful destinations. Obsolete rebuild copy was
  removed; HTTP 404 remains.
- **Open Graph** is a fixed dark Signal Blue 1200x630 PNG with full owner name,
  verified role, blue monogram/rule, and no ember-orange styling. Canonical,
  Open Graph, Twitter, and JSON-LD metadata remain.
- **Legacy migration:** removed `--color-ink`, `--color-paper`, `--color-muted`,
  `--color-line`, `--color-line-strong`, `--color-surface`, and unused
  `--ease-editorial` from `app/globals.css`; added `--overlay` and
  `--color-overlay`. No active source references remain for those aliases.
  `font-serif` remains only in the approved homepage hero and About pull quote.
  Credential category labels are sentence case. `DESIGN.md` records the new
  overlay token. Pinned reference provenance and MIT attribution are unchanged.

## Screenshots

Captured with Playwright in headless Edge/Chromium against a local
production-mode server (`VERCEL_ENV=production`). All screenshots are PNG.

### Credentials and dialog

- `before/credentials-{desktop,mobile}-{light,dark}-{viewport,full}.png`
- `after/credentials-{desktop,mobile}-{light,dark}-{viewport,full}.png`
- `before|after/credentials-filter-desktop-light.png`
- `before|after/credentials-empty-desktop-light.png`
- `before/certificate-dialog-desktop-{light,dark}.png`
- `after/certificate-dialog-{desktop,mobile}-{light,dark}.png`

### GitHub

- `before|after/github-{desktop,mobile}-{light,dark}-{viewport,full}.png`
- `before|after/github-search-desktop-{light,dark}.png`
- `before|after/github-empty-desktop-{light,dark}.png`
- `after/github-fallback-desktop-light-full.png` (clean production fixture with
  invalid token; snapshot fallback)

### Resume, 404, Open Graph

- `before|after/resume-{desktop,mobile}-{light,dark}-{viewport,full}.png`
- `before|after/not-found-{desktop,mobile}-{light,dark}-{viewport,full}.png`
- `before/opengraph-image.png`
- `after/opengraph-image.png`

## Direct visual inspection findings

Screenshots were opened and inspected directly in both themes and at desktop
and mobile sizes. Findings fixed during implementation:

- Removed V2 serif headings and uppercase-monospace walls on credentials,
  GitHub, resume, 404, certificate dialog, and explorer empty/result states.
- Replaced the credentials card wall with full-width editorial rows so
  certificate thumbnails remain legible and metadata aligns on a single grid.
- Reworked the dialog from a full-bleed inverted page background into a framed
  solid panel with dedicated overlay, fitting certificate content without
  clipping; mobile navigation moved into the footer so the certificate keeps
  usable width at 390 and 320px.
- Fixed active filter counts losing contrast (`opacity-80` on blue fill);
  counts now use full `--accent-contrast` white (verified by axe and contrast
  samples).
- Removed duplicate borders, inconsistent card backgrounds, and uppercase
  metadata in GitHub featured/explorer/language sections.
- Resume sections use 16px body copy, consistent hairline structure, and a
  clear primary CV download action without skill bars or invented proficiency.
- 404 uses the real global shell and useful links instead of V2 rebuild copy.
- Open Graph uses Signal Blue accents and a clean 1200x630 composition; pixel
  audit found 1,947 blue accent pixels and 0 ember-orange pixels.
- Fallback fixture shows the snapshot warning, snapshot date, and failed
  profile message with no dev-tools overlay after rebuilding in production mode.

## Functional verification (`functional-results.json`)

**122/122 passed, 0 failed** on the final production build.

- 14 sitemap routes 200; sitemap 14 URLs; invalid routes and project slug 404;
  404 has header/footer/main, concise copy, home action, and four useful links.
- Public CV PDF 200, `application/pdf`, 6,905 bytes; six private CV paths 404.
- Credentials: 12 records, four category filters (5/3/4 plus All 12), filter
  and filter+search counts, search, empty state, reset, focus return, active
  states, three safe verification links, dialog open/aria/focus trap/scroll
  lock/image load/arrow navigation/counter/Escape/focus restoration/scroll
  restoration.
- GitHub live page: freshness label, profile link, featured/language sections,
  explorer count/search/language/origin/sort/empty/reset/focus, safe repository
  links, case-study links. No console errors.
- Resume: h1, five section headings, verified facts, PDF link/download attr,
  three social links, email, credentials link.
- Open Graph: 200 image/png, 1200x630, homepage `og:image` and `twitter:card`,
  canonical and `og:url` for credentials/GitHub/resume, homepage Person JSON-LD.
- Themes: System follows emulated OS dark/light; explicit Dark/Light selection
  persists after reload and navigation; one theme-color meta; mobile menu
  dialog, eight links, inert main/footer, scroll lock, Escape, focus return,
  inert removal.
- Shared regression: homepage terminal `help`/`contact`/`clear`, `/projects`
  9 rows and header, Obsidian Agent Bridge case study h1/breadcrumb.

## Fallback fixture (`fallback-results.json`)

A clean production build was created with an invalid GitHub token
(`GITHUB_TOKEN=invalid-token-for-fallback-test`) and served on a temporary
port; both `/api/github` and the prerendered `/github` page returned fallback
state. Results:

- API `source: "fallback"`, snapshot `2026-12-09`, message `GitHub profile
  request failed; showing the latest snapshot.`, 4 displayed of 4 public.
- UI shows `Snapshot · GitHub unavailable`, `Verified snapshot 2026-12-09`,
  the failure message, `4 of 4 repositories`, stat values `4, 4, 1, —`.
- Axe: 0 violations; no horizontal overflow; 0 console errors.
- The fixture was built and stopped separately; production data was not
  changed.

## Accessibility (`axe-results.json`)

- Axe-core 4.14.1, WCAG 2.0/2.1/2.2 A/AA tags.
- **70 runs, 70 zero-violation runs, 0 violations**:
  - 14 sitemap routes x 2 themes x 2 viewports = 56
  - 404 page x 2 themes x 2 viewports = 4
  - certificate dialog open x 2 themes x 2 viewports = 4
  - credentials empty state x 2 themes = 2
  - GitHub empty state x 2 themes = 2
  - mobile navigation open x 2 themes = 2
- Every run: one `<h1>`, one `<main>`, no page-level horizontal overflow, no
  heading-level skips, 0 unexpected console errors. (404 resource 404 responses
  are expected.)
- Automated axe results are not a complete WCAG compliance claim; keyboard,
  focus, zoom, contrast, and visual checks supplement them.

## Contrast (`contrast-results.json`)

- **200 rendered state samples**: 176 text, 24 control borders; **0 failures**.
- Lowest text contrast: **4.95:1** (light `--accent` links, labels, and
  metadata on `--bg`/surface, above 4.5:1 for normal text).
- Lowest control-border contrast: **3.03:1** (dark `--control-border` on dark
  surfaces, above 3:1 for UI boundaries).

## Responsive and zoom (`responsive-results.json`)

- **52 runs total**:
  - 40 standard: `/credentials`, `/github`, `/resume`, 404 x
    320/390/768/1024/1440px x Light/Dark.
  - 8 zoom-200: same four pages x Light/Dark at 720x450 CSS viewport with
    DPR 2 (equivalent to 200% browser zoom on a 1440x900 viewport).
  - 4 certificate-dialog checks at 320/390px x Light/Dark.
- **0 page-level overflow, 0 missing visible h1, 0 dialog viewport problems.**

## Performance comparison (`performance-comparison.json`)

Lighthouse 13.8.0, local production server, headless Edge/Chromium, mobile
emulation, three-run medians (throttling method `simulate`). Raw JSON is in
`lighthouse/`. Environment: Windows desktop, AMD Ryzen 7 7445HS, 16 GB RAM,
RTX 3050 6 GB; builds and Lighthouse runs were sequential; no other project
servers or browser instances were intentionally left running. Background OS
workload was not isolated or measured.

| Surface | Before median (runs) | After median (runs) | Delta |
|---|---|---|---|
| `/credentials` | 100/100/100/100; LCP 759ms; TBT 24ms (36/24/22); CLS 0; 374.7 KiB; JS ~199 KiB | 96/100/100/100; LCP 919ms; TBT 242ms (1353/70/242); CLS 0; 384.8 KiB; JS ~206.2 KiB | +2.7% transfer; first batch had one 1353ms outlier |
| `/credentials` rerun batch | — | **100/100/100/100; LCP 913ms; TBT 77ms (44/122/77); CLS 0; 384.8 KiB** | Combined six-run TBT median ~99.5ms; outlier not reproduced |
| `/github` | 100/100/100/100; LCP 758ms; TBT 43ms (83/38/43); CLS 0; 328.7 KiB; JS ~206 KiB | 99/100/100/100; LCP 790ms; TBT 148ms (158/55/148); CLS 0; 327.8 KiB; JS ~202.6 KiB | -0.3% transfer; JS -3.4 KiB |
| `/resume` | 100/100/100/100; LCP 757ms; TBT 26ms (25/26/38); CLS 0; 323.7 KiB; JS ~199.4 KiB | 100/100/100/100; LCP 908ms; TBT 87ms (49/121/87); CLS 0; 323.0 KiB; JS ~196.5 KiB | -0.2% transfer; JS -2.9 KiB |

### TBT investigation

- Credentials after run 1 recorded 1353ms TBT with multiple large
  `Unattributable` long tasks (524, 299, 297, 205, 194ms) and dropped the
  run's performance score to 75; runs 2 and 3 recorded 70ms and 242ms (perf
  100 and 96). A fresh three-run rerun recorded 44/122/77ms (perf 100/99/100)
  with the same transfer size. The outlier is not attributable to a new
  dependency or chunk: credentials JS transfer increased ~7.2 KiB (199→206.2
  KiB) from the larger migrated client component, while GitHub and resume JS
  transfer decreased ~3.4 KiB and ~2.9 KiB respectively; no new runtime
  dependency was added. GitHub and resume also showed higher LCP/TBT than
  their earlier baselines, consistent with a slower local measurement window,
  but the exact background workload was not instrumented. Carry controlled
  quiet-machine TBT testing into Phase G; do not treat the outlier as proof of
  a bundle regression.
- Raw long-task lists, script bytes, bootup, main-thread totals, and LCP/FCP/SI
  values are included in `performance-comparison.json`.

## Evidence storage audit

Measured immediately before generating this document:

- **Tracked historical evidence:** 579 files, **232.2 MiB** (243,487,736 bytes).
- **Phase E evidence:** 115 files, **21.7 MiB** (screenshots before/after, raw
  Lighthouse JSON, result JSON, README). Combined evidence after Phase E:
  694 files, **253.9 MiB**.
- **Largest historical files:** `phase-5d/fullpage/desktop-home.png` 1.93 MiB,
  `phase-2.1/full-homepage-1440.png` 1.78 MiB, `phase-c/after/desktop-full-dark.png`
  1.67 MiB, `phase-c/after/desktop-full-light.png` 1.67 MiB,
  `phase-c/after/mobile-full-dark.png` 1.37 MiB, `phase-c/after/mobile-full-light.png`
  1.36 MiB, `phase-c/before/desktop-full-dark.png` 1.31 MiB,
  `phase-c/before/desktop-full-light.png` 1.30 MiB.
- **Duplicate byte-identical evidence before Phase E:** 13 hash groups / 26
  files; ~1.0 MiB redundant (for example `phase-4b/github-1440.webp` equals
  `github-fallback.webp`; several `phase-5c` baseline/final screenshots are
  identical). No historical files were deleted or rewritten.
- **Build inclusion:** `.next` contains 656 files (~55 MiB) and no
  `docs/evidence` path; `docs/evidence` is outside `public/` and is not served
  by the Next runtime. It is still present in a full Git clone and affects
  repository size/clone time.
- **Phase H recommendations (not applied):** move historical binaries to a
  separate evidence repository or Git LFS/release assets; convert full-page
  screenshots to WebP/AVIF (likely ~60-80% smaller); keep one representative
  full-page capture per theme/device plus cropped state captures; store
  compact Lighthouse summaries instead of full raw JSON; remove only
  approved duplicate evidence after owner review.

## Known limitations

- `content/github-fallback.ts` is stale: snapshot `2026-12-09` has 4 repos and
  1 star; live `/api/github` on 2026-12-18 reports 6 eligible repos and 2 stars.
  No verified generation workflow exists in the repository, so the snapshot was
  intentionally not edited or invented. Owner should approve a refresh workflow.
- Headless Edge/Chromium only; no Firefox, Safari, physical-device, screen
  reader, or real-world INP measurement.
- 200% zoom used the documented 720x450 CSS/DPR 2 equivalent, not a physical
  display or browser-menu zoom.
- Resume has no pre-existing print stylesheet and no print/PDF generation system
  was added.
- Open Graph uses Arial/Helvetica sans available to Satori as a Geist-inspired
  fallback; no font file or image service was added.
- Local branch only; nothing pushed, merged, or deployed.
