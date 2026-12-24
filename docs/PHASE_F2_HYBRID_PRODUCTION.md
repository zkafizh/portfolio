# Phase F.2: Hybrid Production Integration

- Author: OpenCode (DeepSeek V4.1 Flash)
- Date: 2026-12-23
- Status: Complete locally; awaiting owner approval for Phase G. No push, merge, or deploy.
- Repository: `home:/portfolio-vercel`
- Branch: `portfolio-v3`
- Pre-F.2 baseline / original checkpoint: `01b0c62cb85067d06c169591af1514f6a0b06a90`, tag `checkpoint/phase-f11-hybrid`
- F.2 implementation checkpoint: `checkpoint/phase-f2-hybrid` (annotated tag on the F.2 commit on `portfolio-v3`)
- Production server used for verification: `npm run build` with `VERCEL_ENV=production` + `npm run start -- -p 3100`

Phase F.2 promotes the owner-approved Concept D Hybrid prototype at
`/prototypes/hybrid` into the production Portfolio V3 site at `/` and applies
its visual language to every route and interactive state. Prototype routes,
fonts, CSS, and public review-board assets were removed from the deployable
app while remaining recoverable from Git history and a local archive.

---

## 1. Design system and `DESIGN.md`

`DESIGN.md` was rewritten as the current source of truth for the approved
Hybrid Editorial system. Obsolete Signal Blue direction guidance (Geist-only
display headings, rounded panel/card primitives, blue-black gradient-free
dark theme `#0a0b0c`, Instrument Serif accents, and the old component map) was
removed.

| Token / rule | Final value |
| --- | --- |
| Direction | 55% Editorial Developer / 40% Engineering Showcase / 5% Experimental Minimalism |
| Light paper / ink | `#f7f3ea` / `#1c1914` |
| Dark paper / ink | `#11100d` / `#f2ede2` |
| Secondary paper | `#efe9dc` light / `#181611` dark |
| Signal Blue accent text | `#1d4ed8` light / `#93b4ff` dark |
| Signal Blue fill | `#2563eb`, hover `#1d4ed8` |
| Ink band / console | `#1a1813` (`#17150f` / `#15140f` dark) with bone text and `#98b8ff` accent |
| Display | Newsreader variable normal + italic, Latin subset (the optional `opsz` axis was dropped in production: 119.7 KiB vs 272.3 KiB woff2 for the two Latin files) |
| UI / body | Geist variable Latin |
| Metadata / code | Geist Mono variable Latin |
| Theme key / script | `portfolio-theme` + pre-paint `THEME_INIT_SCRIPT`, `theme-color` `#F7F3EA` / `#11100D` |
| Radii / rules | 2px controls/panels, square media frames, 1px hairline and strong rules |
| Motion | CSS-only; hero line rise 520ms, plate swap 180ms, sheet 200ms; reduced-motion collapses all |

No new runtime dependency was added. `motion` remains declared in
`package.json` but is still unused in app code.

---

## 2. Page-by-page migration report

| Route / state | What changed | Verification |
| --- | --- | --- |
| `/` | Production Hybrid homepage replaces the Phase F Signal Blue composition. Preserves hero copy, portrait, AH mark, section order (Selected work → Currently + field console → Systems ink band → About → Credentials → Open Source → Contact), facts ledger, real GitHub data, and footer. Minor refinements: labels changed to **Web resume** vs **Public CV · PDF**; metadata minimum sizes checked; production header/footer and colophon; prototype link removed. | Fold contract passes at 1440×900, 1366×768, 768×1024, 390×844, 360×780 (work starts at y=523 desktop / y=735 mobile at 390); 9 stage tabs verified; 0 axe violations; desktop height 5,891px, mobile 10,862px |
| Homepage project stage | Production `ProjectStage` client component with `lib/portfolio-data.ts` mapping. Preserved search, `/` shortcut, roving tabindex, ARIA tabs/tabpanel, live count, clear/empty state, no-media state, metrics/evidence/stack/actions, mobile auto-reveal. Raster media now uses `next/image` with responsive `sizes`; SVG diagrams pass through; selected tab copy generalized; no prototype references. | 9/9 tabs map to correct case-study URL and media state; keyboard Arrow/Home/End, empty, clear focus restore, multi-token search; mobile 2-col grid at 390 (62px+ rows), single column <380; 0 horizontal scrollers |
| `/projects` | Rewritten explorer in the Hybrid language: editorial page hero, ruled toolbar with search, sort, live count, eight discipline chips, numbered project rows with real media/honest placeholder, facts ledger, stack, case-study and repository actions, empty/reset state. | 9 rows; search "canteen" → 1; Game filter → 2 with `aria-pressed`; A–Z sort; empty/reset restores focus; 0 axe violations; 0 overflow 320–1920 |
| `/projects/[slug]` (all 9) | Rewritten `CaseStudy` template: breadcrumb, folio/meta, serif title/lede, link actions, hero media or honest placeholder, metrics ledger, sticky project record rail, numbered sections (overview, objectives, implemented, architecture, technical decisions, verification, evidence gallery, limitations), related projects, previous/next pager. Preserved all content, metrics, gallery videos/images, metadata, JSON-LD and canonical URLs. | All 9 routes render 1 h1/main, ≥5 sections, ≥7 record rows, media/placeholder, 2 related cards, 2 pager links, 2 breadcrumbs, canonical; AI Workspace renders metrics/overview/gallery; Gas Leak Alert uses honest placeholder; all 200 |
| `/credentials` | Rewritten page hero, search/category toolbar, 12 editorial records, approved thumbnails, issuer verification links, honest pending labels. | 12 of 12; IBM search → 2; Business & professional filter → 3; empty/reset; 0 axe; contrast pass |
| Certificate dialog | Rebuilt in Hybrid paper/ink with overlay, header, image stage, desktop side arrows, mobile footer arrows, counter, metadata, status/error states. Preserved focus trap, Escape, ArrowLeft/Right, focus restore, scroll lock; mobile panel now auto-heights to the certificate. | Open, image loaded, 1 of 12, ArrowRight/Left, Escape closes, focus returns, scroll unlocked; axe 0 in both themes; mobile width 390 and dark verified |
| `/github` | Rewritten editorial page hero, five-cell stats ledger, freshness badge/disclosure, featured repositories, explorer toolbar (search, language, sort, kind chips), repository rows, language bars, empty/reset. Live/cache/fallback behavior unchanged. | Live API `source=live` at verification; search, Forks empty state, A–Z sort, language bars; featured 3; 0 axe; fallback implementation untouched |
| `/resume` | Rewritten web resume with editorial hero, **Download Public CV (PDF)**, profile links, five numbered sections, skills, selected projects, experience, selected credentials. | 5 sections, 5 selected projects, 6 featured credentials, public CV link, public PDF 200 `application/pdf`; 0 axe |
| `404` | `not-found.tsx` restyled with folio, serif title, home action, four useful links, shared header/footer. | HTTP 404, honest copy, useful links; axe 0 (excluding expected document 404 console entry) |
| Header / mobile sheet / footer | Production `SiteHeader` client component shares route-aware `aria-current`, Auto/Light/Dark, Resume, Menu sheet; `useMenuDialog` handles inert/scroll lock/focus trap/Escape/focus restore. Footer has production colophon and internal links. Prototype links removed. | Theme persistence/live OS change/single meta; menu semantics/inert/trap/theme/Escape; 69/69 functional checks |
| OG image | Regenerated in Hybrid palette: warm near-black `#11100d`, bone text, Signal Blue accents, square monogram. | Route 200, 1200×630 PNG, metadata preserved |
| Shared primitives | `StatusBadge`, `TechList`, `ProjectMedia`, `SectionHeading`, `CopyEmail`, `ThemeSelector`, `IdentityTerminal` migrated to Hybrid classes. Obsolete Phase F sections/header/mobile menu/terminal components removed. | Typecheck/lint/build pass; no stale imports |

All product copy, verified metrics, links, canonical URLs, JSON-LD, sitemap
entries, robots rules, rewrites, and privacy boundaries are preserved. No
fabricated evidence was introduced.

---

## 3. Prototype isolation and archival

| Item | Final state |
| --- | --- |
| `app/prototypes/**` | Removed from the deployable app; `/prototypes` and `/prototypes/*` return HTTP 404 on the production server |
| `components/prototypes/**` | Removed after production equivalents were created in `components/` and `lib/` |
| `public/prototypes/*.webp` | Removed from `public/` (no longer served or bundled) |
| `app/prototypes/styles/*.css` | Removed; only the approved hybrid CSS lives in `app/globals.css` + `app/pages.css` |
| Prototype fonts | Anton and Instrument Serif removed from the app; Newsreader is now loaded in the root layout for production |
| Git recoverability | Concepts A–D, review board, and pre-F.2 app remain at tag `checkpoint/phase-f11-hybrid` (`01b0c62`) and `checkpoint/phase-f-*` history; no history rewritten |
| Local archive | `home:/portfolio-evidence-local/phase-f2/prototype-archive/` contains the prototype app/components source copy and the eight review-board WebP thumbnails |
| Historical evidence | `docs/PHASE_F1_EXPLORATION.md`, `docs/PHASE_F1_1_HYBRID.md`, `docs/evidence/phase-f1/`, `docs/evidence/phase-f1-1/` retained unchanged |
| Access control | Prototypes are excluded from routing, not merely hidden with `noindex`; build output has no prototype pages |

---

## 4. Performance and bundle comparison

### Performance optimizations

- Removed all prototype CSS and fonts from the runtime: only Hybrid CSS and
  Newsreader/Geist/Geist Mono ship. CSS import is now plain custom CSS (no
  Tailwind `@import`); total CSS transfer is 13.7 KiB local probe. The
  Tailwind/PostCSS dev dependencies remain declared but are not in the
  stylesheet pipeline output for this app.
- Newsreader `opsz` axis dropped: Latin italic + normal woff2 dropped from
  272.3 KiB to 119.7 KiB (-56%). Total fonts loaded at runtime are 172.1 KiB
  (Newsreader 119.8 + Geist 28.9 + Geist Mono 22.9 in transfer accounting),
  all Latin subsets; extra unicode-range files are not requested.
- Header/footer Next `Link` prefetch disabled, removing ~21 KiB of initial RSC
  prefetch traffic (homepage mobile local probe was 398.8 KiB with prefetch;
  final value below).
- Stage raster screenshots use `next/image` responsive `sizes`; hero portrait
  and case-study hero preload; other images lazy; videos `preload="none"`.
- Removed unused Phase F section components, old header/mobile menu, old
  terminal, prototype assets, and duplicated theme-control implementation.
- Kept CSS transform-only motion and reduced-motion handling; no new runtime
  dependency.

### Local production probe (cold cache, 3-run medians)

Measurement: local `next start`, Edge CDP, cache disabled, PerformanceObserver
for LCP/CLS/long tasks, `PerformanceResourceTiming.transferSize`. Synthetic
local numbers; not Lighthouse or field data.

| Surface | Viewport | LCP | CLS | Long-task total | Transfer | JS (script+link) | CSS | Fonts | Images |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home `/` | 1440×900 | 132ms | 0 | 56ms | 385.2 KiB | 163.8 KiB | 13.7 KiB | 172.1 KiB | 4.8 KiB |
| Home `/` | 390×844 | 116ms | 0 | 0ms | 385.2 KiB | 163.8 KiB | 13.7 KiB | 172.1 KiB | 4.8 KiB |
| Projects `/projects` | 1440×900 | 96ms | 0 | 0ms | 414.8 KiB | 166.5 KiB | 13.7 KiB | 172.1 KiB | 34.6 KiB |
| Projects `/projects` | 390×844 | 68ms | 0 | 0ms | 383.2 KiB | 166.5 KiB | 13.7 KiB | 172.1 KiB | 11.3 KiB |
| OAB case study | 1440×900 | 88ms | 0 | 0ms | 521.8 KiB | 184.7 KiB | 13.7 KiB | 172.1 KiB | 117.5 KiB |
| OAB case study | 390×844 | 80ms | 0 | 0ms | 521.8 KiB | 184.7 KiB | 13.7 KiB | 172.1 KiB | 117.5 KiB |
| AI Workspace | 1440×900 | 76ms | 0 | 0ms | 403.5 KiB | 184.7 KiB | 13.7 KiB | 172.1 KiB | 1.3 KiB |
| AI Workspace | 390×844 | 72ms | 0 | 0ms | 403.5 KiB | 184.7 KiB | 13.7 KiB | 172.1 KiB | 1.3 KiB |
| Credentials | 1440×900 | 76ms | 0 | 0ms | 383.3 KiB | 154.5 KiB | 13.7 KiB | 172.1 KiB | 31.4 KiB |
| Credentials | 390×844 | 72ms | 0 | 0ms | 392.7 KiB | 154.5 KiB | 13.7 KiB | 172.1 KiB | 40.8 KiB |
| GitHub | 1440×900 | 84ms | 0 | 0ms | 383.7 KiB | 164.3 KiB | 13.7 KiB | 172.1 KiB | 0 KiB |
| GitHub | 390×844 | 88ms | 0 | 0ms | 367.5 KiB | 164.3 KiB | 13.7 KiB | 172.1 KiB | 0 KiB |
| Resume | 1440×900 | 68ms | 0 | 0ms | 341.2 KiB | 145.6 KiB | 13.7 KiB | 172.1 KiB | 0 KiB |
| Resume | 390×844 | 68ms | 0 | 0ms | 341.2 KiB | 145.6 KiB | 13.7 KiB | 172.1 KiB | 0 KiB |

Comparison anchors from Phase F.1.1 prototype (all concepts loaded together):
Hybrid prototype cold transfer was 692.8 KiB desktop / 623.8 KiB mobile with
367.3 KiB fonts and 38.8 KiB CSS. The production build removes Anton,
Instrument Serif, prototype CSS, unused routes, prototype JS, and the extra
font axis; see final values above.

### Lighthouse (local production, 3-run mobile medians + desktop runs)

Lighthouse CLI 13.8.0 via cached npx, headless Edge, `VERCEL_ENV=production`
build, local `next start`. Mobile uses Lighthouse default mobile emulation and
simulated throttling; desktop uses `--preset=desktop`. **Mobile: 3-run
medians per surface (21 runs). Desktop: 1 run per surface (7 runs).** Raw
Lighthouse JSON stays in the local evidence archive; compact results are in
`docs/evidence/phase-f2/lighthouse-results.json`.

| Surface | Mode | Perf | A11y | Best Practices | SEO | LCP | TBT | CLS | Transfer | JS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | mobile | 100 | 100 | 100 | 100 | 909ms | 89ms | 0 | 387.4 KiB | 164.8 KiB |
| Projects | mobile | 100 | 100 | 100 | 100 | 759ms | 21ms | 0 | 404.7 KiB | 167.3 KiB |
| OAB case study | mobile | 100 | 100 | 100 | 100 | 906ms | 51ms | 0 | 524.2 KiB | 185.7 KiB |
| AI Workspace | mobile | 100 | 100 | 100 | 100 | 907ms | 21ms | 0 | 405.9 KiB | 185.7 KiB |
| Credentials | mobile | 100 | 100 | 100 | 100 | 1282ms | 22ms | 0 | 422.2 KiB | 155.4 KiB |
| GitHub | mobile | 100 | 100 | 100 | 100 | 756ms | 24ms | 0 | 369.4 KiB | 165.2 KiB |
| Resume | mobile | 100 | 100 | 100 | 100 | 758ms | 54ms | 0 | 342.8 KiB | 146.4 KiB |

Home mobile individual runs: Perf 100/100/99, TBT 89/40/126ms, LCP
909/958/908ms, CLS 0, transfer 387.4 KiB each. Credentials mobile LCP
improved from ~2.3s to stable 1282ms by making the first sorted credential
thumbnail eager/preloaded and serving that pre-sized WebP directly while the
remaining thumbnails stay lazy and optimizer-served.

| Surface | Mode | Perf | A11y | Best Practices | SEO | LCP | TBT | CLS | Transfer |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | desktop | 100 | 100 | 100 | 100 | 287ms | 0ms | 0 | 388.8 KiB |
| Projects | desktop | 100 | 100 | 100 | 100 | 481ms | 0ms | 0 | 446.5 KiB |
| OAB case study | desktop | 100 | 100 | 100 | 100 | 246ms | 0ms | 0 | 524.2 KiB |
| AI Workspace | desktop | 100 | 100 | 100 | 100 | 246ms | 0ms | 0 | 405.9 KiB |
| Credentials | desktop | 100 | 100 | 100 | 100 | 207ms | 0ms | 0 | 413.8 KiB |
| GitHub | desktop | 100 | 100 | 100 | 100 | 206ms | 0ms | 0 | 386.1 KiB |
| Resume | desktop | 100 | 100 | 100 | 100 | 206ms | 0ms | 0 | 342.8 KiB |

All Lighthouse targets pass: Performance 99–100 (median 100), Accessibility
100, Best Practices 100, SEO 100, mobile LCP ≤1.28s (target ≤2.0s), CLS 0
(target ≤0.02), mobile median TBT ≤89ms (target ≤200ms), homepage mobile
transfer 387.4 KiB (target ≤400 KiB). Desktop TBT 0ms and CLS 0 across all
seven surfaces.

Baseline Phase F mobile Lighthouse medians (2026-12-18, same machine/tool):
Home 100/100/100/100, LCP 908ms, TBT 23ms, CLS 0, 307.3 KiB; Projects
313.3 KiB; OAB 413.2 KiB; AI Workspace 295.0 KiB; Credentials 338.1 KiB;
GitHub 294.0 KiB; Resume 289.8 KiB. The Hybrid direction intentionally adds
Newsreader fonts (+89.8 KiB over Phase F's 82.3 KiB) and richer editorial
metadata/search surfaces, raising mobile transfer by 53–111 KiB per route
(+18% to +38%) while keeping every route under the Lighthouse target,
eliminating the external `motion` runtime dependency from app code (already
removed in Phase F), and cutting JavaScript versus Phase F on Credentials,
GitHub, and Resume by 3–16 KiB. No target exception is required.

Compared with the F.1.1 Hybrid prototype (all four concepts' fonts/CSS loaded
together, local production probe): desktop transfer 692.8 → 385.2 KiB
(-44.4%), mobile 623.8 → 385.2 KiB (-38.3%), fonts 367.3 → 172.1 KiB
(-53.1%), CSS 38.8 → 13.7 KiB (-64.7%).

---

## 5. Functional, accessibility, and responsive verification

### Build and code quality

- `npm run lint`: pass, 0 errors, 0 warnings.
- `npm run typecheck`: pass.
- `npm run build` (`VERCEL_ENV=production`): pass, 20 static/app routes
  including 9 case studies, no prototype routes.
- Production server smoke: all 14 sitemap routes 200; invalid routes 404;
  public CV 200 `application/pdf`; 6 private CV paths 404; `/prototypes` and
  `/prototypes/hybrid` 404.

### Functional regression (`functional-results.json`)

**69/69 checks passed** on the production build, covering:

- Above-the-fold hero contract at 1440×900, 1366×768, 768×1024, 390×844,
  360×780.
- Theme switch, persistence, system light/dark live change, single
  `theme-color` meta; mobile sheet theme switch.
- Terminal help/contact/github/unknown/clear; copy email pointer interaction.
- Stage `/` shortcut, search, multi-token search, empty/clear focus restore,
  Arrow/Home/End roving focus, all 9 project links/media states, Gas Leak
  Alert honest no-media, mobile 2-col grid/tap, zero overflow/scrollers.
- Mobile menu dialog semantics, focus inside, inert main/footer, link count,
  theme buttons, Escape/focus/inert/scroll restoration.
- Reduced-motion collapse and visibility.
- Projects explorer 9 rows, search, Game filter, A–Z sort, empty/reset focus.
- All 9 case studies template, record, related, pager, breadcrumb, canonical,
  AI Workspace metrics/overview/gallery, Gas Leak placeholder.
- Credentials 12 records, search, category filter, empty/reset, dialog
  open/image/count/focus/trap/Arrow/escape/focus restore.
- GitHub live data, featured, language bars, search, kind filter/empty, sort,
  API source. Controlled fallback fixture (`fallback-results.json`): a
  production build and server with an invalid `GITHUB_TOKEN` env value returned
  API `source=fallback`, snapshot `2026-12-09`, 4 repositories; `/github`
  showed the Snapshot badge/freshness message and `/` used the fallback label.
- Resume sections/projects/credentials/CV; 404 copy; SEO metadata/OG/JSON-LD;
  robots/sitemap; prototype 404; public CV 200; all private CV 404; privacy
  strings; 14 internal routes 200; no console errors in interaction flow.

### Accessibility (`audit-results.json`)

- **67 axe-core runs** across 15 routes × Light/Dark × desktop/mobile, plus
  certificate dialog ×2, mobile menu ×2, and 3 explorer empty states:
  **0 violations, 0 overflow, 0 heading/landmark issues, 0 unexpected console
  errors** (expected document 404 console entry excluded).
- **5,042 rendered text samples**, **0 contrast failures** (light desktop +
  dark mobile per route plus dialog/mobile menu both themes).
- **0 target-size issues** under the audit rule (interactive controls ≥44px;
  non-inline links ≥24px; inline paragraph links use the WCAG 2.2 inline
  exception).
- Reduced motion verified: entrance animations collapse to 0.01ms, content
  visible, no overflow. Manual keyboard/reduced-motion checks complement
  automated results; this is not a claim of full WCAG compliance without a
  screen-reader and cross-browser audit.

### Responsive, real-scrollbar, and zoom verification

- Capture sweep (`capture-report.json`): 240 checks = 15 routes × 8 widths
  (320, 360, 390, 768, 1024, 1280, 1440, 1920) × Light/Dark. Result: **0 page
  overflow, 0 body overflow, 0 elements beyond viewport, 0 horizontal
  scrollers, 0 unexpected console errors, 1 h1 and 1 main on every route**
  (only expected document 404 console entry on not-found). Screenshots
  captured for every route in desktop light/dark and mobile light/dark; full
  mobile homepage slices and interactive states included.
- Real-scrollbar and zoom audit (`viewport-audit.json`): **336 runs**, edge
  launched without `--hide-scrollbars`: 15 routes × 14 widths (320–1920)
  light, 15 routes × 6 widths dark, and 6 zoom configurations (125/150/175/200%
  on 1440×900 and 150/200% on 1366×768) on six key routes. **0 page/body
  overflow, 0 elements beyond viewport, 0 horizontal scrollers, 0 clipped
  text, 1 h1/main each** on all runs. One intentional ellipsis on the
  homepage credential-plate captions was found in the first pass and fixed by
  allowing captions to wrap; the final rerun is 0 issues.
- 200% zoom is modelled as CSS viewport = window / zoom at matching DPR (same
  convention as prior phases), not physical keyboard zoom.

### Privacy verification

- Public CV only: `/cv/Muhammad-Azka-Hafizh-CV-Public.pdf` 200
  `application/pdf`; private paths `CV.pdf`, `CV-ATS.pdf`, `CV-Modern.pdf`,
  `CV-Private.pdf`, `CV-ATS.docx`, and `local-deliverables/CV/...` all 404.
- Public HTML contains no phone number, no credential-store filenames, and no
  private CV references.
- No credential store (`.env.local`, DSH/OMP/OpenCode auth/config) was read,
  modified, or committed. Prototype routes return 404; no private session data
  is included in the evidence.

---

## 6. Files changed

Main implementation (modified):

- `app/page.tsx` — production Hybrid homepage.
- `app/layout.tsx` — Newsreader/Geist/Geist Mono fonts, theme script, CSS
  imports, `body.ph-root`.
- `app/globals.css` — Hybrid design system/base/home styles; removed old Signal
  Blue Tailwind theme tokens/aliases.
- `app/pages.css` — new shared page/explorer/dialog/case-study/GitHub/resume/404
  styles.
- `app/projects/page.tsx`, `app/credentials/page.tsx`, `app/github/page.tsx`,
  `app/resume/page.tsx`, `app/not-found.tsx`, `app/opengraph-image.tsx` —
  migrated pages/metadata/OG.
- `components/case-study.tsx`, `certificate-preview.tsx`,
  `credential-explorer.tsx`, `github-explorer.tsx`, `project-explorer.tsx`,
  `project-media.tsx`, `copy-email.tsx`, `section-heading.tsx`,
  `site-footer.tsx`, `site-header.tsx`, `status-badge.tsx`, `tech-list.tsx`,
  `theme-selector.tsx` — migrated/rebuilt shared components.
- `lib/theme.ts` — Hybrid theme-color values.
- `DESIGN.md` — rewritten for Hybrid Editorial.
- `docs/PROGRESS.md` — Phase F.2 row/status/verification (updated in this pass).
- `scripts/prototype-cdp.mjs` — optional `PROTO_SETTLE_MS` override for faster
  audits, default unchanged at 850ms.

Main implementation (new):

- `components/project-stage.tsx` — productionized editorial project stage.
- `components/identity-terminal.tsx` — production field-console terminal.
- `lib/portfolio-data.ts` — verified stage data mapping.
- `lib/use-menu-dialog.ts` — production modal sheet behavior.
- `app/pages.css`.

Removed (recoverable via tag `checkpoint/phase-f11-hybrid` and local archive):

- `app/prototypes/**`, `components/prototypes/**`, `public/prototypes/**`.
- Obsolete Phase F components `components/sections/**`,
  `components/hero-terminal.tsx`, `components/identity-strip.tsx`,
  `components/mobile-menu.tsx`, `components/nav-link.tsx`,
  `lib/navigation.ts`.

Verification scripts (new): `scripts/f2-shots.mjs`,
`scripts/f2-functional.mjs`, `scripts/f2-audit.mjs`,
`scripts/f2-viewport.mjs`, `scripts/f2-perf.mjs`,
`scripts/f2-lighthouse.mjs`.

Evidence added: `docs/evidence/phase-f2/` (compact JSON summaries,
representative WebP screenshots, README). Raw PNG captures, full raw
Lighthouse JSON, and the prototype source/thumbnail archive stay outside Git
at `home:/portfolio-evidence-local/phase-f2/`.

Not modified/committed: pre-existing uncommitted `AGENTS.md` next-dev rules
block and `next-env.d.ts` generated diff were left untouched and excluded from
the F.2 commit; an incidental `package.json` dev-script edit that appeared
during the session was reverted to HEAD.

---

## 7. Prototype archive status

- Source archive: `home:/portfolio-evidence-local/phase-f2/prototype-archive/code/`
  (`app-prototypes/` and `components-prototypes/` copies).
- Screenshot archive: eight review-board thumbnails at
  `...\prototype-archive/*.webp`; full F.1/F.1.1 evidence remains in
  `docs/evidence/phase-f1/` and `docs/evidence/phase-f1-1/`.
- Git checkpoint: `checkpoint/phase-f11-hybrid` points at `01b0c62` (F.1.1
  commit) with earlier concept history at `af48acf`.
- No prototype route exists in the final build.

---

## 8. Known limitations

- Verified in headless Microsoft Edge (Chromium) only; no Firefox, Safari,
  physical phone, screen reader, or real-world INP measurement.
- Browser zoom is modelled as CSS viewport divided by zoom factor at matching
  DPR, not physical browser zoom shortcuts.
- Performance probes are local synthetic measurements on a shared workstation;
  Lighthouse mobile TBT can vary between runs. GitHub live values in
  screenshots reflect the fetch time (2026-12-23).
- Newsreader's `opsz` axis was dropped to keep the mobile transfer budget;
  family, weights, italics, and optical-sizing fallback remain.
- Lighthouse desktop verification uses one run per surface while mobile uses
  three-run medians; report the exact run counts in results.
- The GitHub fallback snapshot remains the inherited `2026-12-09` fixture; no
  snapshot data was invented or regenerated in F.2.
- `motion` remains in `package.json` (unused); removing declared dependencies
  is deferred to an approved cleanup phase. Tailwind/PostCSS dev dependencies
  remain declared but are no longer imported.
- `AGENTS.md` still contains the pre-existing uncommitted `next dev` block and
  its old "Signal Blue" wording; it was intentionally not committed/reverted
  in this pass. `DESIGN.md` is the current design source of truth.
- Copy email uses clipboard API with mailto fallback; permissions may differ
  by browser.

---

## 9. Checkpoint and rollback

- F.2 commit: the commit tagged `checkpoint/phase-f2-hybrid` on
  `portfolio-v3` (`git rev-parse checkpoint/phase-f2-hybrid^{commit}`).
- New tag: `checkpoint/phase-f2-hybrid` pointing at the F.2 commit.
- Pre-F.2 checkpoint: `checkpoint/phase-f11-hybrid` (`01b0c62`); original
  Phase F checkpoint: `checkpoint/phase-f-polish` (`31dfccd`).
- Roll back safely without rewriting history:

  ```powershell
  # Inspect state first
  git status --short
  git log --oneline -3

  # Return to the pre-F.2 working tree (keeps F.2 in history/tag)
  git switch --detach checkpoint/phase-f11-hybrid

  # Or, to keep working on a branch that reverts F.2
  git switch portfolio-v3
  git revert <F.2 commit hash>
  ```

  Do not force-reset a dirty tree; the pre-existing uncommitted `AGENTS.md`
  and `next-env.d.ts` changes are separate from F.2.

- Nothing was pushed, merged, or deployed; `main` is untouched at `2f9ede5`.

---

## 10. Phase G readiness

Phase F.2 is ready for owner review. The production build passes lint,
typecheck, build, 69/69 functional checks, 67/67 axe runs with zero violations,
5,042 rendered contrast samples with zero failures, 240 responsive checks with
zero overflow, the real-scrollbar/zoom audit, and the Lighthouse/local
performance runs summarized above. No Phase G or H work was started; await
explicit owner approval before Phase G.
