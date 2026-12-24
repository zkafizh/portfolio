# Phase F Evidence — Motion, Micro-interactions & Visual Polish

Date: 2026-12-18
Branch: `portfolio-v3` (local)
Baseline: `c4b97a28c5fa50087f007ef2bbe636340900b25f` (`checkpoint/phase-e-migration`)
Checkpoint after Phase F: `checkpoint/phase-f-polish`
Scope: final motion, interaction, typography/spacing, media framing, keyboard/touch
and reduced-motion polish across the existing Signal Blue surfaces. No new routes,
content schemas, runtime dependencies, or factual changes. Nothing pushed,
merged, or deployed.

## Prioritized visual audit findings

1. **Entrance timing exceeded the target vocabulary.** The hero entrance was
   560ms with 60-240ms stagger (up to 800ms). It is now a transform-only 300ms
   rise with no opacity gate and no layout shift, so the LCP text is never
   hidden and the reduced-motion fallback is immediate.
2. **Two client overlays pulled `motion/react` into shared JavaScript.** The
   mobile menu and certificate preview used the Motion runtime on every page,
   and the certificate dialog's `exit` prop could never run because of an early
   return. Both now use CSS-only entrance animations, close immediately, restore
   focus immediately, and add no animation dependency to the bundle.
3. **Evidence media zoomed on hover.** Homepage project images scaled 1.02 and
   credential certificate thumbnails scaled 1.015, which risked cropping
   evidence. Both zooms were removed; frames now respond with border emphasis
   and directional arrow motion instead.
4. **Hard-coded interaction durations.** 19 `duration-200` uses were replaced
   with the shared `--duration-base` token (180ms); fast feedback uses
   `--duration-fast` (120ms). The button transition now includes transform for
   a smooth 1px press state.
5. **Hover feedback was inconsistent and pointer-unaware.** Desktop nav had only
   active underlines, links had no directional cue, form controls had no hover
   border, and shared hover CSS was not gated. Added hover-capable underline for
   nav, subtle arrow shifts, search/select border hover, and wrapped shared
   hover styles in `@media (hover: hover)`.
6. **A real keyboard trap edge case existed in the dialog.** Clicking
   non-focusable dialog content could move focus outside the trapped region.
   Tab now returns focus to the first (or last on Shift+Tab) dialog control.
7. **Terminal affordance needed polish.** The command input now uses the blue
   caret, `enterKeyHint="send"`, and keeps focus after submit so keyboard/mobile
   users can run consecutive commands without re-entering the field.

## Motion specification and tokens

`DESIGN.md` is updated to `ENERGY 2 / RHYTHM 3 / MOTION 2`, matching the varied
editorial section rhythm already present.

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | `120ms` | color/border feedback, arrow shifts, press transition |
| `--duration-base` | `180ms` | standard interaction, nav underline, CSS overlay entrances |
| `--duration-slow` | `280ms` | larger surface transitions (reserved) |
| `--duration-reveal` | `300ms` | one-time hero transform entrance |
| `--ease-standard` | `cubic-bezier(0.2, 0.7, 0.2, 1)` | standard/editorial |
| `--ease-emphasized` | `cubic-bezier(0.2, 0.8, 0.2, 1)` | reserved emphasis |

- Overlays/menu enter with CSS-only opacity plus 6px transform; they close
  immediately. No decorative exit delays focus restoration.
- Animated properties are opacity, color, border-color, and transform only.
- No infinite loops, scroll reveal, carousels, lightboxes, or global JS loops.
- Under `prefers-reduced-motion: reduce`, animations are removed, arrows and
  media transforms are disabled, smooth scrolling is off, and content stays
  fully visible (`0` active animations and `0` transformed motion elements in
  the reduced-motion browser check).

## Visual and interaction improvements by surface

- **Global shell:** desktop nav gets a subtle hairline underline on hover/focus
  and blue active underline; brand monogram gets hover feedback; theme selector
  and mobile trigger have press states; mobile menu opens with a 180ms CSS
  fade/6px sheet enter and closes/focus-restores immediately.
- **Homepage:** hero entrance shortened to 300ms transform-only; terminal input
  retains focus after commands, has blue caret/enter hint, and verified focus
  ring; selected-work frames use border feedback instead of image zoom; evidence
  disclosure icon uses the shared duration token; arrow actions shift 1-2px.
- **Projects / case studies:** filter buttons get press feedback; project titles
  and cards use tokenized transitions; media framing is unchanged (no crop or
  zoom); previous/next and external arrows shift directionally on pointer
  hover and keyboard focus; sticky rail behavior unchanged.
- **Credentials / dialog:** removed thumbnail zoom, added frame border hover and
  focus-within feedback, filter press states, tokenized icon-button feedback;
  dialog uses dedicated CSS fade/panel rise, immediate close, immediate focus
  restoration and corrected Tab re-entry. Focus trap, Escape, arrows, scroll
  lock, redaction, and image loading remain intact.
- **GitHub:** repository/feature links and controls use tokenized transitions
  and press feedback; all data, stats, live/cache/fallback labels, filters,
  sorting, links, and API architecture unchanged. No new charts or invented data.
- **Resume / 404:** shared link/arrow/button feedback applied; verified facts,
  CV download, metadata, and copy unchanged.
- **Media evidence:** all real screenshots, videos, posters, captions, alt text,
  aspect ratios, `preload="none"`, and native controls preserved.

## Files created and modified

Modified (19):
`DESIGN.md`, `app/globals.css`, `app/github/page.tsx`, `app/resume/page.tsx`,
`components/case-study.tsx`, `components/certificate-preview.tsx`,
`components/credential-explorer.tsx`, `components/github-explorer.tsx`,
`components/hero-terminal.tsx`, `components/identity-strip.tsx`,
`components/mobile-menu.tsx`, `components/project-explorer.tsx`,
`components/sections/contact.tsx`, `components/sections/credentials.tsx`,
`components/sections/open-source.tsx`, `components/sections/selected-work.tsx`,
`components/site-footer.tsx`, `components/site-header.tsx`,
`components/theme-selector.tsx`.

Created in this directory: `README.md`, `functional-results.json`,
`axe-results.json`, `contrast-results.json`, `responsive-results.json`,
`interaction-results.json`, `reduced-motion-results.json`,
`fallback-results.json`, `performance-comparison.json`, and
`screenshots/*.webp` (22 representative images, 4.73 MiB total including
before/after pairs and interaction states). `package.json` and lockfile are
unchanged; the existing `motion` package is no longer imported by app code, so
it is omitted from route bundles without changing declared dependencies.

## Screenshots

Full raw PNG captures and detailed Lighthouse JSON live in the local archive:

`home:/portfolio-evidence-local/phase-f/`
(109 files, ~64 MiB: `screenshots-before/`, `screenshots-after/`,
`interactions-after/`, `lighthouse-before/`, `lighthouse-after/`, build logs).

Committed representative WebP set (`docs/evidence/phase-f/screenshots/`):

- `home-desktop-light-before.webp` / `home-desktop-light.webp`
- `home-desktop-dark.webp`, `home-mobile-light.webp`
- `projects-desktop-light-before.webp` / `projects-desktop-light.webp`
- `oab-desktop-light.webp`, `ai-workspace-mobile-dark.webp`
- `credentials-desktop-light-before.webp` / `credentials-desktop-light.webp`
- `dialog-desktop-dark-before.webp` / `dialog-desktop-dark.webp`
- `mobile-menu-dark-before.webp` / `mobile-menu-dark.webp`
- `github-desktop-light.webp`, `github-mobile-dark.webp`
- `resume-desktop-light.webp`, `notfound-desktop-light.webp`
- `interaction-hero-hover-light.webp`,
  `interaction-terminal-focus-light.webp`,
  `interaction-projects-focus-dark.webp`
- `fallback-github-desktop-light.webp`

## Direct visual and motion inspection

Captured and inspected actual browser states in headless Edge/Chromium against
the local production server:

- Homepage desktop/mobile Light/Dark; projects explorer desktop/mobile; case
  studies including Obsidian Agent Bridge and AI Agent Workspace; credentials
  rows; dialog Light/Dark and mobile; GitHub desktop/dark and mobile; resume;
  404; mobile menu Light/Dark; Open Graph unchanged from Phase E.
- Actual hover, focus-visible, pressed, dialog open/close, mobile navigation,
  reduced-motion, and fallback states were driven in Playwright.
- Confirmed: arrow icons translate only on pointer hover/focus; primary button
  press reaches `translateY(1px)`; project/credential evidence images remain
  untransformed on hover; terminal receives a visible focus ring and retains
  focus after submit; nav active underline is blue and inactive hover underline
  appears in neutral hairline; search border responds on hover; mobile menu
  focus moves inside, Escape closes and restores trigger focus; dialog opens
  with CSS animation, traps Tab after clicking content, navigates with arrows,
  closes with Escape and restores Preview focus; reduced-motion disables hero
  and dialog animations. No visual clipping, overflow, or contrast regression
  was found in the inspected states.

## Functional verification (`functional-results.json`, `interaction-results.json`)

- `npm run typecheck`: pass
- `npm run lint`: pass
- `npm run build`: pass (plain)
- `VERCEL_ENV=production npm run build`: pass
- Functional regression suite: **122/122 passed, 0 failed**
- Interaction suite: **27/27 passed, 0 failed**
- Routes: 14 sitemap routes 200; invalid routes/slugs 404.
- Public CV PDF 200; six private CV paths 404; GitHub live page and fallback
  fixture verified; home terminal `help`/`contact`/`clear`; projects/case-study
  navigation; theme persistence/System mode; mobile menu; Open Graph metadata.
- Fallback fixture: controlled invalid-token production build served on
  temporary port 3101; API and prerendered page both report `source: fallback`,
  snapshot `2026-12-09`, 4/4 repositories, 0 axe violations, no overflow, and no
  console errors. Fixture server was stopped and production was rebuilt without
  the invalid token.

## Accessibility and responsive results

- **Axe-core 4.14.1:** **70/70 zero-violation runs**, 0 violations across all
  14 sitemap routes in Light/Dark desktop/mobile, 404, dialog, empty states, and
  mobile menu. All runs: one visible `<h1>`, one `<main>`, no page overflow, no
  heading skips, 0 unexpected console errors.
- **Reduced-motion axe:** **6/6 zero-violation runs**, 0 active animations,
  0 transformed motion elements, 0 overflow, 0 console errors across home,
  projects, credentials/menu, and dialog states.
- **Contrast:** **324 rendered samples** (288 text, 36 borders), **0 failures**.
  Lowest text 4.95:1; lowest control border 3.03:1.
- **Responsive/zoom:** **170 runs**: 15 routes (14 sitemap + 404) x 5 widths
  (320/390/768/1024/1440) x Light/Dark = 150; 8 representative routes at
  200% zoom equivalent (720x450 CSS viewport, DPR 2) x 2 themes = 16;
  certificate dialog at 320/390 x 2 themes = 4. **0 overflow, 0 missing h1,
  0 dialog viewport problems.**
- Automated results are not a complete WCAG claim; keyboard, focus, zoom,
  contrast, and visual checks supplement them.

## Performance comparison (`performance-comparison.json`)

Lighthouse 13.8.0, local production server, headless Edge, mobile emulation,
three-run medians. Detailed raw before/after JSON is in the local archive
outside Git. Machine: Ryzen 7 7445HS, 16 GB RAM, RTX 3050 6 GB; Windows
background workload observed before the after batch included Packet Tracer, two
OMP processes, Brave, Roblox, and multiple Edge WebView processes, with ~1.37 GB
free physical memory. Builds and browser tests were sequential; no project
server was intentionally left running.

| Surface | Before median | After median | Delta |
|---|---|---|---|
| Home `/` | 98/100/100/100; LCP 955ms; TBT 151ms (165/151/137); CLS 0; 346.9 KiB; JS 193.8 KiB | **100/100/100/100; LCP 908ms; TBT 23ms (29/19/23); CLS 0; 307.3 KiB; JS 153.6 KiB** | -11.4% transfer, JS -40.2 KiB, TBT -128ms |
| Projects `/projects` | 100/100/100/100; LCP 910ms; TBT 65ms (42/138/65); CLS 0; 367.9 KiB; JS 213.0 KiB | **100/100/100/100; LCP 908ms; TBT 20ms (18/20/25); CLS 0; 313.3 KiB; JS 157.8 KiB** | -14.8% transfer, JS -55.2 KiB, TBT -45ms |
| OAB `/projects/obsidian-agent-bridge` | 99/100/100/100; LCP 1058ms; TBT 120ms (114/120/127); CLS 0; 467.7 KiB; JS 213.0 KiB | **100/100/100/100; LCP 1058ms; TBT 24ms (24/21/43); CLS 0; 413.2 KiB; JS 157.8 KiB** | -11.7% transfer, JS -55.2 KiB, TBT -96ms |
| AI Workspace `/projects/ai-agent-workspace` | 98/100/100/100; LCP 1058ms; TBT 153ms (114/153/165); CLS 0; 349.5 KiB; JS 213.0 KiB | **100/100/100/100; LCP 1058ms; TBT 24ms (22/24/28); CLS 0; 295.0 KiB; JS 157.8 KiB** | -15.6% transfer, JS -55.2 KiB, TBT -129ms |
| Credentials `/credentials` | 100/100/100/100; LCP 911ms; TBT 85ms (174/39/85); CLS 0; 384.8 KiB; JS 206.2 KiB | **100/100/100/100; LCP 909ms; TBT 19ms (32/17/19); CLS 0; 338.1 KiB; JS 158.9 KiB** | -12.1% transfer, JS -47.3 KiB, TBT -66ms |
| GitHub `/github` | 99/100/100/100; LCP 761ms; TBT 94ms (117/94/66); CLS 0; 327.9 KiB; JS 202.6 KiB | **100/100/100/100; LCP 757ms; TBT 20ms (32/17/20); CLS 0; 294.0 KiB; JS 168.2 KiB** | -10.3% transfer, JS -34.4 KiB, TBT -74ms |
| Resume `/resume` | 100/100/100/100; LCP 907ms; TBT 84ms (95/84/61); CLS 0; 323.1 KiB; JS 196.5 KiB | **100/100/100/100; LCP 907ms; TBT 17ms (16/19/17); CLS 0; 289.8 KiB; JS 162.6 KiB** | -10.3% transfer, JS -33.9 KiB, TBT -67ms |

**Long-task finding:** after runs recorded 2-4 long tasks per page, max
104-145ms, with **0ms unattributable** in every after run (before runs
contained several `Unattributable` long tasks and higher TBT). Removing the
Motion runtime from the shared client bundle explains the large JS transfer
and TBT reduction; no new animation dependency, timer, listener, or loop was
introduced.

## Evidence storage audit

- Phase F committed evidence: **4.73 MiB** before this README (30 files; 22
  WebP images plus compact JSON summaries), under the ~5 MiB target.
- Full raw Phase F archive is outside Git at
  `home:/portfolio-evidence-local/phase-f/` (~64 MiB, 109 files).
- Historical evidence remains untouched: 694 tracked files, ~253.9 MiB before
  Phase F; total repository evidence after Phase F is ~4.7 MiB larger.
- `docs/evidence` is not included in `.next` or served by the Next runtime; it
  remains in full Git clones. Phase H should still consider archiving old
  binary evidence or Git LFS approval.

## Known limitations

- Headless Edge/Chromium only; no Firefox, Safari, physical-device, screen
  reader, or real-world INP measurement.
- 200% zoom verification used the documented 720x450 CSS viewport at DPR 2
  equivalent, not a physical display zoom.
- `content/github-fallback.ts` remains intentionally stale (`2026-12-09`,
  4 repos/1 star; live data currently 6 repos/2 stars). Snapshot refresh is
  deferred to Phase G pending an approved verified generation workflow.
- The `motion` package remains declared in `package.json` though no longer
  imported; removing the unused declaration can be considered in Phase H after
  dependency approval. No runtime dependency was added.
- Local branch only; no push, merge, or production deployment.
