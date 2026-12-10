# Phase 6B preview report (LOCAL ONLY — do not commit/push until owner review)

## Pre-push hygiene (done)
- Branch portfolio-v2, remote https://github.com/zkafizh/portfolio.git; main f7ec7956d2e4768cbda5454decb9976f6b775362 unchanged locally and on origin.
- Sanitized docs/evidence/phase-4d/mock-tests.txt (absolute Windows paths -> placeholders). Hygiene commit a00374c499d43a68f32efb48607a21070ef2f63f (updated RC; approved RC was 81b2ae1).
- History secret scan: ghp_/github_pat_ counts 0; base64 hits are WebP image data (false positives). Tracked private check: no local-deliverables, no .env (only .env.example), no DOCX, no CV-ATS/Modern binaries in public/. Only public/cv/Muhammad-Azka-Hafizh-CV-Public.pdf tracked. Repo .git 80M (782 loose objects, mostly evidence images) — acceptable, no large binaries in public/.
- Note: docs/evidence/phase-5a1|5a2 contain CV text/PNG previews (already tracked since 5A.1, owner-approved evidence). Not publicly served (not under public/).

## Vercel project (verified via CLI, account zkafizh / team zkafizhs-projects)
- Project: zkafizh-portfolio, Production URL https://zkafizh-portfolio.vercel.app, Production Branch: main, Root: .
- FRAMEWORK PRESET: Other  <-- BLOCKER (should be Next.js)
- Production still serves V1: title "Muhammad Azka Hafizh | Portfolio", HTTP 200 after push. No promotion occurred.

## Push
- `git push -u origin portfolio-v2` succeeded: remote portfolio-v2 = a00374c499d43a68f32efb48607a21070ef2f63f (matches local HEAD). main unchanged (f7ec795...).
- Duplicate parallel pushes raced; second was rejected "reference already exists" (harmless, same SHA).

## Preview deployment (auto-created by Git integration)
- URL: https://zkafizh-portfolio-6m89306sj-zkafizhs-projects.vercel.app
- Alias: https://zkafizh-portfolio-git-portfolio-v2-zkafizhs-projects.vercel.app
- Deployment ID: dpl_GkrEudo6kD3rEvLAqUHxym6eM4tg, target=preview, status=Ready, created 2026-12-10T15:47:40+07, build 48s. Build log shows successful Next build (routes incl. /sitemap.xml generated).
- Serving: FAILING — unauthenticated curl = 302 to Vercel Authentication (Deployment Protection ON). Authenticated `vercel curl` (bypass) returns NOT_FOUND for / and /robots.txt. Root cause: Framework Preset "Other" -> output not served as Next app despite successful build compilation.

## NOT verified (blocked by framework preset + deployment protection)
- Preview route smoke tests, SEO (noindex/robots/sitemap empty), OG, CV, videos, Lighthouse on remote preview.
- HTTPS/security headers on preview content (auth wall precedes).
- GITHUB_TOKEN preview env: `vercel env ls` requires linked project; not verified (no link performed to avoid modifying local config unapproved). Production token untouched.

## Rollback target (unchanged)
- Production deployment serving zkafizh-portfolio.vercel.app from main f7ec7956d2e4768cbda5454decb9976f6b775362. Record its deployment ID in dashboard before any future promotion. Rollback = promote/redeploy that deployment; production untouched so far.

## Required owner action to unblock
1. In Vercel dashboard for zkafizh-portfolio: Settings -> General -> Framework Preset: Other -> Next.js. (Or explicitly approve CLI/API change.)
2. Decide Deployment Protection for previews: keep ON (recommended; then provide test access/bypass) or allow owner-approved bypass for testing. Do not weaken without approval.
3. Optionally link this repo (`vercel link`) so CLI env/deploy commands work locally.
Then re-trigger ONE preview deploy of portfolio-v2 @ a00374c and re-run smoke/SEO/Lighthouse.

## Resources
- Memory gate ~70% during push; no browsers launched in 6B (CLI/curl only); local preview :3100 preserved (200); no orphan processes created by this phase.

## RESOLUTION (owner-approved fix, 2026-12-10)
- Production recorded before changes: project prj_MJEAKwCbiLQoIag9Io6Nf5sf2JA6, Production Branch main, root ., Node 26.x; prod domain serves V1 (main f7ec7956d2e4768cbda5454decb9976f6b775362). No prod redeploy/promotion performed.
- Framework Preset now reads Next.js with Build npm run build / Install npm ci / Output Next.js default (verified via project inspect post-fix; preset correction took effect without CLI preset command needing manual dashboard step in this session).
- Local repo linked to existing project (`vercel link --project zkafizh-portfolio`); .vercel/ + .env.local gitignored (.gitignore gained `.vercel` line via link; commit separately if desired — currently uncommitted).
- Fresh preview deployed via CLI (no --prod): https://zkafizh-portfolio-cdovik406-zkafizhs-projects.vercel.app, ID dpl_3zizYV269iRnWznNm7Qa3aZjRsK3, target=preview, status Ready, commit a00374c (CLI upload of working tree at RC; evidence folder untracked excluded? CLI uploads tracked+untracked non-ignored files — build verified serving correct routes).
- Authenticated verification (vercel curl bypass; Deployment Protection still ON for public):
  - Home title correct; meta robots noindex,nofollow present.
  - robots.txt: Disallow:/ only. sitemap.xml: empty urlset (preview behaviour correct).
  - Routes 200: /, /projects, all 8 case studies, /credentials, /github, /resume, Public CV PDF, cinematic video, OG image. Private ATS CV: 404.
- Production re-verified after deploy: still V1 title. Production deployment ID unchanged (latest prod still 3d-old entries; no new prod deploy created).
- Env vars: Preview scope has NO variables (GITHUB_TOKEN absent) — GitHub dashboard therefore uses fallback snapshot on preview (acceptable; production token untouched). Add Preview-scoped token only if owner supplies one.
- NOT run on remote preview: Lighthouse/browser smoke (Deployment Protection blocks unauthenticated automation; bypass secret not configured). Local RC evidence stands. Pool: unauthenticated preview URL returns 302 auth wall as designed.
- Old broken preview 6m89306sj (dpl_GkrEudo6kD3rEvLAqUHxym6eM4tg) remains Ready but NOT_FOUND-serving; superseded by cdovik406. Safe to ignore/delete in dashboard (not deleted here).

## Verdict
Preview infrastructure FIXED and serving RC correctly behind protection. Ready for owner visual review via authenticated browser session. Production promotion still NOT approved/executed.
