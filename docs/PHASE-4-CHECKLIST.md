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
