# Phase 2 evidence

This records the Phase 2 visual state. It is superseded by the Phase 2.1 refinement in `docs/evidence/phase-2.1/`.

Captured 2026-12-09 from the local production build at `http://127.0.0.1:3100`.

The build was served with:

```bash
npm run build
npm run start -- -p 3100
```

These are real browser screenshots, not mockups. Each required viewport is captured at exactly the stated size.

| File | Size | What it shows |
|---|---|---|
| `desktop-1440x900.png` | 1440×900 | Hero at desktop |
| `laptop-1366x768.png` | 1366×768 | Hero at laptop |
| `tablet-768x1024.png` | 768×1024 | Hero and start of work at tablet |
| `mobile-390x844.png` | 390×844 | Hero at mobile |
| `mobile-menu-390x844.png` | 390×844 | Open mobile navigation |
| `work-1440x900.png` | 1440×900 | Selected-work heading and first project |
| `about-1440x900.png` | 1440×900 | About heading, portrait, and bio |
| `lighthouse-summary.json` | — | Recorded Lighthouse category scores and metrics |

Context:

- Viewport width equals document width at every capture; no horizontal overflow.
- No browser console errors or uncaught exceptions.
- The full page is longer than these viewport captures. Section captures are supporting evidence, not substitutes for the four required sizes.
- Lighthouse and axe results are recorded in [`docs/TESTING.md`](../../TESTING.md).
