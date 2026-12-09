# Progress — Portfolio V2

## Current status

Phase 2 complete on `portfolio-v2`. No push, merge, or deployment.

| Phase | Status | Notes |
|---|---|---|
| 1 — Audit and discovery | Complete | Six docs; baseline measured |
| 2 — Design system and shell | Complete | Next.js scaffold, tokens, typed content, responsive homepage shell, evidence |
| 3 — Homepage and showcase | Not started | Awaiting approval; detail routes, All Projects, filters |
| 4 — GitHub and case studies | Not started | Depends on Phase 3 |
| 5 — Polish | Not started | Depends on Phase 4 |
| 6 — Release prep | Not started | Depends on Phase 5 and owner approval |

Production remains V1 on `main`. V2 exists only on `portfolio-v2`.

## Phase 2 outputs

- Next.js 16.5.1 App Router scaffold with TypeScript and Tailwind CSS 4.
- `app/globals.css` with the approved dark-only tokens, type styles, focus states, and reduced-motion handling.
- `next/font` loading for Instrument Serif, Manrope, and JetBrains Mono.
- Typed content layer: `content/types.ts`, `profile.ts`, `projects.ts`, `currently.ts`, `github-fallback.ts`.
- Responsive shell: header, mobile menu with focus trap, hero, selected work, about, currently, sanitized systems case study, contact, footer, 404.
- Five featured projects in order:
  1. Survive the Random Chaos
  2. Cinematic Code Lyrics
  3. Motion Graphics Agent Skill
  4. PPM Printing Service System
  5. Campus Canteen
- AI Agent Workspace systems case study, sanitized.
- 3D Coin Collector in Currently Building.
- Gas Leak Alert content record, labelled simulated prototype and not featured.
- Optimized project media and portrait; no third-party music or unauthorized media.
- Evidence screenshots at 1440×900, 1366×768, 768×1024, 390×844, plus menu and section captures.

## Phase 2 verification

| Check | Result |
|---|---|
| `npm run build` | Pass |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| axe at 1440 / 768 / 390 | 0 violations |
| Browser console / uncaught errors | 0 |
| Horizontal overflow | None at 1440, 1366, 1024, 768, 390 |
| Lighthouse mobile | 98 / 100 / 100 / 100 |
| Lighthouse desktop | 100 / 100 / 100 / 100 |
| Mobile LCP | 2.3 s |
| Desktop LCP | 0.3 s |
| CLS | 0 |
| Transfer | 344 KiB mobile / 346 KiB desktop |
| Reduced motion | CSS transitions collapse; content stays visible |
| Mobile menu | Escape closes, focus trap works, background inert, focus returns |
| Skip link | Focuses `<main>` |

Full details and limitations are in `docs/TESTING.md`.

## Decisions made

1. **Next.js migration:** implemented; static homepage, server components by default.
2. **Dark-only:** no light theme shipped.
3. **Five featured projects:** implemented as an editorial index, not a card wall.
4. **Private/local work:** described without repository links; no private names or URLs.
5. **AI Agent Workspace:** sanitized systems case study; no private paths, credentials, or transcripts.
6. **Contact:** phone removed; email copy interaction added.
7. **Motion:** used only for the mobile menu; all other motion is CSS.
8. **Deployment:** no production changes.

## Remaining limitations

- Phase 2 has no project detail pages, All Projects filters, or GitHub dashboard.
- Lighthouse was measured against a local production server, not Vercel.
- Screenshots cover the hero and selected sections, not every route.
- Mobile LCP is 2.3 s in the latest run; performance scored 98, above the 95 gate but below the V1 99 baseline.
- Safari/Firefox, real phones, and 200% zoom were not tested.
- No CV PDF, OG image, robots, sitemap, or JSON-LD yet.
- Team contribution splits remain undocumented.
- Survive, PPM, and Canteen still have no public links.
- Private repositories and third-party media remain out of scope.

## Next action

Await Phase 3 approval. Phase 3 covers the full homepage content, All Projects with search/filter, project detail routes, and media/case-study completion. Do not begin Phase 3 or deploy.
