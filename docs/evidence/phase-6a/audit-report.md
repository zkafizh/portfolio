# Phase 6A release audit (baseline 020dbbb)

## 1. Final corrections applied
- Diagram (public/images/ai-workspace-architecture.svg): typo fixed; connectors redrawn as straight vertical links aligned to box centers; asterisks removed; live vs manifest-tracked distinguished in labels ("49 manifest-tracked", "Context7 live · others registered"); pending migrations not shown complete; footer notes basis. Same dark Field Notes styling.
- Recruiter usability: "View gallery" anchor added beside repo links in case-study intro (jumps to #case-evidence, respects sticky header via existing scroll-margin). Keyboard-focus + activation verified in harness batch. No new navigation.
- Campus Canteen recovery: authentic screenshots found at Documents/kulyeah/20261/Mobile App Dev/CanteenApp/docs/screenshots/ (9 shots). Added menu + detail to gallery (720px WebP). Demo-account header ("Demo Student") contains no private data. GitHub repo zkafizh/MobileAppDev-CanteenApp checked via API probe (unreachable in this env; local project is source of truth). No emulator launched.

## 2. Repository integrity
- Branch portfolio-v2, HEAD 020dbbb before 6A changes; main at f7ec7956d2e4 (untouched). 22 commits ahead of origin/main; diff 419 files (V2 whole branch).
- No vercel.json (defaults: Next.js framework preset expected); build scripts standard; package-lock present; .env.example documents server-only GITHUB_TOKEN only; local-deliverables/ gitignored (CV variants/backups private).

## 3. Security audit
- npm audit: 0 vulnerabilities (info/low/moderate/high/critical all 0). No fix-force run.
- Secret scan: no hardcoded keys/tokens/passwords in app/components/content/lib (GITHUB_TOKEN read server-side only in lib/github/server.ts:104). No .env tracked except .env.example (empty value).
- Client exposure: token never in client bundles (server component fetch only). dangerouslySetInnerHTML used solely for JSON.stringify JSON-LD (escaped by JSON encoding; no user input).
- Private paths: one historical stack-trace file (docs/evidence/phase-4d/mock-tests.txt) contains a local Windows path in test-output artifact — evidence file, low risk, no secrets; accepted limitation.
- Public endpoints: /api/github fixed-account, no query influence; CV public PDF only; private variants 404.
- Headers: poweredByHeader false; Next defaults otherwise (see limitations: consider explicit security headers at deploy time — non-blocking).

## 4. Privacy/authenticity
- Public CV only in public/; ATS/Modern/DOCX/historical/backups gitignored and 404 when probed.
- Credential protections intact (Thunderbird QR masked in 5C preflight; Dicoding verification QRs intentionally public).
- Media: all from verified sources (5D manifest); diagram labelled; no fabricated screenshots/metrics.
- Claims spot-checked against typed sources (counts, dates, attributions).

## 5. Functional regression (harness batch, sequential)
- All 13 routes + 404 verified HTTP (see checks). Filters/credentials/GitHub states exercised previously; this batch: overflow none at 320/390/768/1024/1440/1920 (home/resume/cinematic); axe 0 violations on 9 routes; View-gallery anchor focus+click works (hash #case-evidence); 1 video present on cinematic; 0 broken images.
- GitHub API: live (4 repos, source=live). Fallback behaviour unchanged from 4D mocked tests (not re-run destructively; owner's token untouched).

## 6. Accessibility
- axe 0 on all tested routes (1440). Overflow matrix clean. Focus-visible outline global; reduced-motion block retained; video native controls. Second browser engine: not available without install — limitation recorded (Edge 158 only).

## 7. Production SEO
- Local/preview: noindex,nofollow + Disallow:/ + empty sitemap (verified). Production code path (VERCEL_ENV=production): indexable robots, 13-URL sitemap, canonicals on production domain, OG/Twitter, Person+CreativeWork JSON-LD — verified by code inspection + 5B evidence; isolated prod-mode build not run against live env (would require Vercel env). Lighthouse SEO 66 locally = intended is-crawlable block.

## 8. Performance (medians, 3 runs)
- GitHub mobile: P100 A100 BP100 SEO66* LCP0.76s CLS0 TBT24ms
- Resume desktop: P100 A100 BP100 SEO66* LCP0.21s CLS0 TBT0ms
- Reused 5C/5D: Home mobile P99/desktop P100, Projects mobile P99, Cinematic/Survive mobile P100 — all CLS 0. No regression. *SEO local = env gate.

## 9. Resources
- Memory gate 61-68% throughout; one harness Edge per batch + sequential Lighthouse; verified clean after each batch; preview :3100 preserved; no orphans.

## Known limitations (non-blocking)
- Firefox/WebKit/physical devices untested; Lighthouse local Edge only.
- mock-tests.txt contains a local path in historical evidence.
- No explicit security-headers config (Next defaults); recommend reviewing at deploy.
- Canteen detail/menu shots are demo-account captures (no private data).
- Production SEO 100 not directly measurable until a production/preview deploy exists.

## Release blockers: none identified.

## Phase 6B — Vercel preview plan (planning only, nothing deployed)
- Repo/branch: verify linked repo; deploy branch `portfolio-v2` as Preview (never promote to Production without owner approval). Framework preset: Next.js; build `npm run build`; install `npm ci` (lockfile present).
- Env vars (Preview scope): GITHUB_TOKEN (server-only, optional) — do not prefix NEXT_PUBLIC_; no other vars required. Production domain zkafizh-portfolio.vercel.app stays pointed at V1 until 6C approval.
- Preview indexing: VERCEL_ENV=preview triggers noindex/Disallow/empty sitemap automatically (verified logic).
- Rollback target: current production deployment on main f7ec7956d2e4 — record its deployment ID in Vercel dashboard before any promotion; rollback = redeploy/promote that ID.
- Verification after preview: home/projects/case studies/credentials/github/resume 200; sitemap empty + noindex in preview HTML; CV PDF 200; OG image resolves; GitHub live/fallback labels.

## Phase 6C — Production release procedure (planning only, NOT executed)
1. Confirm RC commit (this checkpoint) is the approved candidate.
2. Record current V1 production deployment ID + domain state.
3. Verify Vercel preview of RC (6B checklist).
4. Obtain explicit owner approval.
5. Promote/merge RC via verified workflow (no direct main edits).
6. Verify production domain serves V2; check canonicals/robots/sitemap (13 URLs, indexable).
7. Smoke: GitHub dashboard live, CV download, OG preview, 404, filters, videos.
8. If critical failure: roll back to recorded V1 deployment ID immediately.
