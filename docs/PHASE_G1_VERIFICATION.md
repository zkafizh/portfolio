# Phase G.1 — Final Verification and Pre-Release Cleanup

- Auditor: OMP session (DeepSeek V4.1 Flash), independent final verification and cleanup
- Date: 2026-12-24
- Baseline repository state: branch `portfolio-v3`, HEAD
  `6d0c8de9a3570e824044984ce8d23d43955017ee` (annotated tag
  `checkpoint/phase-g-verified`), `main` and `origin/main`
  `2f9ede52cbfcab52d6e98bcc3a698b9296dc867e`, remote
  `https://github.com/zkafizh/portfolio.git`. Pre-existing uncommitted
  `AGENTS.md` `next dev` block preserved and excluded from this phase's commit.
- Start checkpoint: annotated tag `checkpoint/phase-g1-start` → `6d0c8de`
- End checkpoint: commit and annotated tag `checkpoint/phase-g1-release-ready`
- Status: **Release-ready locally for owner review; push, merge, deploy and
  any Git history rewrite require explicit owner approval.** Production
  remains V2 deployment `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`; no main or
  production changes were made.
- Evidence: `docs/evidence/phase-g1/` (~1.3 MiB compact JSON + 6 WebP);
  archive and raw Lighthouse/perf data outside Git at
  `home:/portfolio-evidence-local/phase-g1/`.

---

## 1. Executive summary

Phase G.1 closed the remaining verification and cleanup gates without
redesigning or changing verified facts:

1. **All three browser engines verified.** Chromium 159.0.8154.6, Firefox 159.0
   and WebKit 27.2 each passed **22/22 checks and 60/60 route-matrix entries**:
   **66/66 checks and 180/180 route-matrix entries total** (14 sitemap routes
   plus 404, desktop and mobile, Light and Dark). No application compatibility
   defect was confirmed. WebKit is a Playwright engine, not native Safari; this
   is emulation, not physical-device testing.
2. **Windows accessibility layer verified.** Windows UI Automation passed
   **7/7** checks for the homepage tree, theme TogglePattern activation,
   mobile Site menu Expand/Close, and certificate dialog Preview/Next/Close.
   Narrator 10.0.26100 is installed; NVDA/JAWS are absent; automated spoken
   output was not captured.
3. **Unused dependencies removed.** `motion@15.0.2`, `tailwindcss@4.3.5`,
   `@tailwindcss/postcss@4.3.5`, `postcss@8.5.34` and `postcss.config.mjs`
   were confirmed unused and removed; 25 packages pruned; package renamed
   `portfolio-v3`; `npm audit` reports **0 vulnerabilities**.
4. **Redundant tracked files archived and removed.** A 626-file archive
   (`home:/portfolio-evidence-local/phase-g1/archive`, 256,534,166 bytes) was
   verified with SHA-256 and a 7-file sample recovery. After restoring four
   compact Lighthouse summaries, **622 files / 256,439,232 bytes** were removed
   from the working tree; the committed tree has **549 files / 57,714,461 B**
   (55.04 MiB), down from 1,149 / 298.3 MiB. Git history was not rewritten.
5. **Minor hardening completed.** Hero/contact Resume links no longer prefetch;
   terminal output history is capped at 50 entries; unreachable
   `source:"cache"` logic was removed from the data union/display/homepage;
   security headers and CSP remain intact and were re-verified.
6. **Regression and performance gates pass.** Functional **109/109**; axe
   **74/74 runs, 0 violations**; contrast **5,042 samples, 0 failures**;
   responsive/zoom **261/261, 0 issues**; media **51 images + 3 videos,
   0 broken**; Lighthouse 3-run mobile medians: Home **99**/100/100/100
   (Performance runs 99, 99, 100), LCP **908 ms**, TBT **138 ms** (83–143),
   CLS **0**, transfer **379.1 KiB** (−17.6 KiB vs G; 20.9 KiB headroom); the
   other six surfaces are **100/100/100/100**. All targets pass.

No Critical or High security/privacy defect remains. Remaining items are
owner decisions (push/merge/deploy, optional history rewrite, optional nonce
CSP) and honest coverage limitations (no native Safari, no physical device,
no spoken screen-reader output, no field INP, synthetic Lighthouse variance).

---

## 2. Confirmed defects and fixes

### 2.1 Cross-browser compatibility defects

**None confirmed in application code.** Every failure observed during harness
development was a test-harness issue, corrected before the final run:

- Lazy below-the-fold images needed explicit `scrollIntoView` priming before
  checking `naturalWidth` in route sweeps (Firefox/WebKit showed unloaded
  lazy gallery images until primed; final run: 0 broken images).
- Seeding `localStorage` through a Playwright init script on every document
  overwrote theme persistence during reload tests; interaction contexts now
  seed once and reload normally. Theme persistence then passed in all 3
  engines.
- Firefox/WebKit serialize the collapsed reduced-motion duration as
  `0.00001s` rather than `1e-05s`; the assertion accepts both equivalent
  values.
- UIA maps `aria-pressed` theme buttons to `TogglePattern`, `aria-expanded`
  Menu to `ExpandCollapsePattern`, and regular buttons to `InvokePattern`;
  the harness now uses the matching pattern for each control. No page change
  was required for UIA naming or activation.

### 2.2 Minimal hardening and cleanup changes

| Change | Files | Rationale / verification |
| --- | --- | --- |
| Disabled unnecessary `Web resume` prefetch (hero and contact action) | `app/page.tsx` | Homepage route sweep confirmed **0** `/resume` RSC requests in all 3 engines × 4 layouts/themes; Lighthouse home JS/transfer fell 9.4 KiB / 17.6 KiB |
| Bounded terminal history | `components/identity-terminal.tsx` | Added `MAX_TERMINAL_ENTRIES = 50` with `.slice(-50)`; all 3 browser suites ran 55 commands and observed exactly 50 rows ending at `x54`, then `clear` → 0; focus retained |
| Removed unreachable `source:"cache"` branch | `content/github-types.ts`, `lib/github/display.ts`, `app/page.tsx` | Server only emits `live` or `fallback`; Next.js fetch caching remains intact. Confirmed compile, live API (`live`) and two fallback fixtures (`fallback`); source type is now `"live" \| "fallback"` |
| Renamed package / GitHub user agent | `package.json`, `package-lock.json`, `lib/github/server.ts` | `portfolio-v2` → `portfolio-v3`; user agent `portfolio-v3-github-integration`. No dependency versions upgraded |
| Corrected docs and CSP notes | `README.md`, `DESIGN.md`, `docs/GITHUB_ARCHITECTURE.md`, `docs/PROGRESS.md`, `docs/PHASE_G_VERIFICATION.md`, `docs/evidence/phase-g1/**` | Removed stale Tailwind/PostCSS/source:cache wording; recorded final status, CSP review, archive evidence |
| Archived and removed redundant files | 622 files listed in `archive-summary.json` | Historical PNGs, raw Lighthouse JSON, V1 root files, unused public images, obsolete prototype/hybrid scripts, PostCSS config; recoverable locally and from Git tag `checkpoint/phase-g1-start` |

No design composition, verified project fact, portrait, or existing user
flow changed.

---

## 3. Cross-browser compatibility report

Tooling: Playwright **1.66.0-alpha-2026-11-18** (host module, no project
dependency added), official browser installs on 2026-12-24 after checking
133 GiB free disk space. Downloads: Firefox **126.1 MiB**, WebKit **62.8 MiB**
(total 188.9 MiB); installed on disk: Firefox 354 MiB, WebKit 176 MiB.
Batches ran sequentially.

| Engine | Build | Browser version | Route matrix (15 routes × desktop/mobile × Light/Dark) | Checks | Result |
| --- | --- | --- | --- | --- | --- |
| Chromium | Playwright rev 1255 | 159.0.8154.6 | 60/60 | 22/22 | **PASS** |
| Firefox | Playwright rev 1578 | 159.0 | 60/60 | 22/22 | **PASS** |
| WebKit | Playwright rev 2395 | 27.2 | 60/60 | 22/22 | **PASS** |
| **Total** | | | **180/180** | **66/66** | **PASS** |

Coverage in every engine:

- All 14 sitemap routes (`/`, `/projects`, `/credentials`, `/github`, `/resume`,
  9 `/projects/<slug>` case studies) plus `/does-not-exist` (HTTP 404):
  status, one `<h1>`, one `<main>`, title, theme, canonical (not on 404),
  description, no overflow/clipping, no console/page/hydration errors, no
  failed same-origin resource responses. Light route sweeps verified every
  image and video element loads; all four layouts/themes verified layout,
  typography and media structure.
- Homepage: Newsreader display font, Geist body font, italic Signal Blue
  accent, two hero lines, `portrait.webp` loaded (naturalWidth > 0), 9 visible
  project tabs, named theme controls, labelled search/terminal edit fields.
  Zero `/resume` RSC prefetch requests.
- Interactive project stage: all 9 tab selections update title, tabpanel
  `aria-labelledby` and primary case-study link; real image loads for media
  projects; Gas Leak Alert honours no-media state; `/` shortcut, ArrowDown,
  Home/End, roving tabindex, search filter, live count, empty state and clear
  focus restoration, Escape clear.
- Projects explorer: 9 rows, search, Game chip filter, keyboard Enter on chip,
  A–Z sort, empty state/reset focus.
- Credentials: 12 rows, search/reset, category filter, certificate dialog
  open, image load, ArrowRight, focus trap, Escape focus restore/scroll unlock;
  mobile dialog fits viewport, footer Next changes certificate.
- GitHub explorer: 6 live repos, freshness label, search, Forks empty/reset,
  keyboard Originals filter.
- Mobile: two-column 9-tab stage, menu modal semantics, focus trap, inert
  background, scroll lock, theme switch/persistence after reload, Escape
  focus restore; mobile certificate dialog fit and footer navigation.
- Terminal: help, whoami, unknown command, clear, focus retention, 50-entry
  bound verified in all 3 engines.
- Media: Cinematic Code Lyrics video source/poster/controls/label + real
  images; Gas Leak Alert honest empty state.
- Reduced motion: animation/transition collapsed to 1e-05s/0.00001s, `html`
  `scroll-behavior: auto`, content visible, no overflow, 0 running animations.

Not claimed: native Safari, physical phones/tablets, real touch hardware,
spoken screen-reader output, or field INP.

---

## 4. Dependency cleanup summary

Confirmation method before removal: repository-wide imports/dynamic
references search (app, components, content, lib, scripts, CSS, config),
`npm explain` for each package, script/config inspection, and build/lockfile
inspection. No source import or dynamic reference existed for `motion`,
`tailwindcss`, `@tailwindcss/postcss`, or `postcss`; the only string
`"tailwindcss"` in content is an unrelated repository topic in
`content/github-fallback.ts`. Next.js keeps its own nested
`node_modules/next/node_modules/postcss` (`8.5.23`), so removing the root
`postcss` does not affect Next. No remaining tooling reads
`postcss.config.mjs`; its only plugin was `@tailwindcss/postcss`.

| Item | Before | After | Notes |
| --- | --- | --- | --- |
| Package name | `portfolio-v2` | `portfolio-v3` | package.json + lockfile |
| `motion` (dependencies) | `15.0.2` | removed | No import; 34–55 KiB JS already dropped in Phase F |
| `tailwindcss` / `@tailwindcss/postcss` (dev) | `4.3.5` / `4.3.5` | removed | Custom CSS only; no Tailwind directives/imports |
| `postcss` (dev) | `8.5.34` | removed | Next nested postcss 8.5.23 retained |
| `postcss.config.mjs` | 101 B tracked | archived + removed | No remaining PostCSS plugin config needed |
| Kept exact deps | `lucide-react@1.89.0`, `next@16.5.1`, `react@19.3.1`, `react-dom@19.3.1`, `sharp@0.35.6`, TypeScript/ESLint/types | unchanged | No unrelated upgrades; `sharp` retained for Next image optimization and local scripts |
| `package-lock.json` | 6,422 lines / 175,838 B | 5,664 lines | Diff: −766/+5 lines; 25 packages pruned from `node_modules` |
| `node_modules` | 494 MiB | 454 MiB | `npm ls` clean; no extraneous removed packages |
| `npm audit` | 0 vulnerabilities (G) | **0 vulnerabilities** | No `npm audit fix --force`; no external scan |

Post-cleanup verification: `npm run lint` (0 errors/warnings), `npm run
typecheck` (pass), `VERCEL_ENV=production npm run build` (20 routes, 9 case
studies, no prototype routes), functional/axe/responsive/browser/Lighthouse
suites all pass.

---

## 5. Archive manifest and recovery verification

Persistent archive: `home:/portfolio-evidence-local/phase-g1/archive/`
(outside Git), containing:

- `files/` — original relative paths for every archived file
- `manifest.json` — archive version, source branch/HEAD, and per-file
  `path`, `size`, `sha256`
- `SHA256SUMS.txt` — checksum listing for all archived files
- `README.md` — recovery instructions
- `verification.json` — integrity and sample-recovery result

Archived snapshot: **626 files, 256,534,166 bytes** (244.6 MiB). Verification:
all 626 files re-hashed against the manifest — **0 mismatches**; sample
recovery restored 7 representative files to
`home:/portfolio-evidence-local/phase-g1/recovery-sample/` and re-hashed each
— **7/7 match** (`index.html`, `IMG_7475.JPG`,
`public/images/cinematic.webp`, `scripts/hybrid-functional.mjs`,
`postcss.config.mjs`, a historical full-page PNG, and a raw Lighthouse JSON).

During classification, four compact verification summaries were identified
as important and restored to the repository from the archive (they remain in
the archive because the archive is a complete snapshot):
`docs/evidence/phase-2/lighthouse-summary.json`,
`docs/evidence/phase-2.1/lighthouse-summary.json`,
`docs/evidence/phase-f2/lighthouse-results.json`,
`docs/evidence/phase-g/lighthouse-results.json`.

Files removed from the repository after archive verification (**622 files,
256,439,232 bytes** = 244.6 MiB):

| Category | Files | Bytes | Examples |
| --- | ---: | ---: | --- |
| Raw historical PNG screenshots | 413 | 109,451,842 | `docs/evidence/**/*.png` |
| Raw full Lighthouse JSON reports | 194 | 146,316,353 | historical `lighthouse-*.json`, `phase-*/lighthouse/*.json` (excluding compact summaries) |
| Legacy V1 root files | 2 | 489,254 | `index.html`, `IMG_7475.JPG` |
| Unused public images | 3 | 71,034 | `public/images/{cinematic,coin,motion}.webp` (all references are `-poster`, `-final`, or docs-only) |
| Obsolete prototype/hybrid scripts | 9 | 110,648 | `scripts/hybrid-*.mjs` (4), `scripts/prototype-{audit,functional,interactions,shots,viewport-audit}.mjs` (5); `prototype-cdp.mjs` retained |
| Obsolete PostCSS config | 1 | 101 | `postcss.config.mjs` |

Kept: all phase reports (`docs/PHASE_*.md`, `docs/evidence/**/README.md`),
compact verification summaries, all representative WebP screenshots (278
files, 43.7 MiB), design references (`docs/design-references/`), active test
and maintenance scripts (`scripts/phase-g-*.mjs`, `phase-g1-*.mjs`,
`refresh-github-fallback.mjs`, `prototype-cdp.mjs`, CV generators), all
production project media (`public/media`, project/credential/CV assets), and
every Git checkpoint/tag.

Reading recovery: use `SHA256SUMS.txt` / `manifest.json` to verify, copy
`files/<path>` over the repository, or recover any removed file from tag
`checkpoint/phase-g1-start` with `git show checkpoint/phase-g1-start:<path>`.

---

## 6. Repository size comparison

Measured before this phase's cleanup and after cleanup (before final commit
where noted). `du` uses allocated disk blocks; tracked byte totals use exact
file sizes.

| Measure | Before | After | Notes |
| --- | ---: | ---: | --- |
| Tracked files | 1,149 files / 312,816,568 B (298.3 MiB) | **549 files / 57,714,461 B (55.04 MiB)** | Includes new G1 evidence/scripts; pre-existing `AGENTS.md` diff excluded from commit (HEAD blob retained) |
| `docs/evidence/` | 290 MiB | 47 MiB | 43.7 MiB representative WebP + compact summaries; 622 files archived |
| `public/` | 7.0 MiB | 7.0 MiB | 3 unused images removed (71 KB; allocation rounding) |
| `node_modules/` | 494 MiB | 454 MiB | 25 packages pruned |
| `.next/` raw local | 156 MiB | 157 MiB | Includes `.next/cache` 38 MiB and `.next/dev` 109 MiB local caches |
| Deployable `.next/` (excluding cache/dev) | — | 11 MiB | Static 1.3 MiB + server 9.5 MiB + manifests |
| Working tree excl. `.git`/`node_modules`/`.next` | ~300 MiB | 57 MiB | ~298 MiB tracked tree → 57 MiB including G1 evidence |
| Full checkout incl. `.git`/`node_modules`/`.next` | ~1.16 GiB | 884 MiB | Sum of measured components; approximate allocation |
| Git object database (`.git`) | 216 MiB | **217 MiB** (216.0 MiB object content) | Deletion does not remove historical objects |
| Estimated push size | n/a | ≈ **119.1 MiB** (`124,841,024` B pack) | Exact pack test of `origin/main..HEAD`; history retained; see §6.1 |

### 6.1 Why current-tree cleanup does not reduce Git history

Git is content-addressed and append-only for existing commits. Removing a
tracked file in a new commit only changes the new tree; blobs referenced by
older commits in this branch remain reachable from `HEAD` and are still sent
when the branch is pushed. The archive's 244.6 MiB removal therefore reduces
the **working tree and future checkout size**, but `.git` stays ~216 MiB (the
costliest objects are historical evidence PNGs/JSON and a legacy CV blob).
A local `git gc` would pack loose objects for speed but would not erase
history.

Optional history-cleanup recommendations (owner approval required; **not
executed**):

1. **Keep history as-is (safe default):** push `portfolio-v3` normally; the
   historical path strings are a low-risk username/local-path disclosure (no
   credentials were found), and all removed evidence remains in history.
2. **Rewrite only the new release branch with explicit approval:** use
   `git filter-repo --path docs/evidence --invert-paths` (or drop large
   historical paths/blobs) on a new branch/tag, preserve a local backup and
   tags, then force-push only with owner approval and coordinated PR update.
   This changes commit IDs/tags and must not be done without a backup.
3. **Simpler fresh release branch/squash:** create an orphan/release branch
   from final tree with a single clean commit, tag it, and deploy that; preserve
   all existing checkpoint tags locally. This drops history size but abandons
   the historical commit chain on the remote unless separately retained.
4. Do not use Git LFS or a second remote without owner approval; do not prune
   aggressively or rewrite `main`.

---

## 7. Performance comparison (controlled local production)

Conditions: `VERCEL_ENV=production npm run build` + `next start -p 3100`,
Lighthouse CLI **13.8.0**, headless Microsoft Edge **159**, default mobile
emulation + simulated throttling (RTT 150 ms, 1638.4 kbps, CPU 4×), 3
sequential mobile runs per surface on the 7 previously audited surfaces.
Machine: Windows 11, Ryzen 7 7445HS, 16 GB RAM (~3.7–3.9 GB free during
checks), owner workloads running; no simultaneous browser batches. Synthetic
lab results are not real-world INP.

| Surface | Mode | Runs | Performance / A11y / BP / SEO (median) | LCP ms (range) | TBT ms (range) | CLS | Transfer KiB |
| --- | --- | ---: | --- | ---: | ---: | ---: | ---: |
| Home `/` | mobile | 3 | **99** / 100 / 100 / 100 (99–100) | **908** (906–909) | **138** (83–143) | **0** | **379.1** |
| Projects | mobile | 3 | 100 / 100 / 100 / 100 | 757 (756–757) | 24 (24–43) | 0 | 414.0 |
| Obsidian Agent Bridge | mobile | 3 | 100 / 100 / 100 / 100 | 905 (904–906) | 25 (20–77) | 0 | 535.2 |
| AI Agent Workspace | mobile | 3 | 100 / 100 / 100 / 100 | 905 (905–905) | 29 (16–33) | 0 | 416.5 |
| Credentials | mobile | 3 | 100 / 100 / 100 / 100 | 1284 (1282–1284) | 19 (19–55) | 0 | 430.9 |
| GitHub | mobile | 3 | 100 / 100 / 100 / 100 | 756 (756–757) | 22 (19–22) | 0 | 377.7 |
| Resume | mobile | 3 | 100 / 100 / 100 / 100 | 756 (756–757) | 51 (17–55) | 0 | 349.7 |

**Homepage comparison with Phase G baseline** (all else equal except cleanup
and prefetch change):

| Metric | Phase G | Phase G.1 | Delta |
| --- | ---: | ---: | ---: |
| Performance | 100 | 99 | −1 (still ≥95 target) |
| Accessibility / BP / SEO | 100/100/100 | 100/100/100 | 0 |
| LCP | 908 ms | 908 ms | 0 |
| TBT median (range) | 81 ms (80–121) | 138 ms (83–143) | +57 ms (under 200 ms target) |
| CLS | 0 | 0 | 0 |
| Transfer | 396.7 KiB | **379.1 KiB** | **−17.6 KiB** |
| JS / CSS / fonts / image / doc KiB | 169.3 / 14.2 / 173.9 / 5.6 / 24.4 | 159.9 / 14.2 / 173.9 / 5.6 / 24.4 | JS −9.4; others 0 |

Home transfer dropped 17.6 KiB, giving **20.9 KiB headroom** under the
400 KiB budget. The two `/resume` RSC prefetch requests are gone; residual
client JS is the shared Next/React runtime + page interactivity. Home TBT
median 138 ms is within the ≤200 ms target but rose versus Phase G under
concurrent owner workloads; all three runs were 83–143 ms, and synthetic
variance is reported rather than optimized away at visual cost. All targets
pass: Performance ≥95 (Home 99; others 100), Accessibility 100, Best Practices
≥95 (100), SEO 100, mobile LCP ≤2.0 s (max 1284 ms), CLS ≤0.02 (0), median TBT
≤200 ms (max 138 ms), Home transfer ≤400 KiB (379.1 KiB). Supplementary local
cold-cache probe: home mobile 369.2 KiB, LCP 124 ms, CLS 0, 0 ms median long
task (probe, not Lighthouse/field data).

---

## 8. Minor production hardening and CSP review

- **Hero Resume prefetch:** `prefetch={false}` added to both homepage
  `Web resume` links (`app/page.tsx`); header/footer already disabled prefetch.
  Verified 0 `/resume` RSC requests in 12 route-matrix homepage entries
  (3 engines × 4 layouts/themes).
- **Terminal bound:** `MAX_TERMINAL_ENTRIES = 50` in
  `components/identity-terminal.tsx`; append slices to the latest 50 entries,
  preventing unbounded React state/DOM growth. Verified exact 50 entries after
  55 submissions and clear-to-zero in Chromium, Firefox and WebKit.
- **`source:"cache"`:** removed from `GitHubDataSource`, freshness helper and
  homepage label; server/API returns only `live` or `fallback`. Verified via
  live API and both fallback fixtures; fetch cache (`revalidate: 3600`) still
  works invisibly under `live`; architecture docs updated.
- **GitHub fallback pipeline:** `scripts/refresh-github-fallback.mjs` and the
  2026-12-24 snapshot (6 repos, 2 stars) preserved and re-verified; no new
  snapshot data invented; live and fallback labels remain honest.
- **Security headers:** all Phase G headers retained in `next.config.ts`
  (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`, production `Content-Security-Policy`). Functional
  regression verified headers on HTML and API; 0 CSP violations.
- **CSP `'unsafe-inline'` review:** built homepage HTML contains 25 inline
  `<script>` blocks (pre-paint theme script, JSON-LD, Turbopack bootstrap and
  Next RSC flight data), 0 `<style>` blocks, and 6 inline `style` attributes
  (`next/image` fill positioning + project media `aspect-ratio`). Removing
  `'unsafe-inline'` requires nonces/hashes with middleware/rendering changes
  plus inline-style refactoring; this is a major architecture change and was
  **not** attempted. CSP was not weakened or broadened. No nonce-based CSP
  without owner approval.

---

## 9. Security and privacy regression results

- **`npm audit`:** 0 vulnerabilities after dependency cleanup; no `npm audit
  fix --force`.
- **Functional/privacy suite:** 109/109 checks passed; **0 CSP violations**,
  **0 console/hydration errors**.
- **Secrets/bundles:** `.next/static` scan found no `GITHUB_TOKEN`,
  `VERCEL_OIDC`, `.env.local`, credential-store paths, local username paths,
  private CV names, or restricted repository names; no secret printed to logs
  or evidence. `.env.local` untouched/gitignored; `.env.example` lists only
  optional server-only `GITHUB_TOKEN`.
- **Routes/privacy:** all 14 public routes 200; public CV 200
  `application/pdf`; all 8 private/staging CV paths 404; all `/prototypes/*`
  routes 404; invalid slugs/routes 404; private CVs not tracked/deployed.
- **API/content boundaries:** server-only GitHub module; `/api/github` fixed
  account, allow-listed normalized fields only; no raw payload/token/error;
  XSS-safe React rendering; terminal hostile input inert; HTTPS URL validation;
  internal link crawl 200; external links `noopener noreferrer`; OG/Twitter
  raster images 200; canonical/JSON-LD/sitemap/robots verified.
- **Fallback fixtures:** invalid-token and network-failure production builds
  each returned `source:"fallback"`, snapshot 2026-12-24, 6 repos, 2 stars,
  honest message/badge/date, 3 valid featured case-study links, no
  restricted/local-path leaks, never labelled live. Live API returned
  `source:"live"`, 6 repos, 2 stars, hourly freshness.
- **Certificates:** 12 records; redaction metadata intact; rendered dialog
  inspected with no handwritten signatures visible.
- **Current tree:** no local username paths in tracked files; historical
  commits still contain old local-path strings (no credentials) because
  history was preserved — see §6.1/§10.

---

## 10. Visual verification

Fresh Phase G.1 captures in `docs/evidence/phase-g1/screenshots/` were
directly reviewed:

- `home-desktop-light-hero.webp` — warm ivory Hybrid Editorial hero, Newsreader
  headline with Signal Blue italic *intelligence*, portrait with blue circle,
  editorial metadata, CTAs, selected work starting above the fold.
- `home-desktop-dark-hero.webp` — warm near-black counterpart with correct
  contrast and typography.
- `home-mobile-light-full.webp` — full mobile layout stacks cleanly (portrait,
  hero, stage, terminal, systems band, about, credentials, open source,
  contact, footer); no horizontal overflow or clipping.
- `projects-desktop-light-full.webp` — archive header, search/sort/filter
  chips, all nine editorial rows with real media or honest placeholder.
- `case-oab-desktop-light-full.webp` — record rail, sections, video poster,
  evidence gallery, related/pager, no clipping.
- `credentials-desktop-light-dialog.webp` — certificate dialog on warm
  overlay, redacted certificate preview (no signatures), footer pagination.

No visual defect or regression from cleanup was observed; the approved
Hybrid Editorial identity remains intact. Automated captures are
representative, not a claim of testing every pixel on physical devices.

---

## 11. Remaining limitations

- Playwright WebKit 27.2 is not native Safari; no physical phone/tablet or
  real Safari testing. Touch/layout emulation is not hardware verification.
- Windows UIA checks used Chromium's accessibility tree; Narrator speech
  output was not captured, and NVDA/JAWS are not installed. Automated axe and
  UIA results are not full WCAG certification.
- Lighthouse Home Performance median is 99 (runs 99, 99, 100) and TBT 138 ms
  (range 83–143) under owner workloads; all targets pass, but desktop runs
  were not repeated in G.1 (Phase G desktop home was 100/100/100/100). Synthetic
  Lighthouse does not measure real-world INP.
- 200% zoom remains modelled as CSS viewport/zoom at matching DPR; no physical
  keyboard-zoom capture.
- CSP retains `'unsafe-inline'` for Next/Turbopack inline scripts, theme
  script, JSON-LD and inline style attributes; removing it needs an approved
  nonce/hash architecture.
- `.git` history retains old evidence blobs and local-path strings; a normal
  push sends that history (~119.1 MiB pack estimate). History
  rewrite is an owner decision and was not performed.
- `AGENTS.md` pre-existing `next dev` block remains uncommitted by design;
  production V2 is untouched.
- Archive lives on this machine only
  (`home:/portfolio-evidence-local/phase-g1/archive`); keep/back it up before
  deleting local workspace state.

---

## 12. Final release readiness checklist

| Area | Classification | Evidence / notes |
| --- | --- | --- |
| Functional correctness | **PASS** | 109/109 functional; 66/66 cross-browser checks; 180/180 route matrix; lint/typecheck/build |
| Security | **PASS** | `npm audit` 0; headers/CSP effective; 0 CSP violations; XSS/API/URL checks pass; no secrets in bundles/tree; CSP caveat documented |
| Privacy | **PASS** | Public CV 200; 8 private paths 404; prototypes 404; no private CV or restricted names; no local paths in current tree |
| Accessibility | **PASS** (automated + UIA; spoken screen reader **NOT TESTED**) | Axe 74/74, 0 violations; contrast 5,042/0; 0 targets/heading issues; 261/261 responsive/zoom; UIA 7/7; focus/keyboard/reduced-motion verified |
| Browser compatibility — Chromium/Firefox/WebKit | **PASS** (Playwright builds) | 22/22 checks each; 60/60 matrix each; exact versions recorded |
| Browser compatibility — native Safari / physical devices | **NOT TESTED** | Playwright WebKit ≠ Safari; no device lab |
| Visual consistency | **PASS** | Fresh Light/Dark desktop, mobile, projects, case study and dialog captures match approved Hybrid Editorial |
| Performance | **PASS** | Targets: Perf ≥95 (99/100), A11y 100, BP ≥95 (100), SEO 100, LCP ≤2 s, CLS ≤0.02, TBT ≤200 ms (max 138), Home transfer 379.1 KiB ≤400 |
| SEO / Open Graph / sitemap / robots / canonical | **PASS** | Functional suite 14 routes; JSON-LD; raster OG/Twitter; sitemap/robots verified |
| GitHub fallback freshness | **PASS** | Snapshot 2026-12-24 (6 repos/2 stars); live, invalid-token and network-failure verified; honest labels |
| Dependency hygiene | **PASS** | 4 unused deps + config removed; 25 packages pruned; no upgrades; audit 0; package `portfolio-v3` |
| Prototype exclusion | **PASS** | All `/prototypes/*` 404; no prototype routes/assets/fonts in build |
| Archive / repository hygiene | **PASS current tree**; history rewrite **OWNER APPROVAL REQUIRED** | 626-file archive verified + 7/7 recovery; 622 files removed; tracked 298.3 → 55.0 MiB; historical `.git` retained |
| Deployment configuration | **PASS locally**; deploy **OWNER APPROVAL REQUIRED** | Production build 20 routes; headers/OG verified locally; no main/production change |
| Rollback readiness | **PASS** | `checkpoint/phase-g1-start`, `checkpoint/phase-g-verified`, `checkpoint/phase-f2-hybrid`, archive, manifest; documented restore |
| Push / merge / deploy | **OWNER APPROVAL REQUIRED** | Not performed; Phase H not started |

**Release decision:** **Release-ready locally; no release-blocking defect.**
Push, merge, deploy, history rewrite and nonce CSP remain explicit owner
approvals; production remains V2 deployment
`dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`.

---

## 13. Recommended Phase H deployment plan

1. **Owner review:** review this report, `docs/evidence/phase-g1/`, the diff
   from `checkpoint/phase-g1-start`, and the external archive manifest. Keep
   `checkpoint/phase-g1-release-ready` locally.
2. **Decide history strategy before the first push** (owner approval):
   - Option A (safe default): push `portfolio-v3` as-is; accept historical
     evidence blobs/local paths in history (~119.1 MiB pack).
   - Option B (approved rewrite): rewrite only a new release branch/tag with
     `git filter-repo` (or fresh orphan release commit) after backup, update
     PR refs, then force-push only that branch; never rewrite `main` or delete
     local checkpoint tags. Do not run without explicit approval.
3. **Preview deployment:** push branch (or open PR from approved branch) and
   deploy a Vercel **Preview** from `portfolio-v3` only; never promote to
   Production without approval. Record new preview deployment ID.
4. **Preview verification:** verify live headers/CSP (nosniff, Referrer,
   XFO, Permissions, CSP + HSTS), raster OG/Twitter on all routes,
   sitemap/robots/canonical, public CV 200 + private paths 404 + prototypes
   404, GitHub live label and fallback fixture, certificate dialog, mobile
   menu/stage, and Lighthouse (Home transfer target ≤400 KiB).
5. **Merge/deploy gate:** on explicit owner approval, merge to `main` and
   deploy through Vercel; record the new production deployment ID (do not
   reuse old IDs), verify alias `https://zkafizh-portfolio.vercel.app`,
   production headers/OG/fallback, and update `docs/PROGRESS.md`. Keep rollback
   ready (Vercel previous deployment + local Git tags).
6. **Post-release (optional, approval-gated):** manual NVDA/Narrator/physical
   device pass; nonce/hash CSP architecture; consider history cleanup if
   public clone size is a concern; monitor real-user performance separately
   from synthetic Lighthouse.

Rollback: if preview/release checks fail, stop promotion and keep production
V2 (`dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`) serving; on merge, revert the merge
commit or roll back via Vercel to the previous known-good deployment; local
tree rollback instructions below.

---

## 14. Local checkpoint and rollback instructions

- Phase G.1 start checkpoint: annotated tag `checkpoint/phase-g1-start`
  (tag object `2dbd51cb550fa39633cf0c18ad7c1561e82b983a`) → commit
  `6d0c8de9a3570e824044984ce8d23d43955017ee` (`checkpoint/phase-g-verified`).
- End checkpoint: local commit on `portfolio-v3` + annotated tag
  `checkpoint/phase-g1-release-ready`.
- Pre-existing safe points: `checkpoint/phase-g-verified`,
  `checkpoint/phase-f2-hybrid` (`ca58142`), `checkpoint/phase-f11-hybrid`
  (`01b0c62`), earlier tags unchanged.
- No history rewrite, force-push, merge, deploy or aggressive Git pruning was
  performed. `main`/`origin/main` remain `2f9ede5`.

Non-destructive rollback examples:

```powershell
git status --short
git log --oneline -4
# Inspect/restore a removed file without switching branches:
git show checkpoint/phase-g1-start:docs/evidence/phase-5d/fullpage/desktop-home.png > restored.png
# Restore the whole external archive (verify first):
Get-FileHash home:/portfolio-evidence-local/phase-g1/archive/manifest.json
Copy-Item home:/portfolio-evidence-local/phase-g1/archive/files/* . -Recurse -Force
# Return to the pre-G.1 tree without destroying G.1 history/tag:
git switch --detach checkpoint/phase-g1-start
# Or revert the G.1 commit on portfolio-v3:
git switch portfolio-v3
git revert <phase-g1-commit-hash>
```

Do not force-reset a dirty tree; the pre-existing uncommitted `AGENTS.md`
`next dev` block is separate from Phase G.1 and preserved. The local archive
`home:/portfolio-evidence-local/phase-g1/archive/` contains `manifest.json`,
`SHA256SUMS.txt`, `README.md` and `files/` for full recovery.

---

## 15. Modified files and rationale

- `app/page.tsx` — `prefetch={false}` on hero/contact Resume links; removed
  unreachable `source:"cache"` label branch.
- `components/identity-terminal.tsx` — `MAX_TERMINAL_ENTRIES = 50` history
  bound.
- `content/github-types.ts`, `lib/github/display.ts`, `lib/github/server.ts`
  — removed `cache` source union/branch; user agent `portfolio-v3-github-integration`.
- `package.json`, `package-lock.json` — package renamed `portfolio-v3`;
  removed `motion`, `tailwindcss`, `@tailwindcss/postcss`, `postcss`; lockfile
  pruned with no unrelated upgrades.
- Removed after archive: `postcss.config.mjs`, `index.html`, `IMG_7475.JPG`,
  `public/images/{cinematic,coin,motion}.webp`, 9 obsolete
  `scripts/{hybrid,prototype}-*.mjs`, 413 historical PNGs and 194 raw
  Lighthouse JSON reports (see archive manifest for exact paths/hashes).
- `scripts/phase-g-functional.mjs`, `phase-g-audit.mjs`,
  `phase-g-viewport.mjs`, `phase-g-media.mjs`, `phase-g-fallback.mjs`,
  `phase-g-lighthouse.mjs`, `phase-g-perf.mjs` — added `EVIDENCE_DIR` (and
  raw-dir) env overrides so Phase G evidence stays preserved and G.1 writes
  separately.
- New `scripts/phase-g1-browsers.mjs` — three-engine Playwright suite;
  `scripts/phase-g1-uia.mjs` — Windows UI Automation check.
- Docs: `README.md`, `DESIGN.md`, `docs/GITHUB_ARCHITECTURE.md`,
  `docs/PROGRESS.md`, `docs/PHASE_G_VERIFICATION.md` (post-G note),
  `docs/PHASE_G1_VERIFICATION.md` (this report),
  `docs/evidence/phase-g1/**` (README, 11 JSON summaries, 6 WebP captures).
- Preserved uncommitted pre-existing `AGENTS.md` diff (not part of this
  commit); `main`, production, and historical tags untouched.
