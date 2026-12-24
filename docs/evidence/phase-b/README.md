# Phase B Evidence — Signal Blue Foundation

Date: 2026-12-17
Branch: `portfolio-v3` (local)
Baseline: `2f9ede5` (`main`, `checkpoint/pre-v3`)
Scope: design tokens, typography, Light/Dark/System themes, shared shell, and
theme compatibility across all routes. No Phase C page redesign.

## Screenshots

`before/` captures the V2 production baseline. V2 was dark-only, so no light
theme exists in the before set.

| File | Surface |
|---|---|
| `before/home-desktop-dark.png` | 1440x900 home, V2 dark |
| `before/home-mobile-dark.png` | 390x844 home, V2 dark |
| `before/mobile-nav-dark.png` | 390x844 mobile navigation open, V2 dark |
| `before/projects-desktop-dark.png` | 1440x900 projects, V2 dark |
| `after/home-desktop-light.png` | 1440x900 home, V3 light |
| `after/home-desktop-dark.png` | 1440x900 home, V3 dark |
| `after/home-mobile-light.png` | 390x844 home, V3 light |
| `after/home-mobile-dark.png` | 390x844 home, V3 dark |
| `after/mobile-nav-light.png` | 390x844 mobile navigation open, V3 light |
| `after/mobile-nav-dark.png` | 390x844 mobile navigation open, V3 dark |
| `after/projects-desktop-light.png` | 1440x900 projects, V3 light |
| `after/projects-desktop-dark.png` | 1440x900 projects, V3 dark |
| `after/credentials-desktop-light.png` | 1440x900 credentials, V3 light |
| `after/credentials-desktop-dark.png` | 1440x900 credentials, V3 dark |
| `after/credentials-dialog-light.png` | 1440x900 credential preview dialog, V3 light |
| `after/credentials-dialog-dark.png` | 1440x900 credential preview dialog, V3 dark |
| `shell-320-light.png`, `shell-768-light.png`, `shell-1024-light.png` | Shell responsiveness checks |

## Automated verification

- `functional-results.json`: theme modes, first-paint theme attribute,
  persistence, system preference change, storage-unavailable fallback,
  no-JS fallback, mobile menu focus trap/Escape/restore, reduced motion,
  responsive widths 320/390/768/1024/1440, routes, CV access, rendered
  contrast checks, console cleanliness. Result: 0 failures.
- `interaction-results.json`: project search/filter/sort, resume CV link,
  `identity.sh` terminal, credential preview dialog, GitHub explorer,
  focus ring contrast. Result: 0 failures.
- `axe-results.json`: 56 runs (14 routes x 2 themes x 2 viewports) using
  axe-core 4.14.1 with WCAG 2.0/2.1/2.2 A/AA tags. Result: 0 violations,
  0 overflow, 1 h1 and 1 main per page, 0 console errors.

## Performance comparison

Lighthouse 13.8.0, local production server. After measurements used
`VERCEL_ENV=production` so robots/sitemap match production indexing behavior.
The Phase A baseline was production single runs plus the local before build.

| Surface | Phase A baseline (prod) | Before local | After local | Transfer change |
|---|---|---|---|---|
| Home mobile (3-run median) | P100 A100 BP100 SEO100, LCP 1.4s, TBT 50ms, CLS 0, 347 KiB | P100 A100 BP100 SEO66, LCP 0.9s, TBT 20ms, CLS 0, 349 KiB | P100 A100 BP100 SEO100, LCP 0.9s, TBT 20ms, CLS 0, 350 KiB | +1 KiB (+0.3%) |
| Home desktop | P100 A100 BP100 SEO100, LCP 0.4s, TBT 0, CLS 0, 415 KiB | P100 A100 BP100 SEO66, LCP 0.2s, TBT 0, CLS 0, 415 KiB | P100 A100 BP100 SEO100, LCP 0.2s, TBT 0, CLS 0, 418 KiB | +3 KiB (+0.7%) |
| Projects mobile | P100 A100 BP100 SEO100, LCP 1.1s, TBT 40ms, CLS 0, 373 KiB | - | P100 A100 BP100 SEO100, LCP 0.9s, TBT 20ms, CLS 0, 371 KiB | -2 KiB (-0.5%) |
| GitHub mobile | P100 A100 BP96 SEO100, LCP 1.0s, TBT 20ms, CLS 0, 330 KiB | - | P100 A100 BP100 SEO100, LCP 0.8s, TBT 30ms, CLS 0, 328 KiB | -2 KiB (-0.6%) |
| Credentials mobile | - | - | P100 A100 BP100 SEO100, LCP 0.8s, TBT 70ms, CLS 0, 384 KiB | new surface check |

Local SEO 66 appears without `VERCEL_ENV=production` because the layout emits
`noindex` outside production by design; production-mode build restores SEO 100.
No real-world INP, Firefox, Safari, or physical-device measurements were taken.
