# Progress — Portfolio V2

## Current status

Phase 5A complete on `portfolio-v2`. No push, merge, or deployment.

| Phase | Status | Notes |
|---|---|---|
| 1 — Audit and discovery | Complete | Six docs; baseline measured |
| 2 — Design system and shell | Complete | Next.js scaffold, tokens, typed content, responsive shell |
| 2.1 — Visual refinement | Complete | Personal hero, terminal, identity strip, selected-work and copy refinement |
| 3A — Project explorer | Complete | `/projects` search, filters, sort (`f99d628`) |
| 3B — Case studies | Complete | 8 SSG detail routes, galleries, prev/next (`7f60849`) |
| 3C — Credential inventory | Complete | 12 typed records; staged derivatives outside git (`061acad`) |
| 3D — Credentials UI | Complete | `/credentials`, dialog, homepage section, nav (`2dcfe31`) |
| 3E — Final audit | Complete | Axe/responsive/Lighthouse medians, clean-checkout build, docs |
| 4A — GitHub data architecture | Complete | Server-only module, endpoint, fallback (`4A` commit) |
| 4B — GitHub dashboard UI | Complete | `/github` page, explorer, featured, languages |
| 4C — Homepage integration | Complete | Open Source section, nav, live identity strip |
| 4D — GitHub audit | Complete | Cache/security/resilience audit; honest freshness labels |
| 5A — CV and resume | Complete | `/resume`, gated PDF, DOCX deliverable |
| 5B — SEO/OG | Not started | Awaiting approval |
| 5C — Visual polish | Not started | Awaiting approval |
| 5D — Media showcase | Not started | Awaiting approval |
| 6 — Release prep | Not started | Depends on Phase 5 and owner approval |

Production remains V1 on `main`. V2 exists only on `portfolio-v2`.

## Phase 2.1 outputs

- Hero now leads with Muhammad Azka Hafizh, President University, and the computing-student role.
- Retained "Building software. Exploring intelligence." with cleaner responsive line composition.
- Replaced the hero code image with a lightweight technical terminal:
  - initial `whoami`, `study`, `focus`, `status` output;
  - limited `help`, `contact`, `github`, and `clear` commands;
  - native form semantics, labelled input, live output, 44px input/button targets.
- Added Explore my work, View GitHub, and About me calls to action.
- Added a verified technical identity strip: 05 selected projects, 04 public repositories with source, 03 active builds, GitHub profile.
- Reworked selected-work copy to the approved "Selected work." / "Real-world ideas, built into software." language.
- Corrected all project dates to verified 2026 ranges.
- Replaced the Survive preview with the Barcode Sweep capture and corrected alt/caption.
- Added media borders, top alignment, Stack labels, active feedback, and hover/focus imagery.
- Moved evidence and publication restrictions into per-project case-study disclosures.
- Reduced desktop page height from 10,560 px to 10,135 px while adding the identity strip and terminal.
- Updated the hero reveal to transform-only so content is visible at first paint.

## Phase 2.1 verification

| Check | Result |
|---|---|
| `npm run build` | Pass |
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| axe at 1440 / 768 / 390 | 0 violations |
| Browser console / uncaught errors | 0 |
| Horizontal overflow | None at 1440, 1024, 768, 390 |
| Lighthouse mobile | 100 / 100 / 100 / 100 |
| Lighthouse desktop | 100 / 100 / 100 / 100 |
| Mobile LCP | 0.9 s |
| Desktop LCP | 0.3 s |
| CLS | 0 |
| Transfer | 321 KiB mobile / 340 KiB desktop |
| Terminal | `help`, `whoami`, `clear` verified |
| Mobile menu | Focus trap, Escape, inert background, focus return verified |
| Reduced motion | content visible; smooth scrolling off |

Full details are in `docs/TESTING.md`; screenshots are in `docs/evidence/phase-2.1/`.

## Phase 3 outputs (3A–3E)

- Project explorer at `/projects`: search by title/summary/stack, seven discipline filters, featured/newest/name sort, announced counts, empty state.
- Eight project case studies at `/projects/[slug]` with objectives, architecture flows, challenges, verified testing rows, real screenshot galleries, limitations, related projects, and prev/next navigation.
- Credentials inventory: 12 records in `content/credentials.ts` (6 featured) with sanitized derivatives in `public/credentials/`; handwritten signatures redacted, printed names and the Thunderbird issued spelling preserved.
- Credentials page at `/credentials` with search, category filters, newest sort, on-demand preview dialog, and a compact homepage section; organizational experience integrated into About.
- Final audit: axe 0 violations across routes, responsive checks at six widths, Lighthouse medians at targets, isolated clean-checkout `npm ci` + build passing without staging or local sources.

## Phase 4A outputs

- Server-only GitHub module (`lib/github/server.ts`) with 1-hour revalidation, 8s timeouts, one bounded retry, and snapshot fallback.
- Pure normalization/statistics (`lib/github/normalize.ts`): restricted (FinSpace, QR Flow) and empty repos excluded; forks/archived classified.
- Public endpoint `GET /api/github` for the fixed `zkafizh` account only; no proxy behavior, no secrets in responses or bundles.
- Refreshed fallback snapshot (2026-12-09): 4 public originals, 1 star total.
- Contribution/pinned investigation documented in `docs/GITHUB_ARCHITECTURE.md`; no heatmap implemented.

## Phase 4B outputs

- `/github` server-first page: profile summary (public vs displayed counts distinguished), featured repositories with case-study links, and a freshness banner (live/cache/snapshot).
- Repository explorer: search (name/description/language/topics), language filter, All/Originals/Forks, sort by recent/stars/name, live count, empty state/reset.
- Language distribution labelled “Primary languages by repository” with counts and percentages; no charting dependency.
- Partial pagination now serves the complete snapshot instead of misleading partial totals.

## Decisions made

1. **Keep the terminal lightweight:** no external terminal package, a small local command set, no network requests.
2. **Live GitHub data (Phase 4A):** the identity strip remains a checked snapshot; `/github` and `/api/github` use the live server module with snapshot fallback.
3. **Case-study pattern:** native `<details>` disclosures now hold evidence and publication notes. Full routes remain Phase 3.
4. **Date correction:** Survive is 2026 based on its Git history, not 2025–2026.
5. **No production changes:** `main`, V1, and the deployment remain untouched.

## Remaining limitations

- Final mobile performance is 100; LCP improved from 2.3 s to 0.9 s. Mobile TBT varied between 50 and 180 ms across runs because of terminal hydration; the final run measured 50 ms. Real-device performance remains untested.
- No project detail routes, All Projects filter, or GitHub API yet.
- No Safari/Firefox, physical phone, or 200% zoom verification.
- Survive, PPM, and Canteen still have no public links.
- Team contribution splits remain undocumented.
- No CV PDF, OG image, robots, sitemap, or JSON-LD yet.
- Lighthouse measured locally, not on Vercel.

## Next action

Await Phase 4 approval. Do not begin GitHub integration or deployment without approval.
