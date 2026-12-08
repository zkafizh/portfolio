# Progress — Portfolio V2

## Current status

Phase 1 complete on `portfolio-v2`. No production changes, no migration, no deployment.

| Phase | Status | Notes |
|---|---|---|
| 1 — Audit and discovery | Complete | Six docs; baseline measured; branch created |
| 2 — Design system and shell | Not started | Awaiting approval |
| 3 — Homepage and showcase | Not started | Depends on Phase 2 and content decisions |
| 4 — GitHub and case studies | Not started | Depends on Phase 3 |
| 5 — Polish | Not started | Depends on Phase 4 |
| 6 — Release prep | Not started | Depends on Phase 5 and owner approval |

## Phase 1 outputs

- `docs/AUDIT.md` — current implementation, measured baseline, architecture decision, risks.
- `docs/PROJECT_INVENTORY.md` — GitHub and local inventory, featured recommendation, missing assets.
- `docs/DESIGN_SYSTEM.md` — proposed editorial visual direction and tokens.
- `docs/ROADMAP.md` — Phase 2–6 plan, verification gates, deployment policy.
- `docs/TESTING.md` — Lighthouse/axe/manual baseline and future test gates.
- `docs/PROGRESS.md` — this file.

Branch: `portfolio-v2`, created from clean `main`. The Phase 1 documentation is committed locally; it has not been pushed.

## Verified baseline

| Check | Result |
|---|---|
| Lighthouse mobile | 99 performance / 90 accessibility / 96 best practices / 100 SEO |
| Lighthouse desktop | 99 / 90 / 96 / 100 |
| Mobile LCP | 1.8 s |
| Desktop LCP | 0.9 s |
| Transfer | 473 KiB |
| axe critical | `aria-required-children` on social lists |
| axe serious | contrast failures from `#5a5a6a` small text |
| No-JS | 10 timeline/project blocks hidden |
| Mobile menu | off-screen links focusable; no focus trap |
| Light theme | invalid token; logo white-on-white |
| Favicon/robots/sitemap | 404 |
| Private data | no secrets found; public phone number flagged |

Full evidence is in `docs/TESTING.md`.

## Decisions made in Phase 1

1. **Migration is justified.** Next.js App Router + TypeScript + Tailwind + Motion + Lucide on Vercel, with mostly server-rendered static content and a server-only GitHub route.
2. **Design direction:** dark-first editorial "Field Notes / Signal"; Instrument Serif + Manrope + JetBrains Mono; ember accent; no glow/glass/card wall.
3. **Featured set:** Survive the Random Chaos, Cinematic Code Lyrics, Motion Graphics Agent Skill, PPM Printing Service, Campus Canteen. Canteen drops to All Projects if only four slots are approved.
4. **Truthfulness rule:** no unverified hardware, QR Flow, project counts, experience claims, or team attribution.
5. **Deployment rule:** `main` stays production; no merge/deploy without approval.

## Blockers and owner decisions

| Decision | Needed before |
|---|---|
| Approve or reject Next.js migration | Phase 2 |
| Approve featured set and visual direction | Phase 3 |
| Publish Survive repo/experience or approve a gameplay capture | Phase 3 |
| Publish PPM/Canteen repos or approve screenshot-only case studies | Phase 3 |
| Provide contribution statements for team projects | Phase 3 |
| Supply or drop QR Flow / Gas hardware evidence | Phase 3 |
| Remove or keep the public phone number | Phase 3 |
| Approve dark-only launch | Phase 5 |
| Approve CV creation/download | Phase 3 |
| Choose Vercel vs GitHub Pages canonical URL | Phase 6 |

## Next action

Stop. Await Phase 2 approval. When approved, start with the Next.js scaffold, tokens, content schema, and a static shell proof; do not implement the final homepage until the design proof passes the Phase 2 gates.
