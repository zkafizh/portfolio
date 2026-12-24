# Phase F.2 Evidence — Hybrid Production Integration

Date: 2026-12-23  
Repository: `home:/portfolio-vercel`  
Branch: `portfolio-v3`  
Build verified: `VERCEL_ENV=production npm run build` + local `next start` on
`http://localhost:3100`  
Raw archives (outside Git):
`home:/portfolio-evidence-local/phase-f2/`

This folder contains compact JSON summaries and representative WebP
screenshots. Raw PNG captures, unmoved screenshots, full Lighthouse JSON, and
the prototype source/thumbnail archive stay outside Git in the local folder
above.

## Files

| File | Contents |
| --- | --- |
| `capture-report.json` | 240 layout checks (15 routes × 8 widths × Light/Dark) and screenshot index; 0 overflow/beyond/x-scrollers/unexpected console errors |
| `functional-results.json` | 69/69 production functional regression checks |
| `audit-results.json` | 67 axe-core runs (0 violations), 5,042 rendered contrast samples (0 failures), target-size audit (0 issues) |
| `viewport-audit.json` | 336 real-scrollbar/zoom runs (15 routes × 14 widths light, 15 × 6 dark, 6 zoom configs × 6 key routes); 0 overflow/beyond/x-scrollers/clipped text |
| `perf-results.json` | Local production cold-cache probe, 3-run medians for 7 surfaces × desktop/mobile, resource breakdown |
| `lighthouse-results.json` | Lighthouse CLI 13.8.0; 3-run mobile medians per surface (7 surfaces) + 1 desktop run per surface; raw JSON in local archive |
| `fallback-results.json` | Controlled invalid-token build/server: API and `/github` page return honest `fallback` source/snapshot state (4 repos, snapshot 2026-12-09) |
| `screenshots/` | 45 representative WebP captures (see below) |

## Representative screenshots (45 WebP, ~5.7 MB)

- **Home:** desktop light/dark hero and full page; mobile light/dark hero;
  mobile light menu and stage; tablet light hero; desktop interactive stage
  states (default, Cinematic portrait, search, empty, Gas Leak Alert no-media).
- **Projects:** desktop light full, desktop dark hero, mobile light hero.
- **All nine case studies:** desktop light full page + mobile light hero for
  each (`obsidian-agent-bridge`, `survive-the-random-chaos`,
  `cinematic-code-lyrics`, `motion-graphics-agent-skill`,
  `ppm-printing-service`, `campus-canteen`, `ai-agent-workspace`,
  `coin-collector`, `gas-leak-alert`).
- **Credentials:** desktop light full, desktop light certificate dialog,
  mobile dark certificate dialog.
- **GitHub:** desktop light full, desktop dark hero, mobile light hero.
- **Resume:** desktop light full, mobile dark hero.
- **404:** desktop light/dark hero.

All routes were also captured in desktop light/dark and mobile light/dark
during the capture run; the additional raw screenshots are in
`home:/portfolio-evidence-local/phase-f2/screenshots-archive/`
and raw PNGs in `...\phase-f2\raw\`.

## Key results

- **Functional:** 69/69 checks pass on the final production build.
- **Accessibility:** 67/67 axe runs with 0 violations; 0 contrast failures
  across 5,042 rendered text samples; reduced-motion and keyboard behaviors
  verified.
- **Responsive/zoom:** 240 capture checks + 336 real-scrollbar/zoom runs with
  0 page/body overflow, 0 elements beyond viewport, 0 horizontal scrollers,
  0 clipped text, 1 h1/main per route.
- **Lighthouse mobile medians (3 runs):** Home 100/100/100/100, LCP 909ms,
  TBT 89ms, CLS 0, 387.4 KiB; Projects 100/100/100/100, LCP 759ms, TBT 21ms,
  404.7 KiB; OAB 100/100/100/100, LCP 906ms, TBT 51ms, 524.2 KiB; AI Workspace
  100/100/100/100, LCP 907ms, TBT 21ms, 405.9 KiB; Credentials
  100/100/100/100, LCP 1282ms, TBT 22ms, 422.2 KiB; GitHub 100/100/100/100,
  LCP 756ms, TBT 24ms, 369.4 KiB; Resume 100/100/100/100, LCP 758ms, TBT 54ms,
  342.8 KiB. All CLS 0.
- **Lighthouse desktop (1 run per surface):** all seven surfaces
  100/100/100/100, LCP 206–481ms, TBT 0ms, CLS 0, 342.8–524.2 KiB.
- **Homepage mobile transfer:** 387.4 KiB ≤ 400 KiB; local cold probe median
  385.2 KiB with fonts 172.1 KiB, JS 163.8 KiB, CSS 13.7 KiB.
- **Fallback:** controlled invalid-token build/server returned
  `status.source = fallback`, snapshot `2026-12-09`, 4 repositories; `/github`
  showed the Snapshot badge/freshness message and `/` used the fallback label.
- **Prototype isolation:** `/prototypes` and `/prototypes/hybrid` return 404;
  prototype app/components/public assets were removed from the deployable tree
  and archived locally; full source remains recoverable at tag
  `checkpoint/phase-f11-hybrid` (`01b0c62`).

## Notes and limitations

- Headless Microsoft Edge (Chromium) only; no Firefox, Safari, physical phone,
  screen reader, or real-world INP measurements.
- Local performance probes and Lighthouse are synthetic lab measurements on a
  shared workstation; mobile Lighthouse TBT ranged 40–126ms on Home (median
  89ms).
- Browser zoom is modelled as CSS viewport / zoom factor at matching DPR.
- Automated axe/contrast checks are not a claim of full WCAG compliance.
- `AGENTS.md` retains a pre-existing uncommitted `next dev` rules block and
  old "Signal Blue" wording; it was intentionally not committed or reverted.
