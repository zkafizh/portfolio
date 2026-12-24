# Phase H — Release Preparation and Approval-Gated Deployment

- Date: 2026-12-24
- Repository: `home:/portfolio-vercel` (canonical), release worktree
  `home:/portfolio-vercel-release`
- Development branch: `portfolio-v3` at approved commit
  `3a9be1cb18ff79876ac0a6766e30c5dc2aa17980`
  (annotated tag `checkpoint/phase-g1-release-ready`)
- Release branch: `release/portfolio-v3` (local only), based on
  `origin/main` `2f9ede52cbfcab52d6e98bcc3a698b9296dc867e`
- Remote: `https://github.com/zkafizh/portfolio.git`
- Production alias: `https://zkafizh-portfolio.vercel.app`
- Existing V2 rollback deployment: `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`
- **Current status: Gate H.1 — local release preparation complete, awaiting
  explicit owner approval before any remote mutation.**
  No push, PR, preview trigger, merge, production deploy, history rewrite, or
  Vercel project/settings change has been performed. `main` and `origin/main`
  remain `2f9ede5`. Production remains the V2 deployment recorded above.

---

## 1. Backup and recovery

All backup artifacts are outside Git under
`home:/portfolio-evidence-local/phase-h/backup/`. The local disk had 133 GiB
free before backup operations.

| Artifact | Verification |
| --- | --- |
| `portfolio-vercel-20261224.bundle` (180 MiB; complete history) | `git bundle verify`: "records a complete history", "is okay"; SHA-256 `a6587a548b01a139e28600a884eb3df97aadbff6d8c57f4b6edeb06efe4c97e1` |
| `bundle-heads.txt` | Lists `main`, `portfolio-v2`, `portfolio-v3`, `origin/main`, and all 12 tags including every checkpoint tag; bundle records `HEAD` `3a9be1c` |
| `AGENTS.md.next-dev.patch` + `AGENTS.md.working` | Preserves the pre-existing uncommitted `next dev` rules block separately (blob `d2aeed9a86f8c8a9f3738342394660dfb7540e4c`); left untouched in the canonical working tree and excluded from the release tree |
| `archive-sha256-check.log` | Re-ran `sha256sum -c` on the Phase G.1 archive: **626/626 OK**, manifest count 626, total 256,534,166 bytes, 0 missing |
| Phase G.1 archive | `home:/portfolio-evidence-local/phase-g1/archive/` remains intact with `manifest.json`, `SHA256SUMS.txt`, `files/`, `verification.json` and recovery instructions |

Checkpoint tags verified before any work:
`checkpoint/pre-v3` (`2f9ede5`), `checkpoint/phase-b-signal-blue` (`ca256aa`),
`checkpoint/phase-c-homepage` (`73a80ad`), `checkpoint/phase-d-projects`
(`2c93aed`), `checkpoint/phase-e-migration` (`c4b97a2`),
`checkpoint/phase-f-polish` (`31dfccd`), `checkpoint/phase-f11-hybrid`
(`01b0c62`), `checkpoint/phase-f2-hybrid` (`ca58142`),
`checkpoint/phase-g-verified` (`6d0c8de`),
`checkpoint/phase-g1-start` (`6d0c8de`), and
`checkpoint/phase-g1-release-ready` (`3a9be1c`).

Recovery instructions:

1. Verify the bundle: `git bundle verify <bundle>`; list refs with
   `git bundle list-heads <bundle>`.
2. Restore all branches/tags into a new empty directory with
   `git clone <bundle> portfolio-recovery`, or fetch from the bundle into an
   existing repository (without overwriting unrelated work).
3. Restore the uncommitted `AGENTS.md` block with
   `git apply <backup>/AGENTS.md.next-dev.patch` (or compare against
   `AGENTS.md.working`).
4. Verify/restore the evidence archive from `home:/portfolio-evidence-local/phase-g1/archive/`
   using `sha256sum -c SHA256SUMS.txt` and copy needed paths from `files/`.
5. The bundle and archive live on this host only; copy them to a second
   backup location if off-device recovery is required.

Production configuration recorded before remote operations: Vercel project
name `zkafizh-portfolio` (local ignored `.vercel/project.json` has project ID
`prj_MJEAKwCbiLQoIag9Io6Nf5sf2JA6`); rollback production deployment
`dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`; public alias returned HTTP 200 with
`Server: Vercel`, HSTS, cache `STALE`, and no Phase G CSP header (V2). The
deployment-specific URL returns 302 to Vercel SSO with `X-Robots-Tag: noindex`.
Vercel CLI is not installed in the repo/PATH and the read-only public
deployment API without auth returned 403; no token or secret was read or
printed, and no deployment metadata was modified.

---

## 2. Clean release strategy

A separate Git worktree (`home:/portfolio-vercel-release`) was created from
`origin/main` `2f9ede5` on new local branch `release/portfolio-v3`. The
approved G.1 tree (`3a9be1c`) was loaded with `git read-tree --reset -u`, then
squashed into one clean release commit on top of `origin/main`. This preserves
the entire `portfolio-v3` development branch, its 10 commits, every checkpoint
tag, `main`, and existing public history. No force-push, orphan branch, new
remote, or history rewrite was used.

Release commit summary (parent `2f9ede5`):

- **672 changed paths vs `origin/main`**: 373 added, 36 modified, 263 deleted
  (the deletions are V2 legacy files and historical raw evidence that the
  approved V3 tree replaced; the approved G.1 tree has 549 tracked files and
  the release commit has 560, including the 11 release-only docs/evidence
  files).
- **Application parity:** after excluding release documentation files, the
  release tree is byte-identical to `3a9be1c` (`git diff` empty for all code,
  configuration, content, public assets, and scripts).
- **Release-only documentation differences (justified):**
  - `README.md` — durable release/deployment workflow and evidence link.
  - `docs/PROGRESS.md` — Phase H.1 status, backup and verification record.
  - `docs/PHASE_H_RELEASE.md` — this release report and approval-gate state.
  - `docs/evidence/phase-h/README.md` and `docs/evidence/phase-h/release/*.json` —
    compact release-candidate verification evidence (~0.6 MiB, under 5 MiB).
  No runtime code, visual design, verified fact, production asset, or
  dependency differs from the approved G.1 checkpoint.

Changed-file inspection (all added/modified paths reviewed by category and
automated content scan):

- Application code/config changes are the V3 Hybrid Editorial implementation,
  `next.config.ts` security headers, package cleanup (`portfolio-v3`, removed
  unused Tailwind/PostCSS/Motion), SEO/OG helpers, theme/menu/terminal/stage
  components, and refreshable GitHub fallback tooling.
- `public/cv/` tracks only `Muhammad-Azka-Hafizh-CV-Public.pdf`; no private CV
  file or `.env`/secret file is tracked. No raw PNG screenshots or raw
  Lighthouse JSON are added to the release tree. `docs/evidence/` additions
  are compact approved JSON/Markdown and representative WebP captures only.
- Prototype routes/assets are not present in `app/`, `public/`, or the build;
  only the test helper `scripts/prototype-cdp.mjs` and historical compact
  prototype review captures remain under `docs/`. V1 root `index.html` and
  `IMG_7475.JPG` are deleted.
- Secret/privacy scan of the release tree text: 0 local username paths, 0
  tokens/private keys/secret assignments, 0 private CV files; public email
  appears only as intentional public content. The only changed-path matches
  for "prototype" were the test helper and archived review thumbnails.

Push-size estimate for `release/portfolio-v3` vs `origin/main`:
**≈34.06 MiB** (*35.71 MB* pack measured on the release commit; roughly
85 MiB / 71% smaller than the 119.1 MiB full development-branch history).
By comparison, pushing the full
`portfolio-v3` development branch would send its retained history: estimated
**119.1 MiB** (`124,841,024` B pack), including historical evidence blobs.
The clean release branch avoids that history payload while keeping all local
history/tags intact.

---

## 3. Release-candidate verification

Performed sequentially in `home:/portfolio-vercel-release` against a clean
`npm ci` (347 packages) and `VERCEL_ENV=production npm run build` (20 routes,
9 case studies, no prototype routes), with `next start` on port 3100. Fixture
servers ran temporarily on port 3101 and were stopped after checks.

| Check | Result |
| --- | --- |
| `npm ci` | Pass (347 packages installed, lockfile unchanged) |
| `npm run lint` | Pass, 0 errors/warnings |
| `npm run typecheck` | Pass |
| `VERCEL_ENV=production npm run build` | Pass; 20 generated routes, no prototype routes; fresh `.next` 39 MiB |
| `npm audit` | **0 vulnerabilities** (info/low/moderate/high/critical all 0) |
| Functional/privacy/security/SEO suite | **109/109 passed**, 0 failed, 0 CSP violations, 0 console/hydration errors |
| Cross-browser smoke (release build) | **66/66 checks**, **180/180 route-matrix** entries: Chromium 159.0.8154.6, Firefox 159.0, WebKit 27.2; all 14 routes + 404, desktop/mobile, Light/Dark; stage/explorers/dialog/menu/theme/terminal/media/reduced-motion/overflow/console/hydration |
| Accessibility suite | **74/74 axe runs, 0 violations**; **5,042** contrast samples, 0 failures (lowest 5.17:1); 0 small targets; 0 heading/landmark issues; reduced-motion/focus checks pass |
| Responsive/zoom suite | **261/261 runs, 0 issues** (320–1920 Light, 5 Dark widths, 6 zoom configs 125–200%) |
| Media integrity | 14 routes, **51 images + 3 videos + 11 assets, 0 broken** |
| GitHub live | `source=live`, 6 eligible repos, 2 stars on originals, hourly freshness label, homepage live label |
| GitHub invalid-token fixture | Snapshot fallback 2026-12-24, 6 repos/2 stars, honest Snapshot badges/message on API, `/github`, homepage; never labelled live; no restricted/local-path leaks |
| GitHub network-failure fixture | Fetch-blocked production build/server: identical honest fallback snapshot/badges/message; never labelled live; no restricted/local-path leaks |
| Privacy boundaries | Public CV 200 PDF; all 8 private/staging CV paths 404; `/prototypes/*` and invalid routes 404; no private CV/prototype assets in build; restricted repo names absent |
| Security headers/CSP | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, production CSP present on HTML/API; 0 CSP violations; `powered-by` absent |
| SEO/OG/sitemap/robots/canonical | All 14 routes and 404 checked; OG/Twitter raster images and JSON-LD verified by functional suite; canonical/sitemap/robots pass |
| Supplementary local Lighthouse home mobile | 1 run: **100/100/100/100**, LCP 1034 ms, TBT 42.8 ms, CLS 0, transfer **379.1 KiB**; G.1 three-run baseline remains 99/100/100/100, LCP 908 ms, TBT 138 ms, CLS 0, 379.1 KiB |

Verification caveats: Playwright WebKit is emulation, not native Safari; no
physical-device, spoken screen-reader, or field INP measurement was made.
Automated axe/UIA results are not full WCAG certification. CSP retains
`'unsafe-inline'` for Next/Turbopack inline scripts/styles and the theme
script/JSON-LD; it was not weakened or replaced with a nonce architecture in
this release. The release worktree's one-run Lighthouse is supplementary; the
three-run G.1 medians remain the controlled performance baseline because the
application tree is unchanged.

---

## 4. Approval Gate H.1 — GitHub push

**Stop here.** No remote mutation performed.

- Backup verified: bundle complete + SHA-256; archive 626/626 OK; AGENTS
  modification preserved separately.
- Release commit: one clean commit on `release/portfolio-v3` (parent
  `2f9ede5`; hash recorded after commit creation and in the final gate
  handover).
- Release branch: `release/portfolio-v3` (local only; worktree
  `home:/portfolio-vercel-release`).
- Diff summary: 672 paths vs `origin/main` (373 A / 36 M / 263 D); application
  tree matches G.1 checkpoint; release-only docs listed in §2.
- Estimated push pack: **≈34.06 MiB** (vs 119.1 MiB full development
  branch; ~71% smaller, because only the clean squash commit is sent).
- Build/regression/security/privacy results: all pass as listed in §3.
- Current Vercel status: production unchanged at V2 deployment
  `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`; public alias HTTP 200; no preview or
  production promotion created.
- **Exact proposed command after owner approval:**
  ```bash
  git -C "<release-worktree>" push -u origin release/portfolio-v3
  ```
  This pushes **only** `release/portfolio-v3` (no `--tags`, no `--all`, no
  force, no `main`). A separate explicit approval is required to open a pull
  request and for Gate H.2 preview Vercel deployment.

---

## 5. Later gates (not started)

- **Gate H.2 — Vercel Preview:** after explicit push approval, push only
  `release/portfolio-v3`; open PR targeting `main` if authorized; locate the
  existing Vercel project's Preview deployment (do not create a project or
  change env/domains/billing); verify deployment commit/status, all routes,
  404/privacy boundaries, themes/mobile/stage, GitHub live/fallback, headers,
  OG/canonical/robots/noindex, and Lighthouse; provide actual preview URL;
  stop before merge/promotion.
- **Gate H.3 — Production:** after explicit preview approval, merge verified
  release into `main`, let existing Vercel automatic deployment trigger run
  (avoid duplicate manual deploy), record new deployment ID/URL/commit/time,
  preserve V2 rollback ID, run production smoke/Lighthouse; if material
  regression stop and present rollback.
- **Post-release maintenance:** periodically run
  `node scripts/refresh-github-fallback.mjs` when public repository data
  changes, run `npm audit` / lint / typecheck / build, and keep local bundles/
  archive; no automatic background jobs or paid services.

## 6. Known limitations and rollback

- No push, PR, Vercel Preview, or production deployment exists yet; V3 is
  local-only on `release/portfolio-v3` for owner review.
- WebKit/Firefox are Playwright builds; no native Safari, physical-device,
  spoken screen-reader, or field INP claim. 200% zoom is CSS viewport/zoom
  emulation.
- CSP retains `'unsafe-inline'`; nonce/hash CSP needs architectural approval.
- Git history still contains retained development history and old local-path
  strings (no credentials); the release branch itself is clean/new history
  only from `origin/main`. Do not force-push or rewrite existing history.
- Backup is local to this machine; copy it off-device for durable recovery.

Rollback: before any push, nothing remote changed. If a later preview or
production check fails, stop promotion and keep production V2
`dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N` serving; on merge, revert the merge commit
on `main` and redeploy V2 if needed. Local safe points remain
`checkpoint/phase-g1-release-ready` (`3a9be1c`), `checkpoint/phase-g1-start`
(`6d0c8de`), `checkpoint/phase-f2-hybrid` (`ca58142`), the bundle, and the
evidence archive. Never force-reset a dirty canonical worktree; the pre-existing
`AGENTS.md` block is preserved separately.
