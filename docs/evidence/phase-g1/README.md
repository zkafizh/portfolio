# Phase G.1 Evidence — Final Verification and Pre-Release Cleanup

Date: 2026-12-24  
Repository: `home:/portfolio-vercel`  
Branch: `portfolio-v3`; start HEAD `6d0c8de9a3570e824044984ce8d23d43955017ee`
(tag `checkpoint/phase-g-verified`)  
Build verified: `VERCEL_ENV=production npm run build` + local `next start` on
`http://localhost:3100`; fallback fixtures on `http://localhost:3101`.

Raw archives (outside Git): `home:/portfolio-evidence-local/phase-g1/`
(`archive/` 626 files + manifest/checksums, `recovery-sample/`, `lighthouse/`
raw JSON, `perf-resources.json`).

This folder contains compact JSON summaries and 6 fresh WebP visual captures
(~1.3 MiB total).

## Files

| File | Contents |
| --- | --- |
| `browser-results.json` | Playwright 1.66.0-alpha (`chromium` 159.0.8154.6, `firefox` 159.0, `webkit` 27.2): **66/66 checks**, **180/180 route-matrix** entries (14 sitemap routes + 404 × desktop/mobile × Light/Dark); homepage typography/portrait, 9 stage mappings + keyboard/search/empty/clear/focus, projects/credentials/GitHub explorers, certificate dialog, mobile menu, theme persistence, terminal bound (50), media/no-media, reduced motion, 0 overflow/clipping/broken media/console/hydration errors, 0 homepage `/resume` RSC prefetch requests |
| `windows-uia.json` | Windows UI Automation 7/7: homepage names/tabs/edits/portrait, TogglePattern Dark/Light, mobile Site menu Expand/Close, certificate Preview/Next/Close (InvokePattern). Narrator 10.0.26100 present; NVDA/JAWS absent; spoken output not captured |
| `functional-results.json` | Phase G regression suite rerun after cleanup: **109/109 passed**, 0 CSP violations, 0 console/hydration errors; HTTP security headers, routes/404s, private CV/prototype isolation, API allowlist, OG/Twitter, JSON-LD, internal links, stage/explorers/dialog/terminal/themes/mobile/reduced motion, live GitHub |
| `audit-results.json` | Axe-core **74/74 runs, 0 violations**; 5,042 contrast samples, 0 failures (lowest 5.17:1); 0 small targets; 0 heading/landmark issues; 4 reduced-motion checks; 5 visible-focus samples |
| `viewport-audit.json` | **261/261** real-scrollbar/zoom runs (widths 320–1920 Light, 5 Dark widths, 6 zoom configs 125–200%): 0 overflow/beyond/x-scrollers/clipped text/split viewports |
| `media-results.json` | 14 routes: 51 images, 3 videos, 11 local assets, **0 broken** |
| `lighthouse-results.json` | Lighthouse CLI 13.8.0, headless Edge 159, production `next start`; **3 mobile runs** per surface on 7 surfaces. Home 99/100/100/100 (runs 99,99,100), LCP 908 ms (906–909), TBT 138 ms (83–143), CLS 0, **379.1 KiB** (−17.6 KiB vs Phase G); all other surfaces 100/100/100/100 |
| `perf-results.json` | Local production cold-cache 3-run probe (supplementary): home mobile 369.2 KiB, LCP 124 ms, CLS 0, 0 ms median long-task (not Lighthouse/field data) |
| `github-live.json` | Live GitHub check: `source=live`, 6 eligible repos, 2 stars on originals, freshness label and fetched detail |
| `fallback-invalid-token.json` | Controlled fixture build (`GITHUB_TOKEN=invalid-token`) + server: API `source=fallback`, snapshot 2026-12-24, 6 repos/2 stars, Snapshot badge/date/message, homepage snapshot labels, never labelled live |
| `fallback-network-failure.json` | Fixture server with GitHub API fetch blocked: API `source=fallback`, snapshot 2026-12-24, 6 repos/2 stars, honest failure message, labels verified |
| `archive-summary.json` | Archive manifest summary: 626 archived files (256,534,166 bytes), 0 integrity mismatches, 7/7 sample recovery; 622 files (256,439,232 bytes) removed from repo after restoring 4 compact summaries |
| `screenshots/` | Fresh G.1 captures: `home-desktop-light-hero.webp`, `home-desktop-dark-hero.webp`, `home-mobile-light-full.webp`, `projects-desktop-light-full.webp`, `case-oab-desktop-light-full.webp`, `credentials-desktop-light-dialog.webp` |

## Environment

- Windows 11 10.0.26300 x64, AMD Ryzen 7 7445HS (12 logical CPUs), 15.23 GB
  visible RAM (~3.7–3.9 GB free during audited runs), RTX 3050 6 GB.
- Disk: 133 GiB free before/after browser install. Firefox 159.0 (rev 1578,
  126.1 MiB download / 354 MiB installed) and WebKit 27.2 (rev 2395, 62.8 MiB
  download / 176 MiB installed) installed via Playwright official installer;
  no project runtime dependency added. WebKit is not native Safari and
  emulation is not physical-device testing.
- Playwright 1.66.0-alpha-2026-11-18 (host module); Lighthouse 13.8.0;
  Node v26.12.1; npm 11.21.2; Next.js 16.5.1; React 19.3.1.
- All browser, build, Lighthouse and audit batches were sequential. Temporary
  fallback servers were stopped; final production server stopped after checks.

## Evidence notes

- Home Lighthouse Performance median is 99 (target ≥95); Accessibility,
  Best Practices and SEO are 100/100/100 on all 7 surfaces. TBT 138 ms remains
  under the 200 ms target; variance is attributed to owner workloads on the
  16 GB host. No real-world INP claim is made from synthetic Lighthouse runs.
- Cleanup summary: committed tracked files 549 after cleanup (55.04 MiB,
  57,714,461 B; 1,149 / 298.3 MiB before);
  `docs/evidence` 290 MiB → 47 MiB; `node_modules` 494 MiB → 454 MiB; raw
  `.next` 157 MiB including `.next/cache` (38 MiB) and `.next/dev` (109 MiB);
  deployable `.next` excluding cache/dev ≈11 MiB. `.git` is 217 MiB
  (216.0 MiB object content) because history is preserved (no rewrite);
  estimated branch push pack is 119.1 MiB.
