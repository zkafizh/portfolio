# Progress — Portfolio

## Portfolio V3 — Hybrid Editorial

Status (2026-12-24): **Portfolio V3 is live in production and in maintenance-only mode.**
Production runs on Vercel at `https://zkafizh-portfolio.vercel.app` from
`main` commit `e5c334edb35ad6bee594c3f239b9fd6f9391254c` (release PR #1 followed
by the GitHub timezone hydration hotfix PR #2). Final production verification:
109/109 functional checks, 74/74 automated accessibility runs (0 violations),
261/261 responsive/zoom runs, 51 images + 3 videos with 0 broken, and 0
reported npm audit vulnerabilities. Production mobile Lighthouse medians:
homepage 94/100/100/100 (documented performance exception accepted by the
owner), Projects 99/100/100/100, and the remaining five surfaces
100/100/100/100. GitHub Pages was disabled on 2026-12-24; Vercel is the
canonical and only production host.

The notes below record the development phases and the pre-release Phase H.1
state. Where they mention pending approval or production V2, they describe the
state at that time; the release and hotfix are summarized under "Phase
H.2–H.3.1 outputs" below.

Phases A through G.1 were completed and verified on local branch
`portfolio-v3` (baseline `main` `2f9ede5`). Checkpoints:
`checkpoint/phase-b-signal-blue` (`ca256aaf`),
`checkpoint/phase-c-homepage` (`73a80ad`),
`checkpoint/phase-d-projects` (`2c93aed`),
`checkpoint/phase-e-migration` (`c4b97a28`),
`checkpoint/phase-f-polish` (`31dfccd8`),
`checkpoint/phase-f11-hybrid` (`01b0c62`, pre-F.2 baseline),
`checkpoint/phase-f2-hybrid` (`ca58142`, Phase F.2 commit),
`checkpoint/phase-g-verified` (Phase G commit),
`checkpoint/phase-g1-start` (pre-G.1 start), and
`checkpoint/phase-g1-release-ready` (Phase G.1 commit). A local release branch
`release/portfolio-v3` (single clean squash commit on `origin/main`) and an
isolated release worktree were prepared for Phase H.1; the development branch,
all checkpoints, and separate backups remain intact. At Gate H.1, nothing had
been pushed, merged, previewed, or deployed, and production was still V2.

| Phase | Status | Notes |
|---|---|---|
| A — Audit and design integration | Complete, approved | Canonical repo `portfolio-vercel`, baseline audit, pinned references, proposed DESIGN.md |
| B — Foundation and design tokens | Complete, approved | Root `DESIGN.md`, `AGENTS.md`, pinned references, Signal Blue light/dark/system tokens, Geist/Geist Mono, theme selector, shell redesign, compatibility fixes |
| C — Homepage redesign | Complete | V3 homepage composition, interactive terminal, identity strip, six featured project rows, About/Currently/Systems/Credentials/Open Source/Contact, verified theme-color fix |
| D — Projects and case studies | Complete | Redesigned `/projects` explorer and all nine case studies on the shared template; verified media, filters/sort/search, sticky rail, themes, accessibility, responsive and Lighthouse |
| E — Credentials, GitHub, resume, 404/OG | Complete | Migrated all remaining pages, dialog, 404, OG image, and removed V2 compatibility aliases; verified 70 axe runs, 200 contrast samples, 52 responsive/zoom runs, 122 functional checks, Lighthouse comparison |
| F — Motion and visual polish | Complete | CSS-only menu/dialog entrances, removal of Motion runtime from route bundles, tokenized interaction feedback, evidence-safe media framing, focus-trap fix, reduced-motion and responsive verification |
| F.1 — Creative redesign exploration | Archived in F.2 | Three isolated concepts (`/prototypes/editorial`, `showcase`, `minimal`) and review board were recoverable at `af48acf` / `checkpoint/phase-f11-hybrid`; removed from deployable app in F.2 |
| F.1.1 — Hybrid design refinement | Approved; promoted in F.2 | Concept D Hybrid prototype at `/prototypes/hybrid` approved; source/thumbnail archive kept locally; prototype route removed from production build |
| F.2 — Production integration of approved direction | Complete locally; verified in Phase G | Hybrid Editorial promoted to `/` and all routes/states; prototype routes/assets/fonts removed; lint/typecheck/build, 69/69 functional, 67/67 axe (0 violations), 5,042 contrast samples (0 failures), 336 viewport/zoom runs (0 issues), Lighthouse 100/100/100/100 mobile medians; see `docs/PHASE_F2_HYBRID_PRODUCTION.md` |
| G — Verification and regression | Complete locally (2026-12-24) | Independent audit: 109/109 functional, 74/74 axe runs 0 violations, 5,042 contrast samples 0 failures, 0 small targets/heading issues, 261/261 viewport/zoom runs, 51 images + 3 videos 0 broken; fixed CSP/headers, OG/Twitter images, reduced-motion scroll, featured-repo mapping, stale fallback (2026-12-24, 6 repos/2 stars), docs/local paths; see `docs/PHASE_G_VERIFICATION.md` |
| G.1 — Final verification and pre-release cleanup | Complete (2026-12-24); released in Phase H | Chromium/Firefox/WebKit 66/66 checks + 180/180 route-matrix, Windows UIA 7/7, 109/109 functional, 74/74 axe (0 violations), 5,042 contrast samples (0 failures), 261/261 responsive/zoom runs, 51 images + 3 videos 0 broken; removed 4 unused dependencies + PostCSS config (25 packages pruned), renamed package `portfolio-v3`; archived 626 files/244.6 MiB, removed 622/244.6 MiB; mobile Lighthouse Home 99/100/100/100 (LCP 908 ms, TBT 138 ms, CLS 0, 379.1 KiB), six other surfaces 100/100/100/100; see `docs/PHASE_G1_VERIFICATION.md` |
| H — Release and deployment | Complete (2026-12-24) | PR #1 merged `release/portfolio-v3` into `main`; hotfix PR #2 merged `4714a16` as `e5c334e` to fix GitHub date hydration across time zones; Vercel production verified (109/109 functional, 74/74 axe, 261/261 responsive/zoom, 0 reported audit vulnerabilities); homepage Lighthouse median 94/100/100/100 (accepted exception); GitHub Pages disabled; maintenance-only mode; see `docs/PHASE_H_RELEASE.md` |

### Phase H.2–H.3.1 outputs (release, hotfix, and production verification)

- **Release:** PR #1 merged `release/portfolio-v3` into `main` as
  `b30fa14eed2bb1befbc751346b4a59c78927ae71`; the Vercel production deployment
  completed successfully.
- **Production hotfix:** PR #2 fixed the `/github` hydration/theme defect by
  pinning `formatRepoDate()` and `formatTimestamp()` to UTC
  (`4714a162d08b3b05b4e11e51f38fc977cbee0498`); merge commit and live `main`
  is `e5c334edb35ad6bee594c3f239b9fd6f9391254c`. Added durable
  `npm run test:timezone` regression (five time zones, three engines).
- **Final production verification (2026-12-24):** 109/109
  functional/privacy/security/SEO checks, 74/74 axe runs with 0 violations
  (5,042 contrast samples, 0 failures), 261/261 responsive/zoom runs,
  51 images + 3 videos with 0 broken, 0 reported npm audit vulnerabilities;
  production timezone regression 107/108 (one Firefox cached HTTP 304 status
  assertion; behavior passed). Production mobile Lighthouse medians: home
  94/100/100/100 (LCP 1099 ms, TBT 275 ms, CLS 0, 373.3 KiB; accepted
  exception under a lower host benchmark), Projects 99/100/100/100, and the
  other five surfaces 100/100/100/100.
- **Administrative closure:** legacy GitHub Pages disabled on 2026-12-24;
  Vercel remains the canonical production host. Portfolio V3 is in
  maintenance-only mode.

### Phase H.1 outputs (release candidate preparation, historical)

- **Backups/recovery:** complete local Git bundle
  `home:/portfolio-evidence-local/phase-h/backup/portfolio-vercel-20261224.bundle`
  (180 MiB; `git bundle verify` okay; SHA-256 `a6587a54…`) containing all
  branches/tags; pre-existing `AGENTS.md` `next dev` block preserved as patch
  and working copy; Phase G.1 archive re-verified 626/626 OK. Recovery steps
  are in `docs/PHASE_H_RELEASE.md`.
- **Clean release branch:** `release/portfolio-v3` in isolated worktree
  `home:/portfolio-vercel-release`, based on `origin/main` `2f9ede5`, one clean
  squash commit with the approved G.1 application tree. Diff vs `origin/main`:
  672 paths (373 A / 36 M / 263 D), 560 tracked files (549 approved G.1 +
  11 release docs/evidence); release-only
  documentation differences are `README.md`, `docs/PROGRESS.md`,
  `docs/PHASE_H_RELEASE.md`, and `docs/evidence/phase-h/`. No push, tags push,
  orphan branch, rewrite, or remote mutation.
- **Release-candidate verification:** `npm ci` (347 packages), lint,
  typecheck, production build (20 routes, no prototypes), `npm audit` 0,
  functional 109/109, Playwright Chromium/Firefox/WebKit 66/66 + 180/180,
  axe 74/74 0 violations, contrast 5,042/0, responsive/zoom 261/261, media
  51 images/3 videos/0 broken; GitHub live + invalid-token/network-failure
  fixtures pass; supplementary mobile Lighthouse home 100/100/100/100,
  LCP 1034 ms, TBT 43 ms, CLS 0, 379.1 KiB (G.1 3-run baseline remains
  99/100/100/100, LCP 908 ms, TBT 138 ms, CLS 0, 379.1 KiB).
- **Approval gate:** stop at Gate H.1 before any remote mutation; exact proposed
  command after approval:
  `git -C "<release-worktree>" push -u origin release/portfolio-v3`
  (branch only; no `main`, no `--tags`, no force). Preview/PR and production
  gates remain unauthorized.
- **Production:** unchanged V2 deployment `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`;
  public alias HTTP 200. Vercel CLI unavailable; deployment-specific URL
  redirects to SSO with `noindex`.

### Phase G.1 outputs

- **Cross-browser:** owner-approved installation of Playwright Firefox 159.0
  (rev 1578; 126.1 MiB download / 354 MiB installed) and WebKit 27.2
  (rev 2395; 62.8 MiB download / 176 MiB installed) alongside existing
  Chromium 159.0.8154.6. New `scripts/phase-g1-browsers.mjs` verified 66/66
  checks and 180/180 route-matrix entries across all 15 routes × desktop/mobile
  × Light/Dark, including typography/portrait, all 9 stage mappings and
  keyboard/search/empty/focus, projects/credentials/GitHub explorers,
  certificate dialog, mobile menu, theme persistence, terminal (bounded at 50
  entries), media/no-media, reduced motion, zero overflow/clipping and zero
  console/hydration errors. WebKit is not native Safari.
- **Windows accessibility layer:** `scripts/phase-g1-uia.mjs` used Windows
  UI Automation (`UIAutomationClient`) with renderer accessibility enabled:
  7/7 checks passed for homepage names/tabs/edits/portrait, TogglePattern
  Dark/Light activation, mobile Site menu Expand/Close, and certificate dialog
  Preview/Next/Close activation. Narrator 10.0.26100 is present; NVDA/JAWS are
  not installed; automated spoken-output capture was not performed.
- **Dependencies/config:** confirmed no runtime/dynamic imports or tooling
  requirements for `motion@15.0.2`, `tailwindcss@4.3.5`,
  `@tailwindcss/postcss@4.3.5`, or `postcss@8.5.34` (Next keeps its nested
  postcss 8.5.23). Removed all four + `postcss.config.mjs`; 25 packages pruned;
  package renamed `portfolio-v3`; lockfile trimmed 6422 → 5664 lines with no
  unrelated upgrades; `npm audit` 0 vulnerabilities.
- **Repository/evidence cleanup:** persistent local archive at
  `home:/portfolio-evidence-local/phase-g1/archive` (626 files, 256,534,166
  bytes; `manifest.json` + `SHA256SUMS.txt`; 0 integrity mismatches; 7/7 sample
  recovery). Removed 622 redundant tracked files (256,439,232 bytes: 413 PNG,
  194 raw Lighthouse JSON, 2 legacy root V1 files, 3 unused public images, 9
  obsolete prototype/hybrid scripts, 1 PostCSS config) after restoring 4
  compact Lighthouse summaries. Preserved all WebP representative evidence,
  phase reports, design references, production media and Git tags.
- **Minor hardening:** hero/contact `Web resume` links set `prefetch={false}`
  (0 `/resume` RSC requests on homepage); terminal output history bounded to
  50 entries (`MAX_TERMINAL_ENTRIES`); unreachable `source:"cache"` branch
  removed from Git types/display/homepage while keeping Next fetch caching;
  GitHub user agent updated to `portfolio-v3-github-integration`; CSP kept
  intact with `'unsafe-inline'` documented for 25 inline scripts and 6 inline
  style attributes.
- **Evidence:** `docs/evidence/phase-g1/` (compact JSON suites + 6 WebP visual
  captures, ~1.3 MiB); raw Lighthouse/archive/perf artifacts outside Git at
  `home:/portfolio-evidence-local/phase-g1/`; report at
  `docs/PHASE_G1_VERIFICATION.md`.
- **Production reference:** current production deployment
  `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N` at commit `2f9ede5` (V2); unchanged.

### Phase G.1 verification

| Check | Result |
|---|---|
| `npm run lint` / `npm run typecheck` / `VERCEL_ENV=production npm run build` | Pass, 0 errors / 0 warnings; 20 routes, no prototype routes |
| `npm audit` | 0 vulnerabilities |
| Functional/privacy/SEO regression | **109/109 passed**, 0 CSP violations, 0 console/hydration errors |
| Cross-browser (Chromium/Firefox/WebKit) | **66/66 checks**, **180/180 route-matrix** (15 routes × desktop/mobile × Light/Dark); 0 overflow/clipping/broken media/console/hydration errors |
| Windows UIA | **7/7 checks** (homepage tree/theme toggle, mobile Site menu, certificate dialog); spoken Narrator output not captured |
| Axe-core / contrast / headings / targets | **74/74 runs, 0 violations**; 5,042 contrast samples, 0 failures (lowest 5.17:1); 0 heading/landmark issues; 0 small targets |
| Responsive / zoom | **261/261 runs, 0 issues** (320–1920 widths, 5 Dark widths, 6 zoom configs 125–200%) |
| Media integrity | 14 routes, 51 images, 3 videos, 11 assets checked, **0 broken** |
| Lighthouse (3-run mobile medians, 7 surfaces) | Home **99**/100/100/100 (runs 99,99,100), LCP 908 ms (906–909), TBT 138 ms (83–143), CLS 0, transfer **379.1 KiB** (−17.6 KiB vs G, 20.9 KiB headroom); Projects 100/24/757/414.0; OAB 100/25/905/535.2; AI Workspace 100/29/905/416.5; Credentials 100/19/1284/430.9; GitHub 100/22/756/377.7; Resume 100/51/756/349.7; A11y/BP/SEO 100 throughout |
| GitHub fallback | Live 6 repos/2 stars; invalid-token and network-failure fixtures return snapshot 2026-12-24, 6/2, honest labels; never labelled live |
| Repository sizes | Tracked 1,149 files/298.3 MiB → committed 549 files/55.04 MiB (57,714,461 B); docs/evidence 290 MiB → 47 MiB; node_modules 494 MiB → 454 MiB; `.git` 217 MiB (history unchanged; exact push pack 119.1 MiB); deployable `.next` (excl. cache/dev) 11 MiB |
| Visual review | Fresh G.1 captures (home Light/Dark desktop, mobile full, projects, OAB case study, certificate dialog) confirm Hybrid Editorial identity intact; no layout defect |

### Phase G.1 known limitations

- Playwright WebKit is not native Safari; no physical-device or real Safari
  verification. Narrator/NVDA speech output and real-world INP were not
  measured. Automated accessibility checks are not full WCAG certification.
- Lighthouse Home Performance median is 99 (two runs 99, one 100) with TBT
  138 ms (83–143) under owner workloads; target ≥95 and TBT ≤200 ms still met.
- CSP retains `'unsafe-inline'` for Next/Turbopack bootstrap, RSC inline
  scripts, the theme script, JSON-LD, and 6 inline style attributes; removing it
  requires nonce/hash architecture and owner approval.
- Git history still contains removed evidence blobs and old local-path strings;
  current-tree cleanup does not shrink `.git` (~216 MiB). Push would carry that
  history unless the owner approves a history rewrite; no rewrite performed.
- `AGENTS.md` pre-existing `next dev` block remains uncommitted; production V2
  deployment is untouched until explicit approval.

### Phase G outputs

- **Audit fixes:** production security headers (`next.config.ts`: nosniff,
  Referrer-Policy, X-Frame-Options, Permissions-Policy, production-only CSP);
  shared raster OG/Twitter fallback for `/projects`, `/credentials`, `/github`,
  `/resume` and SVG/media-less case studies (`lib/seo.ts`,
  `app/projects/[slug]/page.tsx`); reduced-motion `html` smooth scroll
  disabled; `/github` featured case-study link uses `caseStudySlugFor()`;
  fallback snapshot refreshed to 2026-12-24 (6 public repos, 2 stars) via new
  validated `scripts/refresh-github-fallback.mjs`, with pushed dates/license/
  homepage preserved (`content/types.ts`, `content/github-fallback.ts`,
  `lib/github/server.ts`).
- **Documentation/privacy:** README stack/layout, DESIGN.md status, AGENTS.md
  design-system name, GITHUB_ARCHITECTURE pagination/fallback/inventory
  corrected; local Windows username paths removed from 6 docs and 4 scripts
  (current tree clean; historical commits noted in Phase G report).
- **Evidence/scripts:** `docs/evidence/phase-g/` (README, 11 JSON summaries,
  69 WebP screenshots, 4.6 MiB total; raw archive outside Git at
  `home:/portfolio-evidence-local/phase-g/`), `docs/PHASE_G_VERIFICATION.md`,
  and reproducible `scripts/phase-g-*.mjs` suites.
- **Production reference:** current production deployment
  `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N` at commit `2f9ede5` (V2); unchanged.

### Phase G verification

| Check | Result |
|---|---|
| `npm run lint` / `npm run typecheck` / `VERCEL_ENV=production npm run build` | Pass, 0 errors/0 warnings; 20 routes incl. 9 case studies, no prototype routes |
| Functional/privacy/SEO regression | **109/109 passed** (`functional-results.json`): headers, 14 routes, 404/private CV/prototype isolation, API allowlist, OG/Twitter images + JSON-LD, internal link crawl, themes, terminal (incl. XSS inertness), copy email, stage ARIA/keyboard/all 9 tabs, projects, 9 case studies, credentials/dialog, GitHub explorer, resume, reduced motion, 0 CSP violations/console errors |
| Accessibility | **74/74 axe runs, 0 violations**; 5,042 contrast samples 0 failures (lowest 5.17:1); 0 small targets; 0 heading/landmark issues; 4 reduced-motion checks pass; visible 2px focus outlines |
| Responsive / zoom | **261/261 runs, 0 issues**: widths 320–1920 Light + 5 Dark widths + 6 zoom configs (125–200%) × 6 routes; 0 overflow/beyond/x-scrollers/clipped text/split viewports |
| Media integrity | 14 routes: 51 images, 3 videos, 11 local assets, **0 broken** |
| Cross-browser | Edge 159 CDP suites pass; Playwright Chromium 15/15 pass; Firefox 162.0 and WebKit 27.2 **NOT TESTED** (binaries absent; ~185 MiB download/~500–600 MiB installed; approval required) |
| Lighthouse (3-run mobile medians + 1 desktop home) | Mobile all **100/100/100/100** (Home/Projects include a 99 perf run); Home LCP 908 ms, TBT 81 ms (80–121), CLS 0, transfer **396.7 KiB**; Projects 758/18/0/414.0 KiB; OAB 906/25/0/535.2; AI Workspace 906/33/0/416.5; Credentials 1285/15/0/430.9; GitHub 757/36/0/377.7; Resume 758/47/0/349.7; desktop home 100/100/100/100, 288 ms, TBT 0 |
| Homepage TBT attribution | Long tasks: document `/` 157–176 ms, Unattributable 60–127 ms, root framework chunk `1gyf99v0xm-hn.js` 83–97 ms at ~3.47 s (script eval ~160–176 ms); Style & Layout 375–419 ms simulated; no third-party scripts; page client chunk 12.7 KiB raw |
| GitHub fallback | Live 6 repos/2 stars; fetch cache upstream called once for two API hits; invalid-token + network-failure fixtures return snapshot 2026-12-24, 6/2, honest messages/labels; never labelled live |
| Visual review | Direct desktop/mobile review of all pages + dark key pages + stage/menu/dialog vs approved prototype: Hybrid identity preserved, no overflow/clipping; honest no-media/empty states |
| Evidence | `docs/evidence/phase-g/` 4.6 MiB (11 JSON + 69 WebP); raw local archive outside Git |

### Phase G known limitations

- Firefox and WebKit not installed/tested; no native Safari, physical device,
  screen reader or real-world INP. Chromium/Edge only.
- 200% zoom modelled as CSS viewport/zoom at matching DPR; Lighthouse/probes
  synthetic lab data.
- Homepage mobile transfer margin 3.3 KiB (396.7/400 KiB); CSP uses
  `'unsafe-inline'` for Next inline scripts/styles; header bytes apply to all
  responses and hero `Web resume` prefetch costs ~8.4 KiB.
- Homepage mobile TBT 81 ms (F2 89 ms; Phase F 23 ms) due approved Newsreader
  font budget + hydration/editorial layout; within 200 ms target, variance
  80–121 ms.
- Unused dependencies (`motion`, Tailwind/PostCSS) and dead scripts/assets
  remain pending approval; `.git` 211 MiB and tracked evidence ~285 MiB
  unchanged; historical commits still contain old local-path strings (no
  secrets); Phase F.2 report line about AI Workspace gallery is superseded
  (duplicate deduped to hero).
- `AGENTS.md` `next dev` block and `next-env.d.ts` remain uncommitted
  pre-existing changes. Production remains V2 until approved deploy.

### Phase F.2 outputs

- **Design system:** `DESIGN.md` rewritten for Hybrid Editorial (55%
  Editorial Developer / 40% Engineering Showcase / 5% Experimental
  Minimalism). Warm ivory `#f7f3ea` / warm near-black `#11100d`, Signal Blue
  accent, Newsreader display (variable normal + italic, Latin subset), Geist
  UI/body, Geist Mono metadata, 2px controls, square media frames, editorial
  rules, CSS-only motion, dial ENERGY 4 / RHYTHM 4 / MOTION 3. Obsolete Signal
  Blue direction guidance removed.
- **Homepage (`/`):** Production Hybrid composition preserved from the
  approved prototype with permitted refinements only: "Web resume" vs
  "Public CV · PDF" clarity, readable metadata sizing, production header,
  footer and colophon, prototype link removed. Hero fold contract passes at
  1440×900, 1366×768, 768×1024, 390×844, 360×780; selected work starts at
  y=523 desktop and y=735 mobile (390).
- **Production stage:** `components/project-stage.tsx` +
  `lib/portfolio-data.ts`; all 9 projects, search, `/` shortcut, roving-tab
  keyboard nav, ARIA tabs/tabpanel, live count, empty/clear focus restore,
  verified metric/evidence/stack/actions, raster media via `next/image`,
  SVG diagrams pass-through, honest Gas Leak Alert no-media, mobile auto-reveal,
  two-column mobile index with single-column <380px and zero horizontal
  scrollers.
- **Routes migrated:** `/projects` explorer, all 9 `/projects/[slug]` case
  studies via rewritten `CaseStudy`, `/credentials` + certificate dialog,
  `/github` + repository explorer (live and fallback verified), `/resume`,
  404, OG image, shared header/mobile sheet/footer, theme selector, copy email,
  terminal, status badge, tech list, section heading and project media.
- **Prototype cleanup:** Removed `app/prototypes/**`,
  `components/prototypes/**`, `public/prototypes/**`, old Phase F sections and
  shell components; Anton and Instrument Serif removed. `/prototypes` and
  `/prototypes/hybrid` return 404. Source and thumbnails archived at
  `home:/portfolio-evidence-local/phase-f2/prototype-archive/`
  and recoverable at tag `checkpoint/phase-f11-hybrid` (`01b0c62`).
- **Performance cleanup:** Newsreader `opsz` axis dropped (272.3 → 119.7 KiB
  Latin woff2); only Hybrid CSS ships (13.7 KiB transfer); Tailwind no longer
  imported by app CSS; header/footer Next prefetch disabled (~21 KiB saved);
  first sorted credential thumbnail eager/preloaded direct WebP; rest lazy.
  No new runtime dependency.
- **Evidence:** `docs/evidence/phase-f2/` (compact JSON summaries, 45
  representative WebP screenshots ~5.71 MB, README). Raw PNGs, unmoved
  screenshots, full raw Lighthouse JSON (~280 files), and prototype archive
  remain in `home:/portfolio-evidence-local/phase-f2/`.

### Phase F.2 verification

| Check | Result |
|---|---|
| `npm run lint` | Pass, 0 errors, 0 warnings |
| `npm run typecheck` | Pass |
| `npm run build` (`VERCEL_ENV=production`) | Pass, 20 routes incl. 9 case studies, no prototype routes |
| Routes / CVs / fallback | 14 sitemap routes 200; invalid routes/slugs 404; public CV 200 `application/pdf`; 6 private CV paths 404; `/prototypes` + `/prototypes/hybrid` 404; controlled invalid-token fixture API/page `source=fallback` snapshot 2026-12-09, 4 repos, Snapshot badge/message |
| Functional regression | **69/69 passed**, 0 failed (`functional-results.json`): fold contract, themes/persistence/OS change, terminal, copy email, stage keyboard/search/empty/no-media/9 tabs, mobile stage/menu, reduced motion, projects explorer, 9 case studies, credentials/dialog, GitHub explorer/API, resume, SEO/OG/JSON-LD, robots/sitemap, privacy, 14 internal routes, console errors |
| Axe-core | **67/67 zero-violation runs** (15 routes × Light/Dark × desktop/mobile, certificate dialog ×2, mobile menu ×2, 3 explorer empty states); 0 overflow, 1 h1/main each, 0 unexpected console errors |
| Contrast / targets | **5,042 rendered samples** (light desktop + dark mobile per route + dialog/menu both themes), **0 failures**; **0 target-size issues** (interactive ≥44px, non-inline links ≥24px, inline exception documented) |
| Responsive / zoom | Capture sweep **240/240**: 15 routes × 8 widths (320–1920) × Light/Dark, 0 overflow/beyond/x-scrollers; real-scrollbar/zoom audit **336/336**: 15 routes × 14 widths light + 15 × 6 dark + 6 zoom configs × 6 routes, 0 overflow/beyond/x-scrollers/clipped text; one homepage credit-plate caption ellipsis found and fixed to wrap |
| Performance local probe | Home 385.2 KiB desktop/mobile, LCP 132/116ms, CLS 0, long task 56/0ms; Projects 414.8/383.2 KiB; OAB 521.8 KiB; AI Workspace 403.5 KiB; Credentials 383.3/392.7 KiB; GitHub 383.7/367.5 KiB; Resume 341.2 KiB. Fonts 172.1 KiB, CSS 13.7 KiB |
| Lighthouse (3-run mobile medians; 1 desktop run) | Mobile all **100/100/100/100** (home run range perf 99–100), mobile LCP 756–1282ms, TBT 21–89ms, CLS 0, transfer 342.8–524.2 KiB, homepage 387.4 KiB ≤400; desktop all **100/100/100/100**, LCP 206–481ms, TBT 0ms, CLS 0. Targets met; no exception needed |
| Prototype vs production transfer | F.1.1 Hybrid prototype local cold probe 692.8 desktop / 623.8 mobile KiB with 367.3 KiB fonts / 38.8 KiB CSS → production 385.2 KiB, 172.1 KiB fonts (-53.1%), 13.7 KiB CSS (-64.7%) |
| Evidence | `docs/evidence/phase-f2/` (README, 7 JSON summaries, 45 WebP ~5.71 MB); raw external archive ~local phase-f2 |

### Phase F.2 known limitations

- Headless Edge/Chromium only; no Firefox, Safari, physical phone, screen
  reader, or real-world INP measurement.
- Lighthouse mobile uses 3-run medians; desktop uses 1 run per surface (7
  runs). Local performance probes are synthetic; Home mobile Lighthouse TBT
  ranged 40–126ms (median 89ms).
- 200% zoom is modelled as CSS viewport / zoom at matching DPR.
- Newsreader `opsz` axis is intentionally not shipped to meet the mobile
  transfer budget; family, weights, italics and fallback optical sizing remain.
- Credentials mobile LCP is 1282ms (under 2.0s) because the first sorted
  credential thumbnail is the LCP element; it is eager/preloaded and served
  direct from pre-sized WebP, while later thumbnails stay lazy/optimized.
- GitHub fallback snapshot remains the inherited 2026-12-09 fixture (4 repos,
  1 star) versus live data; no data was invented. (Superseded by Phase G
  refresh to 2026-12-24, 6 repos, 2 stars.)
- `motion` and Tailwind/PostCSS dev dependencies remain declared though unused
  by app code; dependency cleanup requires approval.
- `AGENTS.md` retains the pre-existing uncommitted `next dev` rules block and
  old "Signal Blue" wording; it was not committed or reverted in F.2.
  `DESIGN.md` is the current design source of truth. (Signal Blue wording
  corrected in Phase G; the `next dev` block remains uncommitted.)
- Automated accessibility checks are not a full WCAG compliance claim.

### Phase F outputs

- Motion vocabulary finalized in `app/globals.css` and `DESIGN.md`:
  fast `120ms`, base `180ms`, slow `280ms`, reveal `300ms`; standard
  `cubic-bezier(0.2, 0.7, 0.2, 1)` and emphasized easing; dial updated to
  `ENERGY 2 / RHYTHM 3 / MOTION 2`.
- Hero entrance is a 300ms transform-only rise (no opacity gate, no LCP delay,
  no stagger); reduced motion removes it.
- Mobile menu and certificate dialog moved from `motion/react` to CSS-only
  entry animations. They close immediately; dialog focus restoration is
  immediate and the Tab trap now recovers if focus lands outside the panel.
- Shared interaction polish: hover-capable nav underline with blue active state,
  button press transform transition, tokenized color/arrow transitions, search/
  select hover borders, theme/mobile trigger press states, directional arrow
  shifts (1-2px) on pointer hover and focus-visible.
- Evidence media no longer zooms on hover: homepage project images and
  credential thumbnails retain intrinsic framing; frames use border emphasis.
  Terminal keeps focus after submit, uses blue caret and `enterKeyHint="send"`.
- `motion` is no longer imported anywhere in app code; route bundles drop
  34-55 KiB JS and TBT drops to 17-24ms across tested surfaces. No new runtime
  dependency, timer, listener, or animation loop added.

### Phase F verification

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass (plain and `VERCEL_ENV=production`) |
| Functional regression | **122/122 passed**, 0 failed; interaction suite **27/27 passed** (`interaction-results.json`) |
| Routes / CVs / fallback | 14 sitemap routes 200; invalid routes/slugs 404; public CV 200, 6 private CV paths 404; controlled invalid-token fallback fixture API + page `source: fallback`, 0 axe violations, 0 overflow/errors |
| Axe-core | **70/70 zero-violation runs** across 14 routes x Light/Dark x desktop/mobile, 404, dialog, empty states, mobile menu |
| Reduced-motion axe | **6/6 zero-violation runs**; 0 active animations, 0 transformed motion elements, 0 overflow, 0 errors |
| Contrast | **324 rendered samples** (288 text, 36 borders), 0 failures; lowest text 4.95:1, lowest border 3.03:1 |
| Responsive / zoom | **170 runs** (15 routes x 5 widths x 2 themes + 16 zoom-200 + 4 dialog): 0 overflow, 0 missing h1, 0 dialog viewport problems |
| Performance (3-run mobile medians) | Home 98→100 perf, TBT 151→23ms, 346.9→307.3 KiB (-11.4%); Projects 65→20ms, -14.8% transfer; OAB 120→24ms, -11.7%; AI Workspace 153→24ms, -15.6%; Credentials 85→19ms, -12.1%; GitHub 94→20ms, -10.3%; Resume 84→17ms, -10.3%. All after scores 100/100/100/100, CLS 0, LCP 757-1058ms, 0ms unattributable long tasks |
| Evidence | `docs/evidence/phase-f/` (README, compact JSON summaries, 22 WebP representative images, 4.73 MiB); raw screenshots/Lighthouse in `home:/portfolio-evidence-local/phase-f/` (~64 MiB) |

### Phase F known limitations / migration queue

- Headless Edge/Chromium only; no Firefox, Safari, physical-device, screen
  reader, or real-world INP measurements.
- 200% zoom equivalent used 720x450 CSS viewport at DPR 2.
- `motion` remains declared in `package.json` but is no longer imported; optional
  Phase H dependency cleanup requires approval. No runtime dependency was added.
- GitHub fallback snapshot remains stale (`2026-12-09`, 4 repos/1 star vs live
  6/2); deferred to Phase G for an approved verified generation workflow.
- Local branch only; no push, merge, or production deployment.

### Phase E outputs

- `/credentials`: Geist display header, sentence-case intro/evidence note,
  precision toolbar (search, clear focus return, live result count, four
  category filters with blue filled active state and 44px targets), and
  12 editorial credential rows with fixed `640/452` certificate frames,
  sentence-case labels, full descriptions, verification links, and empty/reset
  state.
- Certificate preview dialog: dedicated `--overlay` semantic token (light
  `rgba(17,20,24,0.72)`, dark `rgba(0,0,0,0.84)`) instead of inverted page
  background; solid panel framing, compact header/footer, desktop side
  navigation and mobile footer navigation, readable image constraints, Next 16
  `preload`, focus trap/Escape/arrow navigation/focus restore/scroll lock
  preserved, no new modal dependency.
- `/github`: Vercel-inspired restrained dashboard with Geist header, tabular
  stats, honest live/fallback freshness row, hairline featured repository list,
  precision explorer toolbar (search, language, sort, origin filters, live
  count), repository result rows, language distribution bars, empty/reset
  states. Existing GitHub API, normalization, caching, fallback, visibility
  rules, and repository links unchanged.
- `/resume`: recruiter-friendly editorial hierarchy with prominent public CV
  download, preserved verified facts (GPA, scholarship, TOEFL, program,
  projects, experience, credentials), social/email links, and no new content.
- 404: Signal Blue page with SiteHeader/SiteFooter, concise copy, home action,
  and four useful destinations; obsolete rebuild copy removed; HTTP 404
  preserved.
- Open Graph: fixed dark Signal Blue 1200×630 PNG (blue monogram/rule, full
  owner name, verified role, no ember orange), metadata/canonical/JSON-LD
  preserved.
- Design system migration: removed all six V2 compatibility aliases from
  `app/globals.css` (`ink`, `paper`, `muted`, `line`, `line-strong`,
  `surface`) and unused `--ease-editorial`; added `--color-overlay` mapping;
  moved credential category labels to sentence case; no legacy aliases remain
  in active source. `font-serif` remains only in the approved homepage hero
  and About pull quote. No runtime dependencies or factual content changed.
- `DESIGN.md` records the new `--overlay` semantic token. Pinned reference
  provenance/license unchanged from Phase B.

### Phase E verification

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass (plain and production-env builds) |
| Routes / CVs | 14 sitemap routes 200; invalid routes/slugs 404; public CV 200 `application/pdf` 6,905 bytes; 6 private CV paths 404 |
| Functional suite | **122/122 passed**, 0 failed (`docs/evidence/phase-e/functional-results.json`) including credentials filters/search/reset/dialog, GitHub explorer, resume, OG, themes/menu, homepage and projects regression |
| Fallback fixture | Controlled invalid-token production build: `/api/github` and static `/github` both `source: fallback`, snapshot `2026-12-09`, message shown, 4/4 repos, axe 0, no overflow/console errors (`fallback-results.json`) |
| Axe-core | **70 runs** (14 routes + 404 + dialog + empty states + mobile menu × themes/viewports): **0 violations**, 0 overflow, 0 heading skips, 1 h1/main per page, 0 unexpected console errors |
| Contrast | **200 rendered samples** (176 text, 24 control borders): **0 failures**; lowest text 4.95:1, lowest border 3.03:1 |
| Responsive / zoom | **52 runs** (4 pages × 5 widths × 2 themes = 40; 200% zoom equivalent 720×450 DPR 2 = 8; dialog 320/390 × 2 themes = 4): **0 overflow**, 0 missing h1, dialogs within viewport |
| Performance | Credentials before 100/100/100/100, LCP 759ms, TBT 24ms, 374.7 KiB → after first batch 96/100/100/100, LCP 919ms, TBT 242ms (outlier 1353ms); rerun batch 100/100/100/100, LCP 913ms, TBT 77ms (44/122/77), transfer 384.8 KiB (+2.7%). GitHub 99/100/100/100, LCP 790ms, TBT 148ms, 327.8 KiB (-0.3%). Resume 100/100/100/100, LCP 908ms, TBT 87ms, 323.0 KiB (-0.2%). CLS 0 throughout |
| Evidence | `docs/evidence/phase-e/` (screenshots before/after, Lighthouse raw runs, functional/axe/contrast/responsive/fallback JSON, README) |

### Phase E known limitations / migration queue

- `content/github-fallback.ts` snapshot is stale at `2026-12-09` (4 repos,
  1 star) while live data on 2026-12-18 is 6 eligible repos, 2 stars; no
  verified snapshot generation script exists, so no replacement data was
  invented. Refresh through an owner-approved workflow.
- Lighthouse TBT variance: credentials first after batch contained one
  1353ms outlier with large Unattributable long tasks; rerun median 77ms. All
  other medians <=148ms. Carry controlled quiet-machine TBT testing to Phase G.
- Headless Edge/Chromium only; no Firefox, Safari, physical-device, screen
  reader, or real-world INP measurements.
- 200% zoom used 720×450 CSS viewport at DPR 2, not a physical display zoom.
- Resume has no dedicated print stylesheet; browser print was not a pre-existing
  feature and no PDF generation system was added.
- OG uses Satori-supported Arial/Helvetica sans as a Geist-inspired rendering
  fallback; no font file was added to the runtime.
- Evidence audit before Phase E: 579 tracked files, 232.2 MiB; Phase E adds
  ~22 MiB. Not included in `.next` or served by the Next runtime; historical
  evidence retained for now with Phase H optimization recommendations.

### Phase D outputs

- `/projects`: Signal Blue Geist header, precision toolbar (search, sort,
  live result count, eight discipline filters, 44px controls, blue active
  state), editorial numbered rows with sentence-case metadata, full-aspect
  media frames, hover/focus states, live announcements, empty state and reset.
- Project rows keep all nine projects, existing search/filter/sort logic,
  result counts, links, visibility, publication notes, and order. Portrait
  assets use constrained 260px/240px frames; landscape assets fill the 5-column
  media column without cropping.
- Shared case-study template (`components/case-study.tsx`): breadcrumb, Geist
  display title, status/category/year, real hero media or honest placeholder,
  optional metrics and Overview sections, numbered Objectives / Implemented /
  Architecture / Technical decisions / Verification / Evidence / Limitations,
  sticky desktop metadata rail, DOM-ordered mobile metadata, related projects,
  and flat previous/next navigation.
- AI Agent Workspace's existing `metrics` and `sections` now render. Gallery
  items identical to the hero media are shown once in the hero. Orientation-aware
  gallery spans keep landscape pairs, centered portrait/square frames, and
  native video controls/posters.
- `ProjectMedia` adds `fit`, `aspect`, `intrinsicAspect`, `showCaption`, and
  Next 16 `preload`; homepage callers keep their existing defaults. No content
  schema, route, metadata, JSON-LD, CV, GitHub, dependency, or factual content
  changes.
- Visual defects fixed during review: cropped/letterboxed explorer thumbnails,
  duplicate toolbar/page hairline, double input focus border, misaligned
  result count, asymmetric gallery rows, and 15px case-study prose.

### Phase D verification

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass (plain and production-env builds) |
| Routes / CVs | 14 sitemap routes 200; invalid routes/slugs 404; public CV 200 PDF; 6 private CV paths 404 |
| Functional suite | **454/454 passed**, 0 failed (`docs/evidence/phase-d/functional-results.json`) |
| Explorer | 9 projects, 8 filters, 3 sorts, search/filter combinations, live counts, empty/reset, focus return, aria-pressed/status |
| Case studies | All 9 render; breadcrumbs, sections, metrics/overview, media, links, related, previous/next, canonical/OG/JSON-LD verified |
| Themes | Light/Dark/System, persistence after reload/navigation, OS preference change, single theme-color meta, 0 console/hydration errors |
| Mobile menu | Dialog, 8 links, inert background, scroll lock, focus trap, Escape, focus return, inert removed |
| Accessibility | Axe-core **44 runs** (11 pages × 2 themes × 2 viewports): **0 violations**, 0 overflow, 1 h1/main, 0 console errors |
| Contrast | **94 rendered samples**, 0 failures; lowest text 4.95:1, lowest control border 3.03:1 |
| Responsive / zoom | 100 combinations (10 pages × 5 widths × 2 themes) 0 overflow; 8 200%-zoom equivalent runs 0 overflow |
| Performance | Projects median 100/100/100/100, LCP 918ms, TBT 87ms, CLS 0, 351.9 KiB (~-5.1% vs provided Phase B 371 KiB); representative case studies 98–99 perf, 100 a11y/BP/SEO, LCP 1.06–1.14s, CLS 0, transfer +0.4–0.7% vs fresh before |
| Evidence | `docs/evidence/phase-d/` (170 files: before/after screenshots, Lighthouse runs, axe/functional/responsive/contrast JSON, README) |

### Phase D known limitations / migration queue

- Headless Edge/Chromium only; no Firefox, Safari, physical-device, screen
  reader, or real-world INP measurement.
- 200% zoom equivalent used 720×450 CSS viewport at DPR 2, not a physical
  display zoom.
- Lighthouse TBT showed run-to-run variance; OAB first batch median 163ms and
  repeat 121ms (all <=200ms) while unchanged homepage also shifted, with JS
  payload change ~600 bytes. Re-measure in Phase G on a quiet machine.
- Credentials, GitHub dashboard, resume, 404, and OG image remain Phase E;
  V2 compatibility aliases are still retained for them.
- Local branch only; no push, merge, or production deployment.

### Phase C outputs

- Hero rebuilt with Geist display hierarchy, clear name/role, restrained blue
  accent, name + role context, verified intro, primary `Explore projects` and
  `Resume` actions, quiet GitHub/About links, and a status ledger. The old
  full-screen hero constraint was removed so work begins within the first
  viewport.
- `identity.sh` retained as the real interactive signature: same commands and
  behavior, improved window chrome, code typography, command row, Run button,
  focus visibility, hint text, and Light/Dark styling.
- Identity strip uses real values with tabular numerals and preserves
  live/cache/fallback wording.
- Selected work preserves all six featured projects, order, media, links,
  evidence, and publication notes. Content-first mobile order; alternating
  editorial desktop layout; portrait media constrained into a centered frame;
  sentence-case metadata; evidence disclosures intact.
- About, Currently, Systems, Credentials, Open Source, and Contact converted to
  sentence-case Geist hierarchy and hairline structure. Instrument Serif is
  limited to the hero word and one About pull quote. Systems includes the
  existing sanitized architecture diagram. Open Source uses
  `freshnessLabel()` and no redundant count text. Credentials show available
  verification links. Contact retains mailto, copy-email, and social links
  with no form.
- Shared primitives updated: `SectionHeading`, `StatusBadge`, `TechList`,
  `ProjectMedia` (optional `frameClassName`, sentence-case captions), and
  `CopyEmail` button styling.
- Verified bug fix: removed the duplicate `theme-color` meta caused by the
  Phase B viewport export plus inline script; the pre-paint script now owns one
  runtime meta and `<meta name="color-scheme">` remains intact.

### Phase C verification

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass; production-env build also passes for indexing/SEO and Lighthouse checks |
| Routes / CVs | 14 routes 200, 2 invalid routes 404, public CV 200 `application/pdf`, 6 private CV paths 404 |
| Themes | Light/Dark/System, persistence after reload and navigation, live OS change, storage-blocked fallback, dark first paint, one theme-color meta, 0 console/hydration errors |
| Terminal | Static rows; `help`, `whoami`, `study`, `focus`, `status`, `contact`, `github`, unknown command, and `clear` verified |
| Project content | Six titles/order, 12 case-study links, 4 repository links, six evidence disclosures open with evidence/notes intact |
| Contact | mailto, clipboard copy, live announcement, reset, three social links |
| Mobile menu | Focus trap, inert main/footer, scroll lock, Escape close, focus return, 8 targets preserved |
| Responsive / zoom | No overflow at 320/390/768/1024/1440 both themes; 200% zoom equivalent 720x450 CSS at DPR 2 passes; header 72px inner height |
| Functional suite | 131 checks passed, 0 failed (`functional-results.json`) |
| Axe-core | 28 runs (home both themes/viewports, projects, case study, credentials, GitHub, resume, home disclosures open), 0 violations, 0 overflow, 1 `<h1>`/`<main>`; 0 console errors |
| Rendered contrast | 51 samples per theme, 0 failures; lowest text contrast 4.81:1 light and 5.17:1 dark |
| Lighthouse mobile median | 100/100/100/100, LCP 0.9s, TBT 40ms (runs 90/40/20ms), CLS 0, 344 KiB (Phase B 350 KiB) |
| Lighthouse desktop median | 100/100/100/100, LCP 0.2s, TBT 0, CLS 0, 418 KiB (Phase B 418 KiB) |
| Evidence | `docs/evidence/phase-c/` (before/after screenshots, 200% zoom, responsive, JSON results, Lighthouse runs) |

### Phase C known limitations / migration queue

- Lighthouse and browser tests ran locally in Edge/Chromium only; real-world
  INP, Firefox, Safari, and physical-device checks are not done.
- 200% zoom was verified as a 720x450 CSS viewport at DPR 2 (equivalent to
  200% browser zoom on 1440x900), not a physical display zoom.
- Pages outside the homepage still use Phase B compatibility tokens and V2
  layout; Phase D/E own their detailed redesign.
- Plain local `npm run build` keeps the intentional `noindex` gate; the
  production-env build restores SEO 100.
- Local branch `portfolio-v3` has not been pushed or deployed.

### Phase B outputs

- Root `DESIGN.md` finalized with mandatory rules vs optional creative
  treatments, sentence-case UI labels, sparing uppercase mono metadata, and
  the retained optional Instrument Serif editorial accent.
- Minimal root `AGENTS.md` routes coding agents to `DESIGN.md` before frontend
  work.
- Pinned upstream references stored in `docs/design-references/` with source
  URLs, revision `f263c872e7ca1d41581cfee762df0017ce9018cc`, checksums, and MIT
  license attribution.
- `app/globals.css`: Signal Blue light/dark semantic tokens, typography scale,
  spacing scale, radii, focus rings, motion tokens, shared button/link/panel
  classes, and V2 compatibility aliases for phased migration.
- `app/layout.tsx`: Geist, Geist Mono, and optional Instrument Serif via
  `next/font/google`; server-rendered root layout; pre-paint theme script;
  `suppressHydrationWarning` for root theme attributes; viewport
  `light dark` and theme-color.
- `lib/theme.ts` + `components/theme-selector.tsx`: Light/Dark/System modes,
  `localStorage` key `portfolio-theme`, system media-query listener, cross-tab
  storage sync, safe storage fallback, no new dependency.
- Shell: solid sticky header, sentence-case desktop navigation with blue
  `aria-current` indicator, theme selector, mobile menu preserving focus trap,
  inert background, Escape and focus restore, redesigned footer, section
  heading foundation, status and tech-list metadata styling, Signal Blue icon.
- Compatibility-only edits: control borders switched to accessible
  `--control-border` across existing interactive controls, active accent-soft
  text moved to `--accent-hover` for AA contrast, logo accessible name fixed
  for axe. No content, schema, API, CV, SEO, or route logic changed.

### Phase B verification

| Check | Result |
|---|---|
| `npm run typecheck` | Pass |
| `npm run lint` | Pass |
| `npm run build` | Pass (plus production-env build for browser/Lighthouse checks) |
| Theme modes | System, Light, Dark verified; persistence after reload and client navigation; system preference changes followed live |
| First paint and hydration | Stored theme applied before first paint; no console errors or hydration warnings; root layout remains a server component |
| Storage unavailable | Falls back to system preference and still switches theme for the session |
| No-JS fallback | CSS media query resolves system dark/light without script |
| Mobile menu | Focus inside dialog, focus trap cycling, `inert` main/footer, Escape close, focus return, sheet theme selector |
| Reduced motion | Animation duration collapses, scroll behavior auto, content visible |
| Routes | 14 sitemap URLs 200, invalid route 404, public CV PDF 200, 6 private CV variants 404 |
| Axe | 56 runs (14 routes x 2 themes x 2 viewports), 0 violations, 0 overflow |
| Rendered contrast | Shell text, active/inactive nav, theme options, footer, inputs, filter chips, and focus rings verified in both themes |
| Lighthouse mobile home median | 100/100/100/100, LCP 0.9s, TBT 20ms, CLS 0, 350 KiB (before local 349 KiB) |
| Lighthouse desktop home | 100/100/100/100, LCP 0.2s, TBT 0, CLS 0, 418 KiB (before local 415 KiB) |
| Lighthouse projects/github/credentials mobile | All 100/100/100/100; transfer 371/328/384 KiB |
| Evidence | `docs/evidence/phase-b/` (screenshots, axe, functional, interaction, Lighthouse comparison) |

### Phase B known limitations / migration queue

- Homepage hero and section bodies still keep V2 serif display and uppercase
  mono labels; Phase C migrates them to the Geist display hierarchy and
  sentence-case labels, with Instrument Serif used only as a selective accent.
- Individual pages (explorers, case studies, credential dialog, resume,
  GitHub dashboard, 404, OG image) still use legacy V2 layout classes and
  compatibility tokens; Phase D and E own their redesign.
- Old V2 compatibility aliases (`ink`, `paper`, `line`, `muted`, `surface`,
  etc.) remain intentionally for un-migrated files and should be removed once
  no component references them.
- Lighthouse measured locally in Edge/Chromium with `VERCEL_ENV=production`;
  real-world INP, Firefox, Safari, and physical-device checks are not done.
- Local branch `portfolio-v3` has not been pushed or deployed.

### Next action

Await explicit approval for Phase F (motion and accessibility polish). Do not
push, merge, or deploy without approval.

## Portfolio V2 (historical)

### Current status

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
