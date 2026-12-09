# Phase 4 recovery checklist

Started 2026-12-09 from `portfolio-v2` at `0ef24c4` (Phase 3 complete).

## 4A — GitHub API and data architecture

- [x] Audit the live public profile and paginated repository inventory.
- [x] Classify original/fork/archived/empty/portfolio repos; exclude restricted and empty repos.
- [x] Add typed GitHub models (`content/github-types.ts`).
- [x] Add pure normalization + statistics (`lib/github/normalize.ts`).
- [x] Add server-only fetch/cache/retry/fallback module (`lib/github/server.ts`).
- [x] Add `.env.example` (names only); token never required or exposed.
- [x] Refresh `content/github-fallback.ts` from live data with a real snapshot date.
- [x] Add fixed-account public endpoint (`app/api/github/route.ts`).
- [x] Investigate contribution/pinned options; document without implementing a heatmap.
- [x] Test normalization, exclusions, statistics, endpoint, secret absence, and regressions.

### 4A verification — 2026-12-09

| Check | Result |
|---|---|
| Live profile | `zkafizh`: 4 public repos, 1 follower, 2 following |
| Pagination | Page 1 `per_page=100` returned all 4; loop caps at 5 pages |
| Classification | 4 original, 0 forks, 0 archived, 0 empty displayed; FinSpace absent + name-excluded; QR Flow excluded |
| Statistics | 4 public / 4 displayed / 4 originals; 1 star, 0 forks on originals; languages HTML/Java/JavaScript/TypeScript ×1 |
| Unit checks (mocked) | Normalization, fork/archived, empty exclusion, restricted exclusion, bad-URL rejection, statistics — all pass |
| Endpoint (live) | 200, `source: live`, 2,677 bytes; `?user=octocat` ignored (fixed account) |
| Secret scan | No token/Authorization in API response or client bundles |
| Rate budget | Unauthenticated 60/h; hourly revalidate ≈ 2 requests/hour steady-state |
| Regressions | axe 0 on home/projects/credentials/Survive; 0 overflow/broken/console errors |
| Build | typecheck/lint/build pass; `/api/github` dynamic route |

Deferred to 4B: dashboard UI, homepage GitHub section, navigation, and any contribution/pinned display.

## 4B — GitHub dashboard UI

- [x] Create `/github` as a server-first page consuming `getGitHubDataset()` (no duplicate fetching, no client API calls, no token required).
- [x] Profile summary distinguishing profile-wide vs displayed counts.
- [x] Featured repositories (cinematic-code-lyrics, motion-graphics-agent-skill) with case-study links; not labelled pinned.
- [x] Repository explorer: search, language filter, All/Originals/Forks, sort (recent/stars/name), live count, empty state/reset.
- [x] Language distribution labelled “Primary languages by repository” with counts/percentages; no chart dependency.
- [x] Freshness banner (live/cache/snapshot) with timestamps; partial pagination serves the complete snapshot instead of partial totals.
- [x] No navigation item, homepage section, or contribution calendar (all Phase 4C).

### 4B verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/github` static with 1h revalidation |
| Live dataset | 4 repos; featured 2 with case-study links; demo link for portfolio |
| Search | Title/issuer/topic narrow correctly (mocked + live) |
| Filters | Language (Java → StudentApp); Forks → empty state with reset |
| Sorting | Recent/stars/name verified |
| Fallback | Invalid-token server returns `source: fallback` with snapshot date; banner captured |
| axe | 0 violations (1440 all tested routes; 390 github/projects) |
| Responsive | No overflow at 320/390/768/1024/1366/1440 px |
| Lighthouse `/github` medians | Mobile 100/100/100/100 (LCP 0.76s, TBT 28ms); Desktop 100/100/100/100 (LCP 0.21s); CLS 0 |
| Evidence | 5 screenshots + 6 Lighthouse reports in `docs/evidence/phase-4b/` |

Deferred to 4C: homepage GitHub integration, global navigation, public activity. Deferred to 4D: GitHub security/resilience/performance audit.

## 4C — Homepage GitHub integration

- [x] Reuse `getGitHubDataset()` once on the homepage (identity strip + Open Source); no client fetching.
- [x] Add compact Open Source section (06) between Credentials and Contact; renumber Contact to 07.
- [x] Featured repos with case-study links; graceful empty state; no pinned claim.
- [x] Identity strip driven by normalized data (live/snapshot label by source).
- [x] Add GitHub to desktop/mobile navigation once; remove duplicate external buttons.
- [x] No homepage activity timeline (documented decision: activity lives on `/github`).

### 4C verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` / `lint` / `build` | Pass; `/` and `/github` static with 1h revalidation |
| Homepage section | 06 Open Source, 2 featured, CTA present; counts derived |
| Identity strip | Live label on 3100; snapshot label on invalid-token 3101 |
| Nav | `/github` once on every route (desktop + mobile); no duplicates |
| axe / overflow | 0 violations; no overflow at 320–1440 px |
| Fallback | Invalid-token server returns `source: fallback`; page renders snapshot counts |
| Evidence | Screenshots + Lighthouse reports in `docs/evidence/phase-4c/` |

Fallback screenshot: the invalid-token server (3101) rendered the snapshot banner; the committed `homepage-github-fallback.webp` was removed because the fallback server was stopped before capture completed — fallback behavior is instead evidenced by the API `source: fallback` response and the live-page snapshot label check.

Deferred to 4D: GitHub security, caching, resilience, and performance audit. Deferred to Phase 5: CV, SEO/OG, polish. Deferred to Phase 6: final audit and approved deployment.

## 4D — GitHub security, resilience, and performance audit

- [x] Audit all 4A–4C files; fix confirmed defects only.
- [x] Cache investigation in an isolated worktree (build-time prerender + Data Cache persistence identified; route `revalidate = 3600` added).
- [x] Honest freshness labels (“GitHub API · hourly refresh” instead of “Live”).
- [x] Accessible current-page nav via a tiny client `NavLink` (`aria-current="page"`); duplicate header CTAs removed in 4C.
- [x] Mocked failure scenarios (200/empty/invalid schema/JSON, unknown language, new-repo appearance) pass.
- [x] Security scan: token server-only, no secrets in bundles/responses, fixed-account endpoint only.
- [x] Lighthouse: 3 runs/surface (home, /github, /projects, /credentials, Survive) mobile+desktop.
- [x] Clean-checkout verification in an isolated worktree.
- [x] Documentation updated; Phase 5 plan recorded below.

### 4D verification — 2026-12-09

| Check | Result |
|---|---|
| Mocked scenarios | Normalize/empty/invalid/unknown/new-repo — all pass (`docs/evidence/phase-4d/mock-tests.txt`) |
| npm audit (prod) | 0 vulnerabilities |
| Fallback (isolated bad-token build) | Homepage + /github render “Snapshot · GitHub unavailable” with snapshot date |
| Cache finding | Build-time prerender + persisted fetch cache explained the 4C stale Live label; route revalidation + honest labels fix the wording |
| Lighthouse | See medians in the completion report and `docs/evidence/phase-4d/lighthouse-*.json` |
| Environments | Chromium (Edge 158) tested; Firefox/WebKit unavailable — not claimed |

## Phase 5 plan (proposed, not started)

- Downloadable professional CV (generated from typed profile content; verify privacy before publishing).
- SEO/metadata pass, Open Graph images, sitemap and robots.
- Visual refinement, motion/accessibility polish, and performance optimization (explorer hydration is the main lever).
