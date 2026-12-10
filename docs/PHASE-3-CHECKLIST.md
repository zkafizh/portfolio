# Phase 3 recovery checklist

Recovered 2026-12-09 from `portfolio-v2` at `90408f2` (Phase 2.1). Working tree was clean; no Phase 3 files had landed.

## 3A — Project explorer and search/filter

- [x] Add `/projects` route with verified project content.
- [x] Add search by title, summary, stack, discipline, role, and year.
- [x] Add discipline filters: All, Web, Mobile, AI & automation, Game, Creative coding, IoT, Academic.
- [x] Add sort: Featured, Newest, Name A–Z.
- [x] Add announced result count, pressed filter state, clear search, and reset empty state.
- [x] Link the homepage selected work to the archive.
- [x] Make primary navigation route-safe.
- [x] Verify typecheck, lint, build, and browser behaviour.

### 3A verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run build` | Pass; `/projects` prerendered static |
| Browser matrix | 19/19 pass: search, clear, AI filter, name sort, empty state, reset |
| Keyboard | Skip link first; search, sort, and filter buttons reachable |
| Responsive | No horizontal overflow at 320, 390, 768, 1024, 1440 px |
| Console | 0 errors on `/` and `/projects` |
| Evidence | `docs/evidence/phase-3a/projects-1440.png`, `projects-390.png`, `homepage-1440.png` |

Deferred to 3B: detail routes, explorer-to-detail links, and case-study bodies.

## 3B — Project detail pages and case studies

- [x] Add `/projects/[slug]` route, static params, metadata, and invalid-slug 404 handling.
- [x] Add a reusable typed case-study template with objectives, role, stack, features, architecture, challenges, verification, evidence, limitations, links, related projects, and previous/next navigation.
- [x] Populate all eight approved projects from the project inventory and source evidence.
- [x] Add real screenshot galleries for Survive, Cinema, Motion, PPM, Canteen, and Coin Collector.
- [x] Link explorer rows and featured homepage projects to detail pages.
- [x] Add back-to-projects breadcrumb navigation.
- [x] Preserve Field Notes / Signal styling, responsive layouts, and reduced-motion behavior.
- [x] Verify all routes render and no internal links break.

### 3B verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run build` | Pass; 8 SSG detail routes |
| Route matrix | 8/8 detail pages return 200; invalid slug returns 404 |
| Responsive matrix | 20/20 route/viewport checks at 1440 and 390; no overflow |
| Browser console | 0 errors across all routes |
| Broken images | 0 |
| axe-core | 0 violations on 13 route/viewport combinations |
| Keyboard | Skip link first; breadcrumb, related, and pagination reachable |
| Internal links | 17 unique paths checked; 0 broken |
| Privacy | No private repo URLs, credentials, demo passwords, or local paths in rendered HTML |
| Homepage Lighthouse | 99 mobile / 100 desktop, all four categories ≥ 95 |
| Explorer Lighthouse | 95 mobile / 100 desktop, all four categories ≥ 95 |
| Case-study Lighthouse | 99 mobile / 100 desktop, all four categories ≥ 95 |
| Evidence | 12 screenshots and 6 Lighthouse JSON reports in `docs/evidence/phase-3b/` |

Deferred to Phase 3E: `PROGRESS.md`, `ROADMAP.md`, and `TESTING.md` updates.

## 3C — Credentials inventory and certificate asset processing

- [x] Locate and inspect all 12 source PDF and image certificates.
- [x] Extract titles, issuers, dates, durations, identifiers, and verification records from the originals.
- [x] Classify courses, labs, training, bootcamp, webinar, event participation, organizational appreciation, and membership.
- [x] Add typed credential records in `content/credential-types.ts` and `content/credentials.ts`.
- [x] Select six featured credentials.
- [x] Generate 640 px thumbnails and 1600 px previews from the real certificates.
- [x] Keep originals outside the repository and derivatives in gitignored `.credentials-staging/`.
- [x] Write `docs/CREDENTIALS_INVENTORY.md` and `docs/CREDENTIALS_PUBLICATION.json`.
- [x] Record privacy concerns, publication recommendations, and owner approval requirements.
- [x] Verify source coverage, record uniqueness, asset dimensions, metadata stripping, and build checks.

### 3C verification — 2026-12-09

| Check | Result |
|---|---|
| Source coverage | 12/12 files accounted for; SHA-256 recorded |
| Records | 12 unique IDs and slugs; 6 featured |
| Classifications | 3 courses, 1 lab, 1 training, 1 bootcamp, 1 webinar, 1 event, 3 organizational, 1 membership |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run build` | Pass |
| Verification URLs | Dicoding ×2 and IMPHNEN returned 200 with matching name/credential |
| Thumbnails | 12 files, all ≤640 px wide, 308,658 bytes total |
| Previews | 12 files, all ≤1600 px wide, 910,902 bytes total |
| Original sources | 6,876,750 bytes total; unchanged |
| Metadata | No EXIF/XMP in derivatives; no email, phone, address, or QR found |
| Git staging | No certificate images or PDFs staged; `.credentials-staging/` ignored |

Deferred to 3D: credentials page, homepage section, navigation, preview modal, and approved public images. Deferred to 3E: `PROGRESS.md`, `ROADMAP.md`, and `TESTING.md` updates.

## 3D — Credentials UI and integration

- [x] Publish all 12 credential records and approved sanitized derivatives in `public/credentials/`.
- [x] Add `/credentials` page with the Field Notes / Signal system, counts, search, category filters, newest sort, empty state, and reset.
- [x] Add an accessible certificate preview dialog with on-demand loading, prev/next, Escape, focus trap/restore, scroll lock, and redaction disclosure.
- [x] Add a compact homepage Credentials & Experience section (six featured) without large cards.
- [x] Add Credentials to desktop/mobile navigation and organizational experience to About.
- [x] Keep classifications accurate; only Dicoding and IMPHNEN are labelled verified.
- [x] Redact handwritten signatures in public derivatives (PDF image-object removal or color-aware cleanup); printed names preserved, including the Thunderbird spelling.

### 3D verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/credentials` static |
| Route matrix | 22/22 route/viewport checks; 0 overflow, 0 broken images, 0 console errors |
| axe-core | 0 violations (1440 all routes; 390 credentials + homepage) |
| Search | Title, issuer, and type each narrow to 1 result |
| Filters | Technical 5, Business 3, Organization 4 |
| Sort | Newest-first (IMPHNEN Nov 2026 first) |
| Preview load | 0 full previews before open; loads on demand |
| Dialog | Focus trapped, Escape closes, focus restored, scroll unlocked; redaction disclosure shown |
| Credential IDs | Not rendered in visible text (only verification links shown) |
| Lighthouse medians | Home 100/100 mobile+desktop; Credentials 98 mobile / 100 desktop; Survive 100/100; accessibility 100 everywhere |
| Responsive | No overflow at 320, 390, 768, 1024, 1366, 1440 px |
| Privacy | No original PDFs, private paths, or staging files in git; 24 approved derivatives in `public/credentials/` |
| Evidence | 7 screenshots + 18 Lighthouse JSON reports in `docs/evidence/phase-3d/` |

Deferred to 3E: `PROGRESS.md`, `ROADMAP.md`, and `TESTING.md` updates and the full Phase 3 matrix.

## 3E — Testing and documentation

- [x] Full implementation audit (homepage, explorer, 8 details, credentials, dialog, terminal, nav, contact, 404).
- [x] Certificate privacy re-audit of all 24 public derivatives and ID-exposure review.
- [x] Content consistency across homepage, archives, details, About, and metadata.
- [x] Accessibility/responsive testing at 320/390/768/1024/1366/1440 px plus 200% zoom proxy and reduced motion.
- [x] Lighthouse: 3 runs per surface (home, explorer, Survive, credentials) on mobile and desktop.
- [x] Clean-checkout reproducibility: isolated worktree `npm ci` (366 packages) + typecheck/lint/build without staging or local sources.
- [x] Documentation updated: README, PROGRESS, ROADMAP (incl. Phase 4 plan), TESTING, PROJECT_INVENTORY, DESIGN_SYSTEM, CREDENTIALS_INVENTORY, CREDENTIALS_PUBLICATION, checklist.

### 3E verification — 2026-12-09

| Check | Result |
|---|---|
| axe-core | 0 violations on all 11 routes at 1440 px; 0 at 390 px (home/credentials/Survive) |
| Overflow | None at 320/390/768/1024/1366/1440 px (home/projects/credentials/Survive) |
| Console / images | 0 errors; 0 broken images |
| Terminal | help/whoami/status/clear verified |
| Mobile menu | Opens with focus in panel; Escape closes |
| Reduced motion / zoom | Scroll auto; 200% proxy no overflow |
| Lighthouse medians | Home 100/100, Explorer 100/100, Survive 99 mobile / 100 desktop, Credentials 99 mobile / 100 desktop; accessibility 100 everywhere, CLS 0 |
| Clean checkout | `npm ci` + typecheck + lint + build pass isolated |
| Environments | Chromium (Edge 158) tested; Firefox/WebKit unavailable — not claimed |

Defects fixed in 3E: none required in shipped code (audit found no new functional defects); documentation staleness corrected. Remaining: Entrepreneurship faint residual marks (documented), IDs are public verification identifiers (documented, not private), Firefox/WebKit/Safari untested.
