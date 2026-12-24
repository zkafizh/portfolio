# Phase C Evidence — Homepage Redesign

Date: 2026-12-18
Branch: `portfolio-v3` (local)
Baseline: `ca256aaf` (`checkpoint/phase-b-signal-blue`)
Scope: homepage composition, sections, `identity.sh` terminal, shared
homepage primitives, and the verified `theme-color` metadata fix. No Phase D/E
page redesign. Nothing pushed, merged, or deployed.

## Design summary

- Hero rebuilt as a Geist display composition with the owner name, role,
  headline, verified intro, primary `Explore projects` and `Resume` actions,
  quiet secondary links, and a restrained status ledger. The old full-screen
  hero constraint was removed so the identity strip and work begin within the
  first viewport.
- `identity.sh` keeps its exact commands and behavior, with window chrome,
  larger code typography, a dedicated command row, visible focus, a clear Run
  button, and light/dark styling.
- Identity strip uses real content/GitHub values with tabular numerals and
  honest live/cache/fallback wording.
- Selected work keeps all six featured projects, order, media, links, evidence,
  and notes. Content-first mobile reading order; alternating editorial desktop
  media placement; portrait media constrained into a centered 340px frame so
  aspect ratios stay usable; sentence-case metadata.
- About, Currently, Systems, Credentials, Open Source, and Contact were
  converted to sentence-case Geist hierarchy with hairline structure. The
  real Architecture diagram from the AI Agent Workspace case study is now
  shown in Systems. Verification links present in credential data now appear
  on the homepage compact list.
- Section backgrounds alternate `--bg` and `--surface-1` for rhythm without
  card walls. Blue remains limited to primary action, links, active/index
  marks, focus, and one hero word.

## Screenshots

Before: Phase B homepage (same dark/light tokens, old V2 section composition).

- `before/desktop-viewport-{light,dark}.png`
- `before/desktop-full-{light,dark}.png`
- `before/mobile-viewport-{light,dark}.png`
- `before/mobile-full-{light,dark}.png`
- `before/hero-desktop-{light,dark}.png`
- `before/terminal-desktop-{light,dark}.png`
- `before/selected-work-desktop-{light,dark}.png`
- `before/mobile-nav-{light,dark}.png`

After: final Phase C build. All captures use 1440x900 desktop and 390x844
mobile unless noted.

- `after/desktop-viewport-{light,dark}.png`
- `after/desktop-full-{light,dark}.png`
- `after/mobile-viewport-{light,dark}.png`
- `after/mobile-full-{light,dark}.png`
- `after/hero-desktop-{light,dark}.png`
- `after/terminal-desktop-{light,dark}.png`
- `after/terminal-mobile-{light,dark}.png`
- `after/selected-work-desktop-{light,dark}.png`
- `after/work-top-desktop-{light,dark}.png`
- `after/about-viewport-desktop-{light,dark}.png`
- `after/currently-viewport-desktop-{light,dark}.png`
- `after/systems-viewport-desktop-{light,dark}.png`
- `after/credentials-viewport-desktop-{light,dark}.png`
- `after/open-source-viewport-desktop-{light,dark}.png`
- `after/contact-viewport-desktop-{light,dark}.png`
- `after/mobile-{hero,work,about,currently,systems,credentials,open-source,contact}-{light,dark}.png`
- `after/mobile-nav-{light,dark}.png`
- `responsive-320-light.png`, `responsive-768-light.png`,
  `responsive-1024-light.png`, `responsive-1440-light.png`
- `zoom-200-light.png` (720x450 CSS viewport at DPR 2, equivalent to 200%
  browser zoom on a 1440x900 viewport)

Screenshots were inspected directly during implementation. Issues found and
fixed in this phase: 320px horizontal overflow caused by non-shrinking grid
children (`min-w-0` added to both hero columns); redundant `of 6 public` label
when displayed equals public count; unnecessary `/resume` RSC prefetch from a
`Link` in the hero (converted back to a plain anchor); duplicate
`theme-color` meta tags from combining the Next viewport export with the
pre-paint script (verified bug, fixed by letting the inline pre-paint script
own one runtime meta element).

## Automated verification

### Functional (`functional-results.json`)

131 checks, 131 passed, 0 failed:

- 14 sitemap routes return 200; two invalid routes return 404.
- Public CV PDF returns 200 `application/pdf`; six private CV paths return 404.
- `/api/github` returns normalized JSON (`source=live`, 6 displayed repos).
- Light, Dark, and System themes; persistence after reload and navigation;
  live OS preference changes; storage-unavailable fallback; dark first paint
  before DOMContentLoaded; one theme-color meta; no external runtime requests;
  no console errors/warnings or hydration errors.
- Terminal: static rows, `help`, `whoami`, `study`, `focus`, `status`,
  `contact`, `github`, unknown command, and `clear`.
- All six featured project titles/order, 12 case-study links, 4 repository
  links, and all six evidence disclosures open and retain evidence/notes.
- Contact mailto, copy-email button clipboard write, live announcement, and
  reset timeout; three social links.
- Desktop and mobile navigation targets preserved; mobile menu focus trap,
  inert main/footer, body scroll lock, Escape close, focus restore.
- Reduced motion collapses hero animation, disables smooth scroll, keeps
  content visible; skip link and visible theme-selector focus ring.
- No horizontal overflow at 320, 390, 768, 1024, 1440 in both themes; header
  inner height 72px; hero/terminal fit every width; mobile trigger visibility
  follows the 1024px breakpoint.
- 200% zoom equivalent (720x450 CSS viewport, DPR 2): no horizontal overflow,
  hero visible, mobile menu opens and fits, no console errors.

### Axe-core (`axe-results.json`)

28 runs (home, projects, one case study, credentials, GitHub, resume at
desktop/mobile and light/dark; plus home with all six disclosures open in
both themes/viewports). Axe-core 4.14.1 with WCAG 2.0/2.1/2.2 A/AA:

- 0 violations
- 0 horizontal overflow
- 1 `<h1>` and 1 `<main>` per page
- 0 console errors

### Rendered contrast (`contrast-results.json`)

51 rendered homepage state samples per theme: 0 failures. Lowest text/UI
contrast: light 4.81:1 (project warning/success status), dark 5.17:1 (primary
button white on `--accent-fill`). Hero italic accent, section indexes, project
metadata, links, terminal text/placeholder, stats, credentials, contact, and
footer all pass WCAG AA. The terminal border is decorative and intentionally
low contrast (1.24:1 light / 1.33:1 dark); control borders are handled by
`--control-border` and pass in both themes.

## Performance comparison

Lighthouse 13.8.0, local production-mode server (`VERCEL_ENV=production`).
Three mobile runs and two desktop runs; mobile values are medians.

| Surface | Phase B baseline | Phase C median | Change |
|---|---|---|---|
| Home mobile scores | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | equal |
| Home mobile LCP | 0.9 s | 0.9 s (908 ms) | equal |
| Home mobile TBT | 20 ms | 40 ms (runs 90, 40, 20) | +20 ms, well under 200 ms |
| Home mobile CLS | 0 | 0 | equal |
| Home mobile transfer | 350 KiB | 344 KiB (352,302 bytes) | -6 KiB / -1.7% |
| Home desktop scores | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | equal |
| Home desktop LCP | 0.2 s | 0.2 s (median 256 ms; runs 256, 247 ms) | equal |
| Home desktop TBT / CLS | 0 / 0 | 0 / 0 | equal |
| Home desktop transfer | 418 KiB | 418 KiB (427,767 bytes) | equal |

No new runtime dependencies; `package.json` and lockfile are unchanged.
The transfer decrease came from removing an above-the-fold `Link` prefetch to
`/resume`; the new homepage markup and the 4.2 KiB Systems architecture SVG
did not grow total transfer.

## Known limitations

- Lighthouse and browser checks ran locally in Edge/Chromium only; no Firefox,
  Safari, physical-device, or real-world INP measurements were taken.
- 200% zoom was tested as a 720x450 CSS viewport at DPR 2 (equivalent to
  200% browser zoom on a 1440x900 viewport), not via a physical display zoom.
- Individual pages outside the homepage still use Phase B compatibility
  tokens and V2 layout; Phase D/E own them. Shared `SectionHeading`,
  `ProjectMedia`, and metadata primitives were smoke-tested on projects,
  case study, credentials, GitHub, and resume routes.
- Plain `npm run build` emits `noindex` outside production by design; the
  browser/Lighthouse verification build used `VERCEL_ENV=production`.
- Local branch `portfolio-v3` has not been pushed or deployed.
