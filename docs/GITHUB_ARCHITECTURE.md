# GitHub Architecture — Phase 4A

Server-only GitHub integration for the fixed account `zkafizh`. Dashboard shipped in 4B; homepage/nav integration in 4C.

## Modules

| File | Role |
|---|---|
| `lib/github/normalize.ts` | Pure validation/normalization and statistics. No network, no secrets. Safe to unit-test. |
| `lib/github/server.ts` | Server-only fetching, caching, retry, and fallback. Marked `server-only`. |
| `content/github-types.ts` | Public typed models (profile, repository, statistics, freshness). |
| `content/github-fallback.ts` | Public-only snapshot (2026-12-09) used when live data is unavailable. |
| `app/api/github/route.ts` | Public JSON endpoint returning normalized fields only. |

## Data flow

```text
GitHub REST API (users/zkafizh, users/zkafizh/repos)
  -> lib/github/server.ts (fetch + 1h revalidate + bounded retry)
  -> lib/github/normalize.ts (validate, exclude restricted/empty, stats)
  -> app/api/github/route.ts  OR  future Server Components
  -> browser receives normalized public fields only
```

## Normalization rules

- Requires HTTPS `html_url`; descriptions and topics are treated as untrusted plain text and never rendered as HTML.
- Excludes FinSpace and QR Flow by name, and empty repositories (`size === 0`).
- Forks and archived repositories are kept and classified, not mislabeled as originals.
- Topics are capped at 20. Unavailable fields become `null` / empty.

## Statistics

Derived from normalized data: public repo count (profile), displayed count, originals, forks, archived, stars/forks on originals, newest repos, and primary-language distribution. Language distribution counts repositories by primary language; it is never presented as a share of code written. Byte-level language endpoints were sampled during the audit only; they are not fetched in production to avoid request amplification.

## Caching and resilience

- Next.js fetch cache: `next: { revalidate: 3600 }` on every GitHub request. GitHub is contacted at most about once per hour per deployment instance, not per visitor.
- ETag conditional requests are **not** implemented: the revalidate cache already bounds volume, and the fallback path stays simpler without them.
- Timeouts: 8 s per request via `AbortController`.
- Retries: one bounded retry after 5xx/429, honoring `Retry-After` (capped at 5 s). No retry storms.
- 403/429, 5xx, timeouts, invalid JSON, and empty results fall back to the snapshot with `status.source: "fallback"` and a human-readable message. Partial pagination keeps already-fetched repositories with `status.source: "cache"`.
- The endpoint adds `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.

## Endpoint contract

`GET /api/github` accepts **no** query parameters and always serves `zkafizh`. It cannot be used as a proxy for other users or URLs. Responses contain only normalized public fields — never raw payloads, headers, tokens, or internal errors. Server Components in Phase 4B should prefer calling `getGitHubDataset()` directly; the route exists for client-side or external consumers.

## Token handling

- Optional `GITHUB_TOKEN`, read only in `lib/github/server.ts` on the server.
- Never required to build or run. Without a token the site uses the public 60 req/h budget; with the hourly cache that is ample.
- Never exposed via `NEXT_PUBLIC_*`, client bundles, browser requests, serialized payloads, API responses, logs, docs, or git history. `.env.example` lists the name only.

## Contribution data investigation (not implemented)

- **Pinned repositories:** require the GraphQL API, which needs authentication (anonymous calls return 403). A read-only token with public-repo scope would be needed; the same server-only token can serve it.
- **Contribution calendar:** there is no supported public REST endpoint. The calendar is served by authenticated GraphQL (`contributionCalendar`) for the token owner, or by scraping the profile HTML (fragile, against the spirit of the API). The legacy `ghchart`/third-party mirrors are unofficial and were not adopted.
- **Rate limits:** GraphQL costs are points-based; a cached hourly fetch is still trivial. Privacy: a token-scoped calendar could expose private activity depending on settings, so any future use must filter to public contributions only and label the source.
- **Decision:** do not ship a contribution heatmap in Phase 4. If pinned repos are wanted, add them to the server module behind the same cache/fallback pattern with a documented token scope.

## Live inventory at audit time (2026-12-09)

Public profile: 4 repositories, all original, none forked/archived/empty.

| Repository | Language | Stars/Forks | License | Portfolio status |
|---|---|---:|---|---|
| cinematic-code-lyrics | JavaScript | 0/0 | MIT | Featured project |
| portfolio | HTML | 0/0 | — | Live site source |
| motion-graphics-agent-skill | TypeScript | 1/0 | MIT | Featured project |
| StudentApp | Java | 0/0 | — | Academic exercise |

FinSpace (empty in Phase 1) no longer appears in the public list and is excluded by name regardless. QR Flow remains excluded. Private repositories are never listed.

## Homepage integration (4C)

- `app/page.tsx` is now an async Server Component that calls `getGitHubDataset()` once and passes the result to `IdentityStrip` and `OpenSource`. No client fetching; no duplicate requests (fetch cache dedupes within the hour).
- Rendering: `/` is static with `revalidate: 1h` (build output `○ / 1h`), same as `/github`. The page does not become per-request dynamic. Local `next start` behavior does not guarantee identical Vercel ISR timing.
- Identity strip counts come from the dataset (`displayedRepos`); the strip label switches between “Live · hourly refresh” and “Snapshot · …” by source.
- Homepage Open Source (06) shows displayed/public counts, original stars, language count, featured repos, freshness, and the `/github` CTA. No homepage activity timeline is rendered: with four repositories the activity is already fully visible on `/github`, and a homepage timeline would duplicate pushed-date metadata without new information. Detailed activity stays on `/github`.
- Navigation: `/github` appears once in desktop and mobile nav; the duplicate external GitHub buttons were removed.

## Cache investigation (4D, 2026-12-09)

Isolated worktree reproduction (clean `.next`, bad-token server):

- `/api/github` correctly returned fallback immediately.
- `/` and `/github` initially kept serving the build-time “Live” HTML because the pages were prerendered at build time and the fetch Data Cache persisted across restarts in the same `.next` directory. With route-level `revalidate = 3600` added in 4D, a freshly built bad-token deployment prerenders the snapshot correctly and serves it (“Snapshot · GitHub unavailable”, snapshot date visible). Environment/token changes therefore take effect on the next build or hourly regeneration — they are not instant.
- Honest wording: success is now labelled “GitHub API · hourly refresh” (never “Live”), fallback is “Snapshot · GitHub unavailable”, and the identity strip mirrors the source. `fetchedAt` is the fetch time for live/cache datasets only; fallback uses the snapshot date. Hourly revalidation is a target interval, not a guaranteed maximum data age (stale content can persist past one hour when upstream fails or regeneration is throttled).
- Verified locally on `next start`. Identical Vercel ISR/Data Cache behavior still requires preview-deployment testing (Phase 6).
