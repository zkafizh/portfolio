# Phase 2.1 evidence

Captured 2026-12-09 from the local production build at `http://127.0.0.1:3100`.

```bash
npm run build
npm run start -- -p 3100
```

These are actual browser screenshots, not mockups.

| File | Size | What it shows |
|---|---|---|
| `desktop-hero-1440x900.png` | 1440×900 | Desktop hero with personal identity, terminal, and CTAs |
| `mobile-hero-390x844.png` | 390×844 | Mobile hero |
| `selected-work-1440x900.png` | 1440×900 | Refined selected-work header and first project row |
| `technical-identity-1440x900.png` | 1440×900 | Technical identity strip |
| `full-homepage-1440.png` | 1440×10135 | Full homepage |
| `lighthouse-summary.json` | — | Final Lighthouse category scores and metrics |

## Visual changes from Phase 2

**Hero**

- Added Azka Hafizh's name, President University, and computing-student role above the retained headline.
- Replaced the dark code still with an accurate technical terminal: `whoami`, `study`, `focus`, `status`, plus limited `help`, `contact`, `github`, and `clear` commands.
- Added three CTAs: Explore my work, View GitHub, About me.
- Rebalanced the desktop split from 8/4 to 7/5, with a 6/6 tablet split.
- Changed the hero reveal to transform-only so the headline is not hidden from first paint.
- Reduced hero and section padding.

**Identity**

- Added a compact, verified technical strip: 05 selected projects, 04 public repositories with source, 03 active builds, and the GitHub profile.
- The repository count is a checked snapshot (`2026-12-09`), not a live API value.

**Selected work**

- Replaced "Five projects, built to be inspected." with "Selected work." and the approved "Real-world ideas, built into software. A collection of projects across software engineering, AI automation, and creative technology."
- Corrected project dates to verified 2026 ranges.
- Switched the Survive preview to the Barcode Sweep capture and corrected its alt/caption.
- Added project-media borders, top alignment, a Stack label, active button feedback, and image hover/focus treatment.
- Moved evidence and publication restrictions into per-project case-study disclosures.
- Added an explicit but lightweight case-study pattern without shipping Phase 3 detail routes.

**Copy and density**

- Rewrote the hero and About ledes in a more personal voice.
- Removed internal phase language from Currently.
- Reduced desktop page height from 10,560 px to 10,135 px while adding content.

## Verification

| Check | Result |
|---|---|
| Build | Pass |
| TypeScript | 0 errors |
| Lint | 0 warnings/errors |
| axe at 1440 / 768 / 390 | 0 violations |
| Console / uncaught errors | 0 |
| Horizontal overflow | None at 1440, 1024, 768, 390 |
| Skip link | Focuses `<main>` |
| Mobile menu | Focus trap, Escape, inert background, focus return verified |
| Terminal | `help`, `whoami`, and `clear` verified |
| Reduced motion | CSS animation collapses; content remains visible |

## Lighthouse comparison

| Category | Phase 2 mobile | Phase 2.1 mobile | Phase 2 desktop | Phase 2.1 desktop |
|---|---:|---:|---:|---:|
| Performance | 98 | **100** | 100 | **100** |
| Accessibility | 100 | **100** | 100 | **100** |
| Best practices | 100 | **100** | 100 | **100** |
| SEO | 100 | **100** | 100 | **100** |

| Metric | Phase 2 mobile | Phase 2.1 mobile |
|---|---:|---:|
| LCP | 2.3 s | **0.9 s** |
| TBT | 70 ms | 50 ms |
| CLS | 0 | 0 |
| Transfer | 344 KiB | **321 KiB** |

The hero image removal cut LCP and transfer weight. The terminal adds hydration work; mobile TBT varied between 50 and 180 ms across runs, with the final run at 50 ms. Lighthouse was measured against a local production server, not Vercel.

## Full-page composition

The full page is 1440×10,135. It includes the hero, identity strip, five selected-work rows, About, Currently Building, the systems case study, Contact, and footer. The full-page capture was taken after scrolling through the document to load lazy images.
