# Phase G: Independent Security, Quality & Release Audit

- Auditor: OMP session (DeepSeek V4.1 Flash), independent of the Phase F.2 author
- Date: 2026-12-24
- Status: **Conditionally passed (local)** — no critical/high blockers found;
  local verification complete and defects fixed. Firefox and WebKit remain
  NOT TESTED (binaries not installed; owner approval required). Push, merge
  and deploy remain OWNER APPROVAL REQUIRED. Production is untouched (V2
  deployment `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`).
- **Post-G update (Phase G.1):** owner-approved Firefox 159.0 / WebKit 27.2
  binaries were installed and verified; unused dependencies and archived
  redundant evidence were removed; hero Resume prefetch, terminal history
  bound and unreachable `source:"cache"` logic were addressed. See
  `docs/PHASE_G1_VERIFICATION.md` for final release status.
- Repository: `home:/portfolio-vercel` (local checkout; not pushed)
- Branch: `portfolio-v3`; audited baseline HEAD
  `ca581428f977de07a95e879347ac0a9dd6dc93c8` (tag
  `checkpoint/phase-f2-hybrid`); `main` and `origin/main` at `2f9ede5`
- Remote: `https://github.com/zkafizh/portfolio.git`; Phase G commit/tag:
  `checkpoint/phase-g-verified`
- Evidence: `docs/evidence/phase-g/` (compact, 4.6 MiB) and raw archive
  outside Git at `home:/portfolio-evidence-local/phase-g/`

---

## 1. Executive summary

The Phase F.2 Hybrid Editorial candidate matches its approved prototype and
is functionally solid: 109/109 independent checks, 74/74 axe runs with zero
violations, 5,042 contrast samples with zero failures, 261/261 responsive and
zoom runs, 51 images + 3 videos with zero broken media, and mobile Lighthouse
medians of 100/100/100/100 across all seven measured surfaces with all
performance targets met.

The independent audit still found real defects that previous reports missed,
all now fixed locally with minimal, reversible changes:

1. **GitHub fallback was stale** (2026-12-09, 4 repos/1 star vs live 6/2).
   Refreshed via a new validated, manually invoked script; fallback schema now
   preserves pushed dates, license and homepage semantics.
2. **Security headers were missing** (`X-Content-Type-Options`,
   `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, CSP). Added in
   `next.config.ts` (CSP production-only so `next dev` still works).
3. **Open Graph/Twitter images were missing** on `/projects`, `/credentials`,
   `/github`, `/resume`, and pointed at SVG diagrams for the two SVG-media case
   studies. All 14 routes now have raster OG/Twitter images.
4. **Reduced-motion smooth scrolling was not actually disabled** on `<html>`
   (only `.ph-root`/descendants were covered).
5. **Featured repository case-study links** in `/github` assumed
   `repo.name === project slug`; switched to the existing
   `caseStudySlugFor()` mapping and hidden when unmapped.
6. **Documentation/privacy drift:** README described the retired Tailwind/
   Motion/Instrument Serif stack; DESIGN.md claimed production status;
   AGENTS.md still named "Signal Blue"; GITHUB_ARCHITECTURE described an
   unimplemented pagination-cache branch; local Windows paths appeared in
   6 docs and 4 scripts. All corrected; no username paths remain in tracked
   files.

Homepage mobile transfer is 396.7 KiB against the 400 KiB target (+9.3 KiB
vs F2, mostly CSP headers repeated on subresources). It passes, with a 3.3
KiB margin; the Phase H plan records two safe options to recover ~12 KiB.
Firefox and WebKit are not installed; browsers coverage is Edge + Playwright
Chromium only, and is reported as NOT TESTED for those engines rather than
claimed.

## 2. Findings by severity

| # | Severity | Finding | Evidence / affected files | Reproduction | Impact | Remediation / status |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | Medium | Stale GitHub fallback snapshot (2026-12-09; 4 repos/1 star) | `content/github-fallback.ts` vs `GET /api/github` live (6 repos, 2 stars) | Compare snapshot date/counts with `https://api.github.com/users/zkafizh` | Fallback showed incomplete/inaccurate repository data during outages | **Fixed:** new `scripts/refresh-github-fallback.mjs` (validated, account-checked, no secrets), schema adds `pushedAt`/`homepage`/`license`, snapshot 2026-12-24 (6/2); `content/types.ts`, `lib/github/server.ts` |
| 2 | Medium | Missing HTTP security headers | `next.config.ts`; local/live headers before fix | `curl -I` showed no CSP/XCTO/Referrer/XFO/Permissions-Policy | Reduced defense-in-depth for XSS/framing/MIME sniffing; live Vercel only adds HSTS | **Fixed in branch (not deployed):** headers added in `next.config.ts`; CSP gated to production; verified on all routes/API and 0 browser CSP violations. Live V2 still lacks them until deploy |
| 3 | Medium | OG/Twitter images absent on four main routes; SVG OG image on two case studies | `app/projects|credentials|github|resume/page.tsx`, `app/projects/[slug]/page.tsx`, `lib/seo.ts` | Built HTML had no `og:image` on `/projects` etc.; OAB had `og:image=.../images/obsidian-agent-bridge.svg` | Broken/silent social previews | **Fixed:** shared `defaultOgImage` added to all main routes and non-raster case studies; SVG/raster detection; all 14 routes verified to resolve to 200 image |
| 4 | Medium | Reduced-motion did not disable smooth scrolling | `app/globals.css:html{scroll-behavior:smooth}`; media rule only targeted `.ph-root` | Emulate `prefers-reduced-motion: reduce`; computed `html` scroll-behavior was `smooth` | Motion-sensitive users still got animated scrolling | **Fixed:** `html { scroll-behavior: auto !important; }` inside the reduced-motion media query; verified + axe 0 |
| 5 | Low | Featured repo case-study link hardcoded repo name | `app/github/page.tsx` | Latent; all current featured names happen to equal slugs | Future featured repo without a case study would 404 | **Fixed:** uses `caseStudySlugFor()` and conditionally renders link; internal link crawl verified |
| 6 | Low | Local Windows username path in tracked docs/scripts | 6 docs (`PHASE_F1*`, `PHASE_F2*`, `PROGRESS`, `docs/evidence/phase-f*`) + 4 scripts | `git grep` for the local username matched | Username/local-path disclosure when branch is pushed to public repo | **Fixed in current tree:** replaced with `home:/...` or `os.homedir()`/`os.tmpdir()`; none remain. Historical commits still contain them (see §11) |
| 7 | Low | Docs contradicted code (README stack, DESIGN status, AGENTS system name, pagination-cache claim, F2 gallery overstatement) | `README.md`, `DESIGN.md`, `AGENTS.md`, `docs/GITHUB_ARCHITECTURE.md` | Read files vs package/app/layout/server behavior | Misleading repository docs | **Fixed** (all except the F2 historical report line; noted in §12/§13) |
| 8 | Low | Unused dependencies still declared | `package.json`: `motion@15.0.2`, `tailwindcss@4.3.5`, `@tailwindcss/postcss@4.3.5`, `postcss@8.5.34`; `postcss.config.mjs` | No imports/`@tailwind`/`motion/react` in app code; only `@tailwindcss/postcss` config remains | Dead install weight (dev-only; not shipped) | **Not changed (approval required):** documented in §4/§15 |
| 9 | Low | Homepage transfer margin 3.3 KiB; CSP headers on subresources; two `/resume` RSC prefetches | Lighthouse home run: 396.7 KiB; `network-requests` shows `/resume?_rsc` 1,206 + 7,244 B; CSP ~350 B on ~21 responses | Compare F2 387.4 vs G 396.7 KiB breakdown | Future additions could breach 400 KiB target | **Accepted (target met):** Phase H option to scope CSP to documents and/or add `prefetch={false}` to hero `Web resume` |
| 10 | Informational | Unreachable `source: "cache"` branch; unbounded terminal log array; unused public images; V1 root leftovers; obsolete prototype scripts | `content/github-types.ts`, `lib/github/display.ts`, `app/page.tsx`; `components/identity-terminal.tsx`; `public/images/{cinematic,coin,motion}.webp`; `index.html`, `IMG_7475.JPG`; `scripts/{hybrid,prototype}-*.mjs` | Static inspection | Dead code/weight; no user impact | **Phase H cleanup (approval required)**; none are deployed/served except the 3 unused public images (~71 KB) |
| 11 | Informational | Git history contains earlier CV blob under non-`Public` filename (`public/cv/Muhammad-Azka-Hafizh-CV.pdf`, 5,832 B, commit `f3f2e5f`) | `git log --all -- public/cv/`; extracted text contains email + Bekasi only, no phone/address | `git show f3f2e5f:public/cv/...` | Minor naming confusion; no private data exposed | **No rewrite performed**; see §11 remediation note |
| 12 | Informational | Synthetic performance variance | Home TBT runs 80/81/121 ms; Projects 17/18/112 ms; F2 home range 40–126 ms | `lighthouse-results.json` ranges | Occasional 99 performance score on one run; medians remain 100 and targets met | Report ranges; no code change |

No critical or high severity vulnerabilities were found.

## 3. Security and privacy results

**Secrets and environment.** `.env.local` exists locally and is gitignored;
it contains only a `VERCEL_OIDC_TOKEN` key (value never printed or copied into
any evidence). No `GITHUB_TOKEN` is present locally; `.env.example` documents
only the optional server-only `GITHUB_TOKEN`. Only `lib/github/server.ts`
reads `process.env.GITHUB_TOKEN`; `VERCEL_ENV` is read in `layout.tsx` and
`robots.ts`. No `NEXT_PUBLIC_*` variables exist. Tracked-file and history
secret scans found no `ghp_`, `github_pat_`, `sk-`, AWS keys, private keys or
bearer tokens. `.env` files were never tracked (only `.env.example`).
Client-bundle scan of `.next/static` found none of `GITHUB_TOKEN`,
`VERCEL_OIDC`, `.env.local`, `credentials-staging`, `local-deliverables`, or
the local username.

**Server/client boundaries and API.** `lib/github/server.ts` is marked
`"server-only"`. `/api/github` accepts no parameters, serves only fixed
`zkafizh`, and returns exactly `profile`, `repositories`, `statistics`,
`status` with normalized allow-listed repository fields. No raw GitHub
payloads, headers, tokens or internal errors are returned. Fallback messages
are static. API and pages send the new security headers; API keeps
`Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`.

**XSS, URLs, redirects.** React text rendering is used throughout. The only
`dangerouslySetInnerHTML` uses are the static pre-paint theme script and
`JSON.stringify` of static JSON-LD objects. Terminal input is rendered as
escaped text (hostile `<img onerror>` test produced no DOM/script execution).
All GitHub-derived URLs pass `safeHttpsUrl`; content links are static HTTPS.
An internal link crawl over all 14 pages found every internal href 200; every
`target="_blank"` link has `noopener`/`noreferrer`; no `javascript:` or
insecure `http:` links; no open redirect routes.

**Headers.** Added: `X-Content-Type-Options: nosniff`,
`Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`,
`Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(),
usb=()`, and a production-only `Content-Security-Policy` (`default-src 'self'`,
`base-uri 'self'`, `object-src 'none'`, `frame-ancestors 'none'`,
`form-action 'self'`, `script-src 'self' 'unsafe-inline'`,
`style-src 'self' 'unsafe-inline'`, `img-src 'self' data:`,
`font-src 'self' data:`, `media-src 'self'`, `connect-src 'self'`).
`poweredByHeader: false` already set. CSP keeps `'unsafe-inline'` because
Next injects inline bootstrapping/JSON-LD and the theme script; removing it
needs a nonce/hash architecture (Phase H). Vercel supplies HSTS at the edge
(confirmed on the live V2 deployment); local `next start` does not.

**Dependencies.** `npm audit`: **0 vulnerabilities** (456 total packages:
27 prod, 383 dev, 97 optional, 0 peer). No `npm audit fix`, no force fix, no
external scan service, no source upload.

**Privacy and prototype isolation.** Public CV `/cv/Muhammad-Azka-Hafizh-CV-Public.pdf`
returns 200 `application/pdf` (6,905 B, `%PDF-`); all 8 tested private/staging
paths (including `CV.pdf`, ATS/Modern/Private/ATS.docx, `local-deliverables`,
`.credentials-staging`) return 404. `/cv/Muhammad-Azka-Hafizh-CV.pdf` in old
Git history is an earlier public CV (no phone/address; email + Bekasi only).
No private CV files are tracked or deployed. Certificate previews: 12 public
records; handwritten-signature records carry redaction metadata in
`content/credentials.ts` and `docs/CREDENTIALS_PUBLICATION.json` says
signatures were redacted before publication; rendered dialog inspected here
(no signatures visible). Originals were not present to re-diff. All
`/prototypes/*` routes return 404; no prototype pages/assets/fonts exist in
the build; concept archive remains at `checkpoint/phase-f11-hybrid`
(`01b0c62`) and the local archive. All 14 public pages contain no phone-like
string, local path, credential-store name, private CV name, or restricted
repository name (`FinSpace`, `QR Flow`). Rendered HTML/API never label
fallback data live.

## 4. Source code and dependency audit

- **App Router architecture / boundaries:** server pages call
  `getGitHubDataset()` on the server; client components receive serializable
  slices only. Build: 20 routes (9 SSG case studies, `/` and `/github` ISR
  1h, `/api/github` dynamic, OG/icon/robots/sitemap); no prototype routes.
- **Theme:** pre-paint `THEME_INIT_SCRIPT` + storage key `portfolio-theme`;
  Auto/Light/Dark; single runtime `theme-color` meta; OS change listener and
  cross-tab `storage` sync; safe storage fallback; no light/dark flash or
  hydration error observed. `useSyncExternalStore` keeps one source.
- **Production Hybrid components:** header, mobile sheet (`useMenuDialog`
  focus/inert/scroll/Escape/focus-restore), footer, `ProjectStage` (ARIA
  vertical tablist, roving tabindex, `/` shortcut, Escape clear, live count,
  empty/clear focus restore, no-media state, `next/image` with `sizes`, SVG
  passthrough), `IdentityTerminal` (8-command allow-map, 32-char limit,
  lowercased, no eval/network, focus retained), explorers, `CertificatePreview`
  (dialog semantics, focus trap, arrows, Escape, scroll lock, mobile footer
  nav, load/error states), `ProjectMedia` (lazy/eager, `preload`, intrinsic
  aspect, video `preload="none"` + poster), copy email (clipboard + mailto
  fallback + live region), theme selector, section heading, badges, tech list.
- **CSS/tokens:** custom CSS only (`app/globals.css` 3,227 lines,
  `app/pages.css` 2,342 lines; 14.2 KiB transferred Lighthouse CSS).
  `light-dark()` tokens, polarity ink band/console, 2px radii, hairline rules,
  CSS-only motion, reduced-motion now also disables `html` smooth scroll.
  No Tailwind directives/imports and no prototype/Anton/Instrument/motion CSS
  references remain. No automated unused-selector purge exists; spot checks
  show live selectors only; a Phase H CSS-coverage scan is optional.
- **Fonts:** Newsreader variable normal + italic Latin, Geist, Geist Mono via
  `next/font`; no Anton/Instrument Serif in build; fonts 173.9 KiB Lighthouse
  transfer across four preloaded woff2 files (plus arrivals as used).
- **Data/GitHub:** typed content modules; normalization validates HTTPS URLs,
  excludes FinSpace/QR Flow and empty repos, caps topics at 20, keeps
  forks/archived classified; `safeHttpsUrl` normalizes homepage (trailing
  slash); fallback now carries dates/license/homepage. `source: "cache"` is
  unreachable dead union/UI branch (documented in GITHUB_ARCHITECTURE).
- **SEO/OG:** canonical URLs, titles/descriptions, JSON-LD on home/case
  studies, robots/sitemap gated to `VERCEL_ENV=production`; OG image is a
  1200×630 PNG; every route now advertises a raster OG/Twitter image.
- **Dead code / duplication / effects / leaks:** `ProjectStage` keydown
  listener cleaned up; `CopyEmail` timer cleared; `useMenuDialog` listener and
  body overflow restored; certificate keydown/scroll lock cleaned up;
  `ScrollToTop` route-only. `IdentityTerminal` log grows without bound per
  session (minor; max 32 chars/command). `languageOptions` includes
  "Unknown"; fine. Dead items: `source:"cache"` branch, 3 unused public
  images, V1 root `index.html`/`IMG_7475.JPG`, obsolete `scripts/hybrid-*`
  and `scripts/prototype-*` (keep `prototype-cdp.mjs` harness used by F2/G
  scripts), stale `package.json` name `"portfolio-v2"`.
- **Hydration/console:** 0 console errors or hydration warnings on all 14
  routes in Edge and Chromium, 0 CSP violations.
- **Dependency cleanup opportunities (proposal only, no uninstall):**
  - Remove `motion` (no `motion/react` imports).
  - Remove `tailwindcss`, `@tailwindcss/postcss`, `postcss`, and
    `postcss.config.mjs` (no Tailwind import/directives; delete the config so
    Next runs plain CSS). Verify build, lint, visual and Lighthouse after.
  - Keep `lucide-react`, `sharp` (Next image optimization/local scripts),
    `next`/`react`/`react-dom`, ESLint/TS/type packages.
  - Rename package to `portfolio-v3` when touching `package.json`.
  - `npm audit` reports zero vulnerabilities; no version upgrades needed.

## 5. GitHub fallback refresh results

- New script `scripts/refresh-github-fallback.mjs` (manual:
  `node scripts/refresh-github-fallback.mjs [--dry-run]`; optional
  `GITHUB_TOKEN` from env, never serialized). It verifies profile login
  `zkafizh`, fetches public `type=owner` repos only (max 5 pages), mirrors
  `lib/github/normalize.ts` rules (exclude finspace/qr-flow/qrflow and empty
  repos; keep forks/archived; cap topics 20), enforces HTTPS GitHub URLs
  inside the account and HTTPS homepages, validates every record, and refuses
  to write on failure.
- Snapshot refreshed to **2026-12-24**: 6 eligible public repos, 6 originals,
  0 forks/archived, **2 stars on originals**: `CanteenApp` (Java), `portfolio`
  (TypeScript; homepage `https://zkafizh-portfolio.vercel.app/`),
  `obsidian-agent-bridge` (Python, MIT, 1 star),
  `cinematic-code-lyrics` (JavaScript, MIT), `motion-graphics-agent-skill`
  (TypeScript, MIT, 1 star), `StudentApp` (Java). `pushedAt`, `updatedAt`,
  `license`, `homepage` are retained so fallback rendering matches live
  semantics; `profile.publicRepos` in fallback equals 6.
- Verified:
  - **Live:** `/api/github` `source=live`, 6 repos/2 stars, `/github` shows
    "GitHub API · hourly refresh" + fetched timestamp, home shows live label.
  - **Fetch cache:** with fresh `.next/cache/fetch-cache`, two `/api/github`
    requests produced only 2 upstream calls total (`/users/zkafizh` and
    `/users/zkafizh/repos?...`) — second request served from Next data cache.
    Note: `status.fetchedAt` is per-response assembly time, not the original
    upstream time; `source` stays `live`.
  - **Invalid-token fixture:** production build + server with
    `GITHUB_TOKEN=invalid-token-for-fallback-test` → API `source=fallback`,
    snapshot `2026-12-24`, 6 repos/2 stars, message "GitHub profile request
    failed; showing the latest snapshot."; `/github` shows Snapshot badge,
    verified date, message, 3 featured repos and valid case-study links; home
    shows Snapshot labels and 6-repo fallback counts; never labelled live.
  - **Network-failure fixture:** production build + server with a preload
    rejecting `https://api.github.com/*` → fallback snapshot `2026-12-24`,
    6 repos/2 stars, honest failure message; snapshot labels on `/github` and
    home.

## 6. Functional regression results

`docs/evidence/phase-g/functional-results.json`: **109/109 passed, 0 failed**,
0 CSP violations, 0 unexpected console/hydration errors.

Covered: headers/CSP/powered-by; OG image 1200×630 PNG; 14 routes 200; exact
14-URL sitemap; robots; 8 invalid/prototype routes 404; 404 content; public CV
200 PDF; 8 private/staging paths 404; privacy/restricted-name scan across all
routes; API key/field allowlist, live counts, headers, no restricted names;
SEO canonical/description/OG/Twitter on all 14 routes; no SVG OG image; raster
case-study poster retained; JSON-LD parse; internal link crawl all 200;
external link hygiene; fold contract at 5 viewports; theme switch/reload/
system OS live change/single meta/client navigation persistence; terminal all
commands + uppercase + unknown + hostile input + max length + clear; copy
email + live region; stage ARIA/tablist/roving/search/Escape clear/empty/
focus/Arrow/Home/End/all 9 mappings + media no-media; mobile stage/menu focus
trap/menu theme/Escape/close focus; reduced motion; projects explorer
search/filter/sort/empty/reset/9 links; all 9 case studies template/record/
related/pager/breadcrumbs/canonical/overflow + AI Workspace metrics/overview/
single hero diagram + Gas Leak placeholder + real raster media; credentials 12/
search/filter/empty/reset + dialog semantics/image/Tab trap/arrows/Escape/
focus/scroll + mobile dialog fit/footer nav; GitHub live 6/3/bars/stats/
search/forks empty/language/sort/no restricted; resume sections/projects/
credentials/CV/school.

Additional media check (`media-results.json`): 14 routes, 51 images, 3
videos, 11 local assets, 0 broken. `.next/static` scan: no secrets or paths.
Existing pnpm/npm not used; no new runtime dependencies added.

## 7. Cross-browser results

| Engine | Version | Result |
| --- | --- | --- |
| Edge (headless, CDP) | 159.0.4402.78 | All suites pass: functional, axe, viewport, media, perf, Lighthouse |
| Playwright Chromium | 159.0.8154.6 (Playwright 1.66.0-alpha-2026-11-18) | **15/15 checks passed**: all 15 routes desktop/mobile Light/Dark (1 h1/main, correct theme, title, no overflow, no console errors); terminal; stage `/` + filter + empty/clear + ArrowDown; theme persist reload; certificate dialog open/focus/image/Escape restore; mobile menu open/inert/scroll/Escape/focus; reduced motion; 0 console/page errors |
| Firefox | 162.0 (Playwright build not installed) | **NOT TESTED** — executable absent; estimated ~90 MiB download |
| WebKit | 27.2 (Playwright build not installed) | **NOT TESTED** — executable absent; estimated ~95 MiB download; not native Safari |

Requested owner approval: installing `firefox` + `webkit` via Playwright would
download roughly **185 MiB** and occupy roughly **500–600 MiB** installed
(plus small ffmpeg/winldd helpers). Do not install without approval; do not
treat WebKit as native Safari or emulation as physical-device testing.

## 8. Accessibility results

`docs/evidence/phase-g/audit-results.json`:

- **Axe-core: 74/74 runs, 0 violations** — 15 routes × Light/Dark ×
  desktop(1440×900)/mobile(390×844), certificate dialog (desktop Light/Dark,
  mobile Dark), mobile menu (Light/Dark), projects/credentials/GitHub empty
  states, stage filtered + empty states, and 4 reduced-motion runs. 0 page
  overflow, 1 `<h1>` / 1 `<main>` each, 0 unexpected console errors.
- **Contrast:** 5,042 rendered text samples (Light desktop + Dark mobile per
  route + dialog/menu states), **0 failures**, lowest 5.17:1 (white on
  `#2563EB` primary button/skip link; largest text ratio otherwise >7:1).
- **Targets:** 0 target-size issues (controls ≥44px height; non-inline links
  ≥24px; inline paragraph exception documented).
- **Headings/landmarks:** 60/60 route-theme-viewport checks: one `<h1>` first,
  no skipped levels, one `<main>`, `lang="en"`, non-empty title.
- **Focus:** skip link first; Tab outline solid 2px `rgb(37,99,235)` with 3px
  offset on skip/brand/nav links.
- **Reduced motion:** 4/4 combinations have no animation/transition >0.01s,
  `html` scroll-behavior `auto`, content visible, no overflow.
- **Zoom/reflow:** included in viewport audit (see §10); 200% zoom at
  1440×900 and 1366×768 and down to 320px width have no overflow/clipping.
- **Manual/keyboard checks:** focus trap Tab/Shift+Tab wraps (menu and
  dialog), Escape closes and restores trigger focus, background `inert` on
  menu, scroll lock, live counts/announcements, roving tabindex.
- This is not a full WCAG compliance claim: no screen-reader (NVDA/VoiceOver)
  run, no physical-device testing, and Firefox/WebKit axe runs are not done.

## 9. Direct visual review

Inspected the approved Concept D Hybrid prototype archive
(`home:/portfolio-evidence-local/phase-f2/prototype-archive/hybrid-desktop-{light,dark}.webp`)
against the final rendered captures (`docs/evidence/phase-g/screenshots/`),
including every public page on desktop and mobile plus dark key pages,
homepage full page (desktop Light/Dark, mobile Light), homepage stage states
(default, Cinematic, search, empty, Gas Leak no-media), mobile menu/stage and
certificate dialog (desktop Light, mobile Dark).

Result: the production homepage preserves the approved Hybrid Editorial
identity — warm ivory/near-black themes, Newsreader display and italic Signal
Blue accents, Geist UI, Geist Mono metadata, asymmetric hero with portrait and
blue circle, hairline rules/folios, ink Systems band, field-console terminal,
colophon footer — with only the approved F.2 refinements ("Web resume" vs
"Public CV · PDF", production header/footer, prototype link removed). All
pages share consistent header/footer, editorial rhythm and spacing; case-study
galleries and credential thumbnails render real media; Gas Leak Alert and
empty states are honest; mobile layouts stack cleanly; no unintended
horizontal scrolling, clipping or placeholder boxes were observed after
lazy-prime. No visual defects required changes. (An initial capture showed
blank lower-page media because the capture script did not prime lazy images;
re-capture with lazy-prime confirmed real screenshots; `media-results.json`
records 0 broken media.)

## 10. Performance comparison and long-task investigation

Controlled local production (`VERCEL_ENV=production`, `next start`), Edge
159 headless, Lighthouse CLI 13.8.0, mobile default emulation + simulated
throttling (RTT 150 ms, 1638.4 kbps, CPU 4×), 3 mobile runs per surface,
1 desktop home run, sequential with owner apps running (see
`docs/evidence/phase-g/README.md`).

| Surface | Mode | Perf / A11y / BP / SEO (median) | LCP ms (range) | TBT ms (range) | CLS | Transfer KiB |
| --- | --- | --- | --- | --- | --- | --- |
| Home `/` | mobile | 100 / 100 / 100 / 100 (99–100) | 908 (908–908) | 81 (80–121) | 0 | **396.7** |
| Projects | mobile | 100 / 100 / 100 / 100 (99–100) | 758 (758–760) | 18 (17–112) | 0 | 414.0 |
| OAB case study | mobile | 100 / 100 / 100 / 100 | 906 (906–907) | 25 (16–46) | 0 | 535.2 |
| AI Workspace | mobile | 100 / 100 / 100 / 100 | 906 (906–907) | 33 (28–48) | 0 | 416.5 |
| Credentials | mobile | 100 / 100 / 100 / 100 | 1285 (1284–1285) | 15 (14–17) | 0 | 430.9 |
| GitHub | mobile | 100 / 100 / 100 / 100 | 757 (757–759) | 36 (17–63) | 0 | 377.7 |
| Resume | mobile | 100 / 100 / 100 / 100 | 758 (757–759) | 47 (47–67) | 0 | 349.7 |
| Home `/` | desktop (1) | 100 / 100 / 100 / 100 | 288 | 0 | 0 | 398.5 |

All targets pass: Performance ≥95 (100 medians), Accessibility 100, Best
Practices 100, SEO 100, mobile LCP ≤2.0 s (max 1.285 s), CLS ≤0.02 (0),
median TBT ≤200 ms (max 81 ms home), homepage mobile transfer ≤400 KiB
(396.7 KiB). Credentials LCP 1285 ms (first preloaded thumbnail) unchanged.

Comparison anchors: Phase F2 home mobile 100/100/100/100, LCP 909 ms, TBT
89 ms (40–126), CLS 0, 387.4 KiB; Phase F home mobile 100/100/100/100, LCP
908 ms, TBT 23 ms, CLS 0, 307.3 KiB. Phase G transfer rises +9.3 KiB over F2
(JS +4.5, fonts +1.8, CSS +0.5, image +0.7, doc +0.5): CSP header (~350 B)
is repeated on ~21 responses and the in-viewport `Web resume` link prefetches
two `/resume?_rsc` requests (1,206 + 7,244 B). Both are Phase H options
(scope CSP to document routes; add `prefetch={false}` to that hero link),
which would recover ~12 KiB and widen the budget margin.

**Homepage TBT attribution (F 23 ms → F2 89 ms → G 81 ms median).** Ray
Lighthouse home diagnostics: long tasks on `/` document 157–176 ms
(initial HTML/CSS/layout), Unattributable 60–127 ms, and root framework chunk
`static/chunks/1gyf99v0xm-hn.js` 83–97 ms at ~3.47 s. Bootup time: `/`
~481–525 ms (script ~11–12 ms), Unattributable ~239–333 ms, framework chunk
~196–218 ms (script ~160–176 ms). Main-thread breakdown: Style & Layout
375–419 ms, Other 239–333 ms, Script Evaluation 201–218 ms, Rendering 61–70
ms, Script Parsing 29–34 ms, GC 7–8 ms. Unused JS 29.5 KiB; no third-party
scripts. The 229 KB raw framework chunk (`1gyf99v0xm-hn.js`, 73.1 KiB
transfer) carries React/Next runtime; the homepage page-specific client chunk
`158njswkhgol-.js` is only 12.7 KiB raw / 5.1 KiB transfer (ProjectStage,
terminal, copy email, header/theme). The rise vs Phase F tracks the approved
Newsreader font budget (fonts 173.9 KiB Lighthouse vs Phase F 82.3 KiB) and
homepage hydration/editorial layout under 4× CPU throttling; TBT remains well
under target (median 81 ms, max 121 ms) and the remaining Unattributable
long-task variance matches F2's 40–126 ms band. No further runtime
optimization was made to preserve the approved design.

## 11. Repository and evidence audit

- Tracked files before Phase G: 1,056; `docs/evidence/` ~285 MiB (phase-d
  75 MiB, phase-c 24 MiB, phase-4d 23 MiB, phase-e 22 MiB, …); `public/`
  7.0 MiB; `.git` **211 MiB** (1,715 loose objects = 210.24 MiB, one 412 KiB
  pack). Largest blobs are historical evidence PNGs (~2 MiB each) and
  `public/media/oab-review-cut-v31-primary.mp4` (3.77 MiB); duplicate
  Lighthouse JSONs and phase snapshots dominate history size.
- New Phase G committed evidence: **4.6 MiB** total (69 WebP screenshots
  4.2 MiB + compact JSON 0.4 MiB), under the 5 MiB guideline; raw PNGs/raw
  Lighthouse JSON (~100 MiB+) stay outside Git at
  `home:/portfolio-evidence-local/phase-g/`.
- Current tree cleanup candidates (not deleted): `public/images/cinematic.webp`,
  `coin.webp`, `motion.webp` (~71 KB unreferenced); root V1 files
  `index.html` (82.9 KB) and `IMG_7475.JPG` (406 KB, tracked); obsolete
  `scripts/hybrid-*.mjs` (4) and `scripts/prototype-*.mjs` (5; keep shared
  `prototype-cdp.mjs`); empty untracked `cache/` directory.
- History secret scan: no credentials/keys/tokens; `.env` never tracked;
  historical CV blob is earlier public CV (no phone/address); private CV
  variant names appear only in test-result JSON, not file contents.
  Local Windows paths (`C:\Users\<user>\...`) remain in historical commits
  from earlier phases even though the current tree is sanitized; the branch
  is not pushed. Remediation options before pushing: accept low-risk username
  path in history, or rewrite/squash the branch with explicit owner approval
  (do not rewrite history without approval; no secrets are at stake).
- Archived prototype recoverability: tag `checkpoint/phase-f11-hybrid`
  (`01b0c62`) resolves; local archive exists
  (`home:/portfolio-evidence-local/phase-f2/prototype-archive/`).

## 12. Modified files and rationale

Audit fixes (committed as checkpoint/phase-g-verified):

- `next.config.ts` — production security headers (CSP only in production).
- `app/globals.css` — reduced-motion `html { scroll-behavior: auto !important; }`.
- `lib/seo.ts` (new), `app/projects/page.tsx`, `app/credentials/page.tsx`,
  `app/github/page.tsx`, `app/resume/page.tsx`,
  `app/projects/[slug]/page.tsx` — shared default OG/Twitter image for
  child routes; raster-only case-study OG images (SVG falls back to PNG);
  featured repo link uses `caseStudySlugFor()` and hides when unmapped.
- `content/types.ts`, `content/github-fallback.ts`, `lib/github/server.ts` —
  fallback schema (`pushedAt`, `homepage`, `license`) and refreshed
  2026-12-24 snapshot (6 repos/2 stars).
- `scripts/refresh-github-fallback.mjs` (new) — validated manual fallback
  generator.
- `scripts/phase-g-functional.mjs`, `phase-g-audit.mjs`,
  `phase-g-viewport.mjs`, `phase-g-media.mjs`, `phase-g-shots.mjs`,
  `phase-g-perf.mjs`, `phase-g-lighthouse.mjs`, `phase-g-browsers.mjs`,
  `phase-g-fallback.mjs` (new) — reproducible Phase G verification scripts.
- `README.md`, `DESIGN.md`, `AGENTS.md` (wording line only; pre-existing
  `next dev` block untouched), `docs/GITHUB_ARCHITECTURE.md` — documentation
  corrections (stack, status, design name, pagination/cache behavior,
  fallback refresh workflow, inventory).
- `docs/PHASE_F1_EXPLORATION.md`, `docs/PHASE_F1_1_HYBRID.md`,
  `docs/PHASE_F2_HYBRID_PRODUCTION.md`, `docs/PROGRESS.md`,
  `docs/evidence/phase-f/README.md`, `docs/evidence/phase-f2/README.md` —
  replaced local Windows paths with `home:/...`.
- `scripts/browser-test-harness.mjs`, `scripts/f2-lighthouse.mjs`,
  `scripts/f2-shots.mjs` — use `os.tmpdir()`/`os.homedir()` instead of a
  hardcoded username path.
- `docs/PROGRESS.md`, `docs/PHASE_G_VERIFICATION.md` (new),
  `docs/evidence/phase-g/**` (new) — Phase G report/evidence.
- Untouched/pre-existing: `AGENTS.md` `next dev` generated block and
  `next-env.d.ts` remain uncommitted; `package.json`/`package-lock.json`
  unchanged (no dependency installs/removals).

## 13. Remaining limitations

- Firefox and WebKit are NOT TESTED (binaries absent; estimated ~185 MiB
  download, ~500–600 MiB installed); Chromium/Edge only. No native Safari,
  physical phone/tablet, or screen-reader (NVDA/VoiceOver) testing.
- 200% zoom is modelled as CSS viewport / zoom at matching DPR, not physical
  keyboard zoom; Lighthouse/probes are synthetic lab measurements, not
  real-world INP/field data.
- Only 1 desktop Lighthouse run per surface in F2; Phase G measured only
  desktop home (1 run) and mobile 3-run medians per task scope.
- Homepage mobile transfer has 3.3 KiB margin (396.7/400 KiB); CSP
  `'unsafe-inline'` remains for Next inline scripts/styles; CSP is not
  evidence-based nonce policy.
- GitHub fallback refreshes are manual; `source: "cache"` is not emitted
  (fetch cache works invisibly and `fetchedAt` is response-assembly time);
  live GitHub rate limits without a token (60/h) are mitigated by 1h cache.
- Unused dependencies/scripts/assets remain declared/tracked pending owner
  approval; `.git` and tracked historical evidence (~285 MiB) remain large;
  historical commits retain old local-path strings (no secrets).
- Phase F.2 report line claiming AI Workspace "renders gallery" is
  historical: its duplicate architecture item is intentionally deduped to
  the hero (verified: metrics 3, overview 4, hero diagram 1, gallery 0).
- Production still runs V2 (`dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N`); new headers,
  OG fixes, fallback and reduced-motion fix are local until approved deploy.

## 14. Release readiness checklist

| Area | Classification | Notes |
| --- | --- | --- |
| Functional correctness | **PASS** | 109/109 checks; lint/typecheck/build pass; 14 routes, 9 case studies, explorers, dialog, terminal, themes, mobile menu, CV, 0 console/hydration errors |
| Security | **PASS** | npm audit 0; no secrets/tokens tracked or in client; server-only boundary; sanitized API; XSS-safe; URL validation; CSP + 4 headers added (prod); external links safe |
| Privacy | **PASS** | Public CV 200; 8 private/staging paths 404; no private CV tracked; cert redaction metadata/intact; no phone/private paths/restricted names in HTML/API; local paths sanitized in current tree |
| Accessibility | **PASS** (automated + manual keyboard/focus/zoom; not full WCAG) | 74/74 axe runs 0 violations; 5,042 contrast samples 0 failures; 0 target/heading issues; reduced motion; focus visible; focus traps/restores; 200% zoom/reflow. Screen reader NOT TESTED |
| Browser compatibility — Chromium/Edge | **PASS** | Edge 159 CDP suites + Playwright Chromium 15/15 |
| Browser compatibility — Firefox/WebKit | **NOT TESTED** | Binaries absent; ~185 MiB download / ~500–600 MiB installed; **OWNER APPROVAL REQUIRED** to install |
| Visual consistency | **PASS** | Direct review of all pages desktop/mobile vs approved Hybrid prototype; no overflow/clipping; honest empty/no-media states |
| Performance | **PASS** | Mobile medians 100/100/100/100 all 7; LCP ≤1.285 s; TBT ≤81 ms home; CLS 0; home transfer 396.7 KiB ≤400 (tight margin) |
| SEO / Open Graph | **PASS** | 14-URL sitemap, robots, canonicals, descriptions, JSON-LD, 1200×630 PNG, raster OG/Twitter on all 14 routes |
| GitHub fallback freshness | **PASS** | Snapshot 2026-12-24, 6 repos/2 stars; live/cache/invalid-token/network verified; honest labels |
| Dependency hygiene | **PASS for vulnerabilities; OWNER APPROVAL REQUIRED for cleanup** | npm audit 0; `motion`, Tailwind/PostCSS unused and still declared; no installs/removals without approval |
| Prototype exclusion | **PASS** | All `/prototypes/*` 404; no prototype routes/assets/fonts in build; archive at `checkpoint/phase-f11-hybrid` and local archive |
| Repository hygiene | **PASS current tree; OWNER APPROVAL REQUIRED for Phase H cleanup/history** | New evidence 4.6 MiB; local paths sanitized; no secrets. `.git` 211 MiB, evidence 285 MiB, V1 leftovers/unused assets/scripts remain |
| Deployment configuration | **PASS (local production build); OWNER APPROVAL REQUIRED to deploy** | `VERCEL_ENV=production` build passes 20 routes; headers/OG verified locally; Vercel HSTS confirmed; prod remains V2 `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N` |
| Rollback readiness | **PASS** | `checkpoint/phase-f2-hybrid` (`ca58142`) and `checkpoint/phase-g-verified` tags; main untouched at `2f9ede5` |
| Push / merge / deploy | **OWNER APPROVAL REQUIRED** | Not pushed, merged, deployed or history-rewritten |

**Release decision:** No critical/high security or privacy issue, core breakage
or unresolved material regression. Phase G is **conditionally passed locally**:
cleared for owner review and optional Firefox/WebKit installation; push,
merge, deploy and Phase H cleanup require explicit owner approval.

## 15. Phase H recommendations

1. **Archive and current-tree cleanup (approval required):** remove unused
   public images (`cinematic.webp`, `coin.webp`, `motion.webp`), V1 root
   leftovers (`index.html`, `IMG_7475.JPG`), obsolete `scripts/hybrid-*.mjs`
   and `scripts/prototype-*.mjs` (keep `prototype-cdp.mjs` harness); decide
   whether F2/G verification scripts stay in `scripts/` or move to a compact
   evidence archive; remove empty `cache/`; keep compact evidence under
   `docs/evidence/phase-g/` (4.6 MiB).
2. **Git history size (separate explicit approval):** decide between keeping
   historical evidence in history (local `git gc` can pack loose objects
   without rewriting history) or rewriting/squashing the branch before first
   push to drop ~285 MiB tracked evidence and old local-path strings. Do not
   filter/rewrite or force-push without approval.
3. **Dependencies (approval required):** remove `motion`, `tailwindcss`,
   `@tailwindcss/postcss`, `postcss` + `postcss.config.mjs`; rename package to
   `portfolio-v3`; re-run lint/typecheck/build/axe/Lighthouse after removal.
4. **Performance margin:** scope CSP/security headers to document/API routes
   (avoid header bytes on `/_next/static` assets) and/or add
   `prefetch={false}` to the hero `Web resume` link to recover ~12 KiB
   homepage transfer; consider `source:"cache"` removal or keep documented.
5. **Security follow-through:** consider nonce/hash CSP to drop
   `script-src 'unsafe-inline'` (requires middleware/architecture change);
   confirm Vercel still sends HSTS and new headers after deployment; consider
   `npm ci` from a clean clone before release.
6. **Cross-browser/screen reader:** on approval install Playwright Firefox +
   WebKit (~185 MiB) and run `scripts/phase-g-browsers.mjs`; perform manual
   NVDA/VoiceOver pass and physical phone check.
7. **Release (owner):** push `portfolio-v3`, open/merge to `main`, deploy
   through Vercel, verify new deployment ID/headers/OG/fallback on the live
   domain, and record the deployment in PROGRESS. Keep `main` at `2f9ede5`
   until then.

## 16. Local checkpoint and rollback instructions

- Phase G commit: on `portfolio-v3` above `ca58142`, annotated tag
  `checkpoint/phase-g-verified` (`git rev-parse checkpoint/phase-g-verified^{commit}`).
- Pre-Phase-G safe point: `checkpoint/phase-f2-hybrid` (`ca58142`); pre-F.2:
  `checkpoint/phase-f11-hybrid` (`01b0c62`).
- Rollback without history rewrite:

  ```powershell
  git status --short
  git log --oneline -3
  # Inspect Phase G without switching branch:
  git show --stat checkpoint/phase-g-verified
  # Return to the audited F.2 tree (keeps G in history/tag):
  git switch --detach checkpoint/phase-f2-hybrid
  # Or revert the Phase G commit on portfolio-v3:
  git switch portfolio-v3
  git revert <phase-g-commit-hash>
  ```

- Do not force-reset a dirty tree; the pre-existing uncommitted `AGENTS.md`
  `next dev` block and `next-env.d.ts` diff are separate from Phase G and were
  deliberately left uncommitted. `main`/`origin/main` remain at `2f9ede5`.
  Production V2 deployment `dpl_M87PLzZRCb2HQWhnBVU61ZqVEq8N` is untouched.
