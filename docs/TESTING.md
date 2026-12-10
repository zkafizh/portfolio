# Testing — Phase 1 Baseline, Phase 2, 2.1, and Phase 3 (3A–3E)

Date: 2026-12-09  
Target: `https://zkafizh-portfolio.vercel.app/`  
Baseline: `main` production. Phase 2 and 2.1: local production build from `portfolio-v2` at `http://127.0.0.1:3100`.

## 1. Lighthouse

Tool: Lighthouse 13.7.0 via `npx`, managed Chrome 158.  
Command shape:

```bash
CHROME_PATH="…/chrome.exe" npx lighthouse https://zkafizh-portfolio.vercel.app/ \
  --only-categories=performance,accessibility,best-practices,seo \
  --chrome-flags="--headless=new --no-sandbox --disable-gpu" \
  --output=json --output-path=lh-mobile.json --quiet
```

Desktop run added `--preset=desktop`.

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 99 | 99 |
| Accessibility | 90 | 90 |
| Best practices | 96 | 96 |
| SEO | 100 | 100 |

| Metric | Mobile | Desktop |
|---|---:|---:|
| FCP | 1.8 s | 0.6 s |
| LCP | 1.8 s | 0.9 s |
| TBT | 0 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 2.1 s | 0.6 s |
| Total transfer | 473 KiB | 473 KiB |

Failing weighted audits:

- `aria-required-children` — critical
- `color-contrast` — serious
- `landmark-one-main` — moderate
- `errors-in-console` — the only error is a 404 for `/favicon.ico`

PageSpeed Insights was attempted first but returned a quota error for the anonymous project. The local Lighthouse runs above are the measured baseline.

## 2. axe-core

Tool: axe-core 4.10.2, injected into the live page after animations completed and after scrolling through the document.

| Rule | Impact | Result |
|---|---|---|
| `aria-required-children` | Critical | `.hero-social` and `.footer-social` have `role="list"` with bare `<a>` children |
| `color-contrast` | Serious | Repeated small text at 2.55:1–2.92:1 (`#5a5a6a` on `#1a1a24` / `#0a0a0f`) |
| `landmark-one-main` | Moderate | No `<main>` landmark |
| `aria-allowed-role` | Minor | `role="listitem"` on `<article>` elements |

Contrast failures include timeline locations, achievement headings, project periods/tags, language notes, and footer copyright. These are token-level problems, not one-off overrides.

## 3. Manual checks

### Responsive layout

| Viewport | Result |
|---|---|
| 1440×900 | No horizontal overflow; 3-column project grid |
| 390×844 | No horizontal overflow; one-column grids; desktop nav hidden; mobile trigger visible |
| 320 px | Not exhaustively tested; target for Phase 2/5 |

### Mobile menu

- Closed state: 8 off-screen links remain in tab order because the panel is only translated (`transform: translateX(100%)`), not hidden/inert.
- `Tab` from the menu button lands on the hidden "About" link.
- Open state: `aria-expanded="true"`, body scroll locked; focus stays on the trigger.
- Escape closes the panel and restores body scroll; focus already on the trigger.
- No focus trap; background links remain reachable.
- Trigger measures 27×44 px at 390 px.

### Focus and landmarks

- No skip link.
- In-page nav calls `target.focus()` on `<section>` elements without `tabindex`; focus does not move to the section.
- No `<main>` element.
- `aria-current` is not used for the active nav item; a CSS class only.

### No-JavaScript behavior

- 3 timeline items and 7 project cards start at `opacity: 0`.
- Only the IntersectionObserver script adds `.visible`.
- Without JS, 10 content blocks are visually hidden; no `<noscript>` fallback.

### Light theme

- `--color-cool` is invalid (`#3a7fdore`).
- `.logo-mark` has `background-image: none` in light mode.
- Logo text computes to `rgb(250, 250, 250)` on `#fafafa`.
- The automatic light theme is not shippable.

### Form

- `<form id="contact-form" novalidate>` has no `action` or `method`.
- Formspree's AJAX script supplies behavior when it loads.
- If the script fails, native submission falls back to a GET to the current URL; form contents may appear in the query string.
- Formspree endpoint responds 405 to GET, which is expected for a POST-only endpoint.
- No test submission was sent; the form's delivery was not verified.

### Links and metadata

- Internal anchors resolve; no broken `#` targets found.
- Project cards contain 0 links.
- `/favicon.ico`, `/robots.txt`, and `/sitemap.xml` return 404.
- Only 3 `<meta>` tags; no OG/Twitter/canonical/JSON-LD.
- Vercel production and GitHub Pages both return 200 for the same commit.

## 4. Source checks

- No API keys, tokens, or credentials found by a repository scan.
- README claims MIT; no `LICENSE` file exists.
- Current page is one 81 KB HTML file with inline CSS/JS; no build or test command exists.
- The portrait is 1440×2160 and 406 KB; it has no `width`/`height`, `srcset`, or modern format.
- Google Fonts and unpkg Formspree are third-party runtime requests.

## 5. What is not verified

- Formspree delivery (no test submission was sent).
- Screen-reader behavior with real assistive technology.
- Safari/Firefox rendering.
- 320 px and 200% zoom layouts.
- Production behavior under slow networks or CPU throttling beyond Lighthouse defaults.
- Any deployed V2 implementation (none exists yet).

## 6. Phase 2+ test gates

| Gate | Command / method | Pass condition |
|---|---|---|
| TypeScript | `npm run typecheck` | 0 errors |
| Production build | `npm run build` | clean |
| Lint | `npm run lint` | 0 errors |
| Unit tests | `npm test` (only high-value tests) | all pass |
| Accessibility | axe on `/`, `/projects`, one detail route | 0 critical/serious |
| Keyboard | manual tab/escape/focus-return pass | no traps; skip link works |
| Responsive | 320, 390, 768, 1024, 1440 px | no horizontal overflow; media intact |
| Lighthouse | mobile + desktop | ≥ 95 in all four categories |
| Console | browser console on all key routes | no errors |
| Links | internal + external link check | no broken internal links; external failures documented |
| Secrets | search built client bundle | no token/private URL |
| GitHub fallback | simulate 403/timeout | cached/error state visible, no crash |
| Reduced motion | emulate `prefers-reduced-motion: reduce` | content visible, no transforms |
| No-JS | disable JS | content remains readable; form has a documented fallback |

## 7. Regression policy

- Do not merge V2 if it scores below the V1 performance baseline without a documented reason.
- Do not ship a project card without a real artifact and a truthful status.
- Do not ship a light theme until every token and state passes contrast.
- Do not run a production deployment from this branch without explicit approval.

## 8. Phase 2 verification — 2026-12-09

Target: local production build at `http://127.0.0.1:3100`.  
Commands: `npm run build`, `npm run start -- -p 3100`, Lighthouse 13.7.0, axe-core 4.10.2.

### Build and static checks

| Check | Result |
|---|---|
| `npm run build` | Pass; `/`, `/_not-found`, `/icon.svg` generated |
| `npm run typecheck` | Pass, 0 errors |
| `npm run lint` | Pass, 0 warnings/errors |
| Internal anchors | No broken targets |
| Rendered private names/URLs | None found |
| Rendered phone number | None |
| Browser console / uncaught errors | 0 at 1440, 768, and 390 |
| Horizontal overflow | None at 1440, 1366, 1024, 768, 390 |

### Lighthouse

| Category | V1 mobile | V2 mobile | V1 desktop | V2 desktop |
|---|---:|---:|---:|---:|
| Performance | 99 | **98** | 99 | **100** |
| Accessibility | 90 | **100** | 90 | **100** |
| Best practices | 96 | **100** | 96 | **100** |
| SEO | 100 | **100** | 100 | **100** |

| Metric | V2 mobile | V2 desktop |
|---|---:|---:|
| FCP | 0.9 s | 0.2 s |
| LCP | 2.3 s | 0.3 s |
| TBT | 70 ms | 0 ms |
| CLS | 0 | 0 |
| Speed Index | 0.9 s | 0.3 s |
| Interactive | 3.4 s | 0.3 s |
| Transfer | 344 KiB | 346 KiB |

Notes:

- V1 was measured against the live Vercel site; V2 was measured against a local production server. The comparison is directional, not a controlled deployment comparison.
- The hero image has `fetchpriority="high"` and `loading="eager"`; Lighthouse confirms the priority hint. Mobile LCP remains 2.3 s in the latest run.
- Mobile performance varied between runs; 98 is the final recorded run.

### Accessibility

axe-core returned **0 violations** at 1440×900, 768×1024, and 390×844.

Manual checks:

- Skip link is the first tab stop and moves focus to `<main id="main">`.
- Mobile menu: `aria-expanded` and label update, focus moves into the dialog, Tab cycles within the panel, Escape closes, focus returns to the trigger, `<main>` and footer become `inert`, body scroll locks.
- No off-screen links remain tabbable when the menu is closed.
- Reduced motion: animation duration collapses to 0.01 ms, content opacity remains 1, smooth scrolling becomes `auto`.
- All project images have non-empty alt text; PPM screenshot is cropped to exclude teammate identity.

### Evidence screenshots

Saved in `docs/evidence/phase-2/`:

- `desktop-1440x900.png`
- `laptop-1366x768.png`
- `tablet-768x1024.png`
- `mobile-390x844.png`
- `mobile-menu-390x844.png`
- `work-1440x900.png`
- `about-1440x900.png`
- `lighthouse-summary.json` — trimmed category/metric summary

### What remains unverified

- Deployment on Vercel, Safari/Firefox, physical phones, and 200% zoom.
- Real GitHub API behavior (not implemented yet).
- Project detail routes and All Projects filters (Phase 3–4).
- Team contribution splits and public links for Survive, PPM, and Canteen.
- Form delivery (no form in Phase 2).

## 9. Phase 2.1 verification — 2026-12-09

Target: local production build at `http://127.0.0.1:3100`.  
Commands: `npm run build`, `npm run start -- -p 3100`, Lighthouse 13.7.0, axe-core 4.10.2.

### Build and checks

| Check | Result |
|---|---|
| Build | Pass; `/`, `/_not-found`, `/icon.svg` |
| TypeScript | 0 errors |
| Lint | 0 warnings/errors |
| axe at 1440 / 768 / 390 | 0 violations |
| Console / uncaught errors | 0 |
| Horizontal overflow | None at 1440, 1024, 768, 390 |
| Terminal | `help`, `whoami`, `clear` verified |
| Skip link | Focuses `<main>` |
| Mobile menu | Focus trap, Escape, inert background, focus return |
| Reduced motion | Hero animation collapses; smooth scrolling off |

### Lighthouse

| Category | Phase 2 mobile | Phase 2.1 mobile | Phase 2 desktop | Phase 2.1 desktop |
|---|---:|---:|---:|---:|
| Performance | 98 | **100** | 100 | **100** |
| Accessibility | 100 | **100** | 100 | **100** |
| Best practices | 100 | **100** | 100 | **100** |
| SEO | 100 | **100** | 100 | **100** |

| Metric | Phase 2 mobile | Phase 2.1 mobile | Phase 2.1 desktop |
|---|---:|---:|---:|
| FCP | 0.9 s | 0.9 s | 0.3 s |
| LCP | 2.3 s | **0.9 s** | **0.3 s** |
| TBT | 70 ms | 50 ms | 0 ms |
| CLS | 0 | 0 | 0 |
| Speed Index | 0.9 s | 0.9 s | 0.3 s |
| Interactive | 3.4 s | 3.4 s | 0.8 s |
| Transfer | 344 KiB | **321 KiB** | 340 KiB |

The hero image removal improved LCP. The interactive terminal introduced hydration work; mobile TBT varied between 50 and 180 ms across runs. The final recorded run scored 100 with 50 ms TBT. Measurement is local, not Vercel.

### Evidence

- `docs/evidence/phase-2.1/desktop-hero-1440x900.png`
- `docs/evidence/phase-2.1/mobile-hero-390x844.png`
- `docs/evidence/phase-2.1/selected-work-1440x900.png`
- `docs/evidence/phase-2.1/technical-identity-1440x900.png`
- `docs/evidence/phase-2.1/full-homepage-1440.png` (1440×10,135)
- `docs/evidence/phase-2.1/lighthouse-summary.json`

### What remains unverified

- Deployment, Safari/Firefox, physical phones, and 200% zoom.
- Live GitHub API data (Phase 4).
- Full project detail routes and filters (Phase 3).
- Public links for Survive, PPM, and Canteen.

## 10. Phase 3 verification — 2026-12-09

Target: local production build from `portfolio-v2` at `http://127.0.0.1:3100`. Tools: axe-core 4.10.2 (headless Edge 158 via CDP), Lighthouse 13.7.0 (Edge 158), manual keyboard passes. Firefox and WebKit were not available and were not tested; no physical Safari claim is made.

| Gate | Result |
|---|---|
| TypeScript / lint / build | Pass (0 errors) |
| Routes | Homepage, explorer, 8 case studies, credentials all 200; invalid slug 404 |
| axe-core | 0 violations on all routes at 1440 px; 0 at 390 px on homepage/credentials/case study |
| Responsive | No horizontal overflow at 320/390/768/1024/1366/1440 px; 200% zoom proxy passes |
| Keyboard | Skip link first; mobile menu trap/Escape; explorer + credentials controls; dialog trap, Escape, focus restore |
| Console / broken images | 0 errors; 0 broken images across routes |
| Reduced motion | Content visible; smooth scrolling off |
| Terminal | help/whoami/status/clear verified |
| Contact | Copy-email present; Formspree form present (delivery not submitted in audit) |
| Clean checkout | Isolated worktree: `npm ci` + typecheck + lint + build pass without staging/local sources |

Lighthouse medians (3 runs per surface, mobile/desktop; CLS 0 on every run) are recorded per phase in `docs/evidence/phase-3a/`–`phase-3e/`. Phase 3E medians:

| Surface | Mobile P/A/BP/SEO | Desktop P/A/BP/SEO |
|---|---|---|
| Homepage | 100/100/100/100 (LCP 0.91s, TBT 45ms) | 100/100/100/100 (LCP 0.26s) |
| Project Explorer | 100/100/100/100 (LCP 0.76s, TBT 82ms) | 100/100/100/100 (LCP 0.49s) |
| Survive case study | 99/100/100/100 (LCP 1.21s, TBT 127ms) | 100/100/100/100 (LCP 0.31s) |
| Credentials | 99/100/100/100 (LCP 0.77s, TBT 95ms) | 100/100/100/100 (LCP 0.52s) |

See `docs/evidence/phase-3e/audit.json` for the full 3E route/overflow/axe matrix and the per-run JSON reports for metrics.

## 11. Phase 4 verification — 2026-12-09

Target: local production build from `portfolio-v2` at `http://127.0.0.1:3100` (plus isolated 3102/3103 fallback servers). Chromium (Edge 158) only; Firefox/WebKit unavailable and not claimed.

- Live GitHub endpoint returns normalized data for `zkafizh` only; arbitrary usernames ignored; no secrets in responses or client bundles.
- Mocked scenarios (normalize/empty/invalid/new-repo) pass; `npm audit --omit=dev` reports 0 vulnerabilities.
- Isolated bad-token build renders the snapshot (“Snapshot · GitHub unavailable”) on homepage and `/github`; build-time prerender + persisted fetch cache explained the earlier stale label (see `docs/GITHUB_ARCHITECTURE.md`).
- Lighthouse medians (3 runs/surface): homepage, `/github`, `/projects`, `/credentials`, Survive — performance ≥95, accessibility/BP/SEO 100, CLS 0. Full reports in `docs/evidence/phase-4d/`.
- Clean-checkout build (isolated worktree, `npm ci` + typecheck/lint/build) passes without staging, token, or local sources.
