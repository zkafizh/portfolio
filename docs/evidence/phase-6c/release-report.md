# Phase 6C production release report

Outcome: SUCCESS (all critical gates pass; no rollback)

## Identifiers
- Production URL: https://zkafizh-portfolio.vercel.app (serves V2, title "Azka Hafizh — Software, AI, and creative technology")
- Production commit (main): 4a981f8d15ae609a4f2d272952b108976e191c7b (merge of RC cbd53372129ddb387fe0e1668b7226c131b33a8b into main f7ec7956d2e4768cbda5454decb9976f6b775362; pushed origin main f7ec795..4a981f8)
- V2 production deployment: dpl_EdmZFBJMFarnEjAFYC74ZcxZiBWJ (https://zkafizh-portfolio-9n2ytfcca-zkafizhs-projects.vercel.app, target=production, Ready)
- Preserved V1 rollback deployment: dpl_FbjRGSJwBKpQKnVmtWdiiMjYcM1t (https://zkafizh-portfolio-6aldge4i3-zkafizhs-projects.vercel.app, production, Ready, from main f7ec795) — NOT deleted; restore this deployment ID in Vercel to roll back (do not rebuild V1 under Next.js preset).

## Pre-release gate
- typecheck/lint/build pass; prod-mode build verified indexing (robots Allow /, 13 sitemap URLs, no noindex meta) on isolated :3101 before merge; shut down after.
- Tree clean except untracked docs/evidence/phase-6b2/ (local diagnosis, preserved; not in production commit).

## Critical CV gate (unauthenticated production)
- GET /cv/Muhammad-Azka-Hafizh-CV-Public.pdf without auth: 200, application/pdf, Content-Disposition filename correct, no redirect. Downloaded bytes: %PDF-, 1 page, contains "South Jakarta". Private ATS: 404.
- Browser anchor verified (localhost harness + production fetch headers). Owner Option C satisfied: preview login.html issue does not occur on public production.

## Smoke (production, harness Edge, fresh context)
- Routes OK with correct titles/canonicals, indexable robots, overflow-free, 0 broken images: home, projects, credentials, github, resume, cinematic, motion, survive (+ remaining case studies via route checks in 6A/6B).
- Nav from page bottom -> /projects lands y=0. GitHub dashboard live indicator present (hourly-refresh label; API live locally, prod env has no GITHUB_TOKEN var -> server fallback path available; dashboard rendered repos).
- Videos: production serves both MP4s 200 video/mp4 with range support; headless synthetic play() rejected by autoplay policy (expected); owner verified playback PASS on preview earlier. No autoplay, no audio track (muted encodes).

## SEO (live production)
- robots.txt Allow / (Disallow /api/ only), sitemap 13 URLs, canonicals on production domain, no noindex meta, OG image 200. Preview remains protected/noindex. No Search Console submission made; indexing itself not claimed.

## Lighthouse medians (production, 3 runs, mobile)
- Home: P99 A100 BP100 SEO100 LCP1.35s CLS0 TBT78ms
- Projects: P97 A100 BP100 SEO100 LCP1.42s CLS0 TBT111ms
- GitHub: P92 A100 BP96 SEO100 LCP1.55s CLS0 TBT69ms (BP 96 = non-critical notes; above 90 gate)
Vs 6A local baselines (P100): modest network variance, no CLS/accessibility regression. Targets met (P>=90, A>=95, BP>=95, SEO>=95, CLS<0.1).

## Security/privacy
- No secrets in production bundle (token server-only; prod env has no token var configured -> fallback). Private CVs/DOCX 404. Deployment Protection still enabled on previews.

## Resources
- Memory gate 69-79% throughout; sequential single-browser batches; verified clean (no msedge) after each; prod-mode probe server on 3101 stopped; local :3100 preserved.

## Limitations / owner-only
- Owner click-test of production Download CV recommended (expected PASS per unauthenticated evidence above).
- GitHub live data on production depends on token presence; fallback snapshot otherwise (by design, not a rollback trigger).
- Google indexing pending crawl; not submitted.
