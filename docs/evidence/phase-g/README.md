# Phase G Evidence — Independent Security, Quality & Release Audit

Date: 2026-12-24  
Repository: `home:/portfolio-vercel`  
Branch: `portfolio-v3`; audited HEAD `ca581428f977de07a95e879347ac0a9dd6dc93c8`
(Phase F.2), audit fixes committed on top and tagged
`checkpoint/phase-g-verified`  
Build verified: `VERCEL_ENV=production npm run build` + local `next start` on
`http://localhost:3100`; fallback fixtures on `http://localhost:3101`.  
Raw archives (outside Git): `home:/portfolio-evidence-local/phase-g/`
(`raw/` PNG screenshots ~29 MiB, raw Lighthouse JSON, raw perf-results copy).

This folder contains compact JSON summaries and 69 representative WebP
screenshots (~4.2 MiB; total folder 4.6 MiB, under the 5 MiB target).

## Files

| File | Contents |
| --- | --- |
| `functional-results.json` | 109/109 independent functional, privacy, SEO and security checks on the production build; 0 CSP violations, 0 console/hydration errors |
| `audit-results.json` | 74 axe-core runs (0 violations), 5,042 rendered contrast samples (0 failures, lowest 5.17:1), 0 target-size issues, 0 heading/landmark issues, 4 reduced-motion checks (0 active animations, `scroll-behavior: auto`), 5 visible-focus samples (2px solid outline, 3px offset) |
| `viewport-audit.json` | 261 real-scrollbar/zoom runs: 10 widths Light, 5 widths Dark, 6 zoom configs × 6 routes (125–200% on 1440×900; 150/200% on 1366×768); 0 page/body overflow, 0 elements beyond viewport, 0 horizontal scrollers, 0 clipped text, 0 split viewports |
| `media-results.json` | 14 routes; 51 images and 3 videos checked after lazy-prime, 11 local asset URLs; 0 broken |
| `capture-report.json` | Screenshot capture log (61 route/theme/viewport screens + interactive states); only expected 404 document console entries on `not-found` |
| `lighthouse-results.json` | Lighthouse CLI 13.8.0, headless Edge 159, production `next start`; 3-run **mobile** medians per surface (Home, Projects, OAB, AI Workspace, Credentials, GitHub, Resume) + 1 desktop Home run; ranges, throttling, homepage long-task/bootup/main-thread diagnostics |
| `perf-results.json` | Local production cold-cache probe, 3-run medians for 7 surfaces × desktop/mobile, transfer breakdown, long-task attribution |
| `github-live.json` | Live GitHub source check: `source=live`, 6 eligible repos, 2 stars on originals, 3 featured, freshness label |
| `fallback-invalid-token.json` | Controlled production build + server with invalid `GITHUB_TOKEN`: API `source=fallback`, snapshot `2026-12-24`, 6 repos, 2 stars; `/github` Snapshot badge/date/message; home fallback labels; 3 valid featured case-study links |
| `fallback-network-failure.json` | Controlled production build + server with a fetch preload rejecting `api.github.com`: API `source=fallback`, snapshot `2026-12-24`, honest failure message; `/github` and home snapshot labels |
| `browser-results.json` | Playwright 1.66.0-alpha Chromium 159.0.8154.6: 15/15 checks across all 15 routes in desktop/mobile Light/Dark plus interactions; Firefox 162.0 and WebKit 27.2 binaries reported unavailable |
| `screenshots/` | 69 compact WebP captures: all 15 routes desktop Light hero/full (main pages) + mobile Light/Dark heroes, key Dark hero captures, homepage stage states, mobile menu/stage, certificate dialog desktop Light/mobile Dark |

## Environment and conditions

- Windows 11 Home Single Language 10.0.26300, x64; AMD Ryzen 7 7445HS
  (6 cores / 12 threads); 16 GB RAM (15,973,788 KiB visible; ~6.45 GB free at
  audit start); NVIDIA RTX 3050 6 GB + Radeon 740M.
- Node v26.12.1, npm 11.21.2, Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3.
- Microsoft Edge 159.0.4402.78 (headless CDP suites); Playwright Chromium
  159.0.8154.6 (Playwright 1.66.0-alpha-2026-11-18, revision 1255);
  Lighthouse CLI 13.8.0.
- Lighthouse mobile: default mobile emulation + simulated throttling
  (RTT 150 ms, throughput 1638.4 kbps, download 1474.56 kbps, upload 675 kbps,
  CPU slowdown 4×; recorded `benchmarkIndex` 3651 for home run 1). Desktop:
  `--preset=desktop` (home only).
- Owner workloads (`omp`, `opencode`, Defender) were running; all browser,
  build, Lighthouse and probe runs were sequential. No temporary servers or
  test browser processes remain after verification.
- Production deployment inspected read-only:
  `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`
  (`https://zkafizh-portfolio-mjznkg86a-zkafizhs-projects.vercel.app`,
  created 2026-12-14 16:05:17 +07:00, READY, commit
  `2f9ede52cbfcab52d6e98bcc3a698b9296dc867e` on `main`; alias
  `https://zkafizh-portfolio.vercel.app`). It is still V2; it sends
  `Strict-Transport-Security` but none of the new CSP/X-CTO/referrer/frame/
  permissions headers until this branch is deployed.

## Key results

- **Functional:** 109/109 checks pass; 0 console errors; 0 CSP violations;
  all 14 sitemap routes 200; invalid routes/slugs and all prototype routes
  404; public CV 200 `application/pdf` (6,905 bytes); 6 private CV paths and
  staging path 404.
- **Accessibility:** 74/74 axe runs with 0 violations across 15 routes ×
  Light/Dark × desktop/mobile, certificate dialog (desktop Light/Dark +
  mobile Dark), mobile menu (Light/Dark), 3 explorer empty states, stage
  search/empty, and 4 reduced-motion runs; 5,042 contrast samples with 0
  failures; 0 small targets; 0 heading skips; reduced motion disables smooth
  scroll and collapses animations/transitions.
- **Lighthouse mobile medians (3 runs):** all 7 surfaces
  **100/100/100/100** except Home and Projects performance runs including one
  99 (medians 100, 100). Home LCP 908 ms (908–908), TBT 81 ms (80–121),
  CLS 0, transfer **396.7 KiB** (≤400); Projects 758 ms / 18 ms (17–112) /
  0 / 414.0 KiB; OAB 906 ms / 25 ms / 0 / 535.2 KiB; AI Workspace 906 ms /
  33 ms / 0 / 416.5 KiB; Credentials 1285 ms / 15 ms / 0 / 430.9 KiB; GitHub
  757 ms / 36 ms / 0 / 377.7 KiB; Resume 758 ms / 47 ms / 0 / 349.7 KiB.
  Home desktop 1 run: 100/100/100/100, LCP 288 ms, TBT 0, CLS 0, 398.5 KiB.
- **Homepage TBT investigation:** Phase F 23 ms → F2 89 ms → G 81 ms median.
  Lighthouse attributes home long tasks to the document `/` (157–176 ms
  initial parse/style/layout), Unattributable (60–127 ms), and the root
  React/Next framework chunk `1gyf99v0xm-hn.js` (83–97 ms at ~3.47 s; 73 KiB
  transfer; script eval ~160–176 ms). Main-thread work is dominated by
  Style & Layout (375–419 ms simulated 4× CPU), Other (239–333 ms), and
  Script Evaluation (201–218 ms). The page-specific client chunk
  `158njswkhgol-.js` is only 12.7 KiB raw / 5.1 KiB transfer. There are no
  third-party scripts; 29.5 KiB of framework JS is unused. This is consistent
  with the approved Newsreader font budget (+~90 KiB over Phase F) plus
  homepage hydration/editorial layout, and stays well under the 200 ms TBT
  target.
- **Transfer delta:** F2 387.4 → G 396.7 KiB (+9.3 KiB), largely the new CSP
  header repeated on ~21 responses plus small metadata/CSS additions; the
  in-viewport `Web resume` prefetch still issues two RSC fetches (~8.4 KiB).
  Still under the 400 KiB target; scoping CSP to document routes or disabling
  that prefetch is a Phase H option.
- **GitHub fallback:** refreshed 2026-12-09 → **2026-12-24**, 4 → 6 eligible
  repositories, 1 → 2 stars on originals; live, fetch-cache (upstream called
  once for two API requests), invalid-token fallback and network-failure
  fallback verified.
- **Cross-browser:** Edge and Playwright Chromium verified; Firefox/WebKit
  not installed (estimated ~90 MiB + ~95 MiB download; ~500–600 MiB
  installed) — owner approval required before installing.
- **Visual review:** every public page inspected in desktop and mobile
  layouts plus dark key pages, homepage stage states, mobile menu and
  certificate dialog; homepage matches the approved Concept D Hybrid
  prototype (`home:/portfolio-evidence-local/phase-f2/prototype-archive/`)
  with only the approved F.2 refinements; no horizontal overflow or clipping;
  honest no-media/empty states preserved.
