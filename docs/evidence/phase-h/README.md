# Phase H Evidence — Release Candidate (Gate H.1)

Date: 2026-12-24  
Repository: `home:/portfolio-vercel` (release worktree `home:/portfolio-vercel-release`)  
Release branch: `release/portfolio-v3`, based on `origin/main`
`2f9ede52cbfcab52d6e98bcc3a698b9296dc867e`  
Approved application tree: G.1 checkpoint
`3a9be1cb18ff79876ac0a6766e30c5dc2aa17980`
(tag `checkpoint/phase-g1-release-ready`)

These compact summaries were produced in the isolated release worktree from a
clean `npm ci` and production build (`VERCEL_ENV=production npm run build`),
served with `next start -p 3100` / fixture ports 3101. Raw logs stay outside
Git at `home:/portfolio-evidence-local/phase-h/`.

## Files

| File | Contents |
| --- | --- |
| `release/functional-results.json` | Phase G functional/privacy/security/SEO suite: **109/109 passed**, 0 failed, 0 CSP violations, 0 console/hydration errors |
| `release/browser-results.json` | Playwright 1.66.0-alpha (`chromium` 159.0.8154.6, `firefox` 159.0, `webkit` 27.2): **66/66 checks**, **180/180 route-matrix** entries across 15 routes (14 sitemap + 404), desktop/mobile, Light/Dark; 0 overflow/clipping/broken media/console/hydration errors |
| `release/audit-results.json` | Axe-core **74/74 runs, 0 violations**; **5,042** contrast samples, 0 failures; 0 small targets; 0 heading/landmark issues; reduced-motion and focus checks pass |
| `release/viewport-audit.json` | **261/261** responsive/zoom runs (320–1920 Light, 5 Dark widths, 6 zoom configs 125–200%), 0 overflow/clipping/split-viewport issues |
| `release/media-results.json` | 14 routes: 51 images, 3 videos, 11 local assets, **0 broken** |
| `release/github-live.json` | Live GitHub verification: `source=live`, 6 eligible public repositories, 2 stars on originals, honest hourly freshness label |
| `release/fallback-invalid-token.json` | Invalid-token fixture production build: API + static pages return snapshot 2026-12-24, 6 repos/2 stars, honest snapshot labels/messages, never labelled live, no restricted/local-path leaks |
| `release/fallback-network-failure.json` | Fetch-blocked network-failure fixture production build: same fallback snapshot/labels/messages, never labelled live, no restricted/local-path leaks |
| `release/lighthouse-home-mobile.json` | Supplementary single local home mobile Lighthouse run: 100/100/100/100, LCP 1034 ms, TBT 43 ms, CLS 0, transfer 379.1 KiB (3-run G.1 medians remain the release baseline: 99/100/100/100, LCP 908 ms, TBT 138 ms, CLS 0, 379.1 KiB) |

## Verification notes

- No application source, public asset, design token, verified fact, or
  dependency changed in the release commit; the application tree matches the
  approved G.1 checkpoint. Release-only documentation differences are listed in
  `docs/PHASE_H_RELEASE.md`.
- Playwright WebKit is not native Safari; no physical-device or spoken
  screen-reader testing was performed. Lighthouse is synthetic lab data, not
  real-world INP.
- Temporary fixture and production servers were stopped after verification.
  Fixture builds were overwritten by a final normal production build; `.next`
  is untracked and not part of the release commit.
- Never serialized credentials, tokens, private CV names, or restricted
  repository names into these evidence files.
