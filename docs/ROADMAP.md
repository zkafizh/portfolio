# Roadmap — Portfolio V2

Phases 1, 2, 2.1, 3, 4, 5A, 5B, 5C, 5D, and 6A are complete (release candidate) on branch `portfolio-v2`. Phases 5D and 6 require owner approval.

## Phase summary

| Phase | Scope | Exit gate | Commit |
|---|---|---|---|
| 1 — Audit | Repository, GitHub, local projects, design/architecture review | Six Phase 1 docs committed; no site changes | `docs: complete phase 1 audit and inventory` |
| 2 — System | Next.js scaffold, tokens, content schema, shell, responsive layout | **Met:** build/typecheck/lint pass; axe 0; 4-width screenshots; Lighthouse 98–100 | `feat: establish v2 design system and app shell` |
| 2.1 — Refinement | Personal hero and terminal, identity strip, copy, dates, case-study disclosures | **Met:** build/typecheck/lint pass; axe 0; Lighthouse 100/100; 5 evidence captures | `feat: refine v2 hero and selected work` |
| 3A — Explorer | `/projects` search/filter/sort | **Met:** build/typecheck/lint pass; axe 0; keyboard verified | `feat: add searchable project explorer` |
| 3B — Case studies | 8 detail routes with evidence galleries | **Met:** all routes 200; invalid slug 404; no broken links | `feat: add project detail pages and case studies` |
| 3C — Credential inventory | 12 records; staged sanitized derivatives | **Met:** 12/12 accounted; classified; verification checked | `feat: add credential inventory and asset pipeline` |
| 3D — Credentials UI | `/credentials`, dialog, homepage section, nav | **Met:** dialog keyboard pass; Lighthouse ≥95 / a11y 100 | `feat: add credentials showcase and certificate previews` |
| 3E — Audit | Full audit, clean-checkout build, docs | **Met:** axe 0; medians at target; isolated `npm ci` build passes | `chore: finalize phase 3 audit and stabilization` |
| 4A — GitHub data | Server-only API module, endpoint, fallback | **Met:** live 200; secret scan clean; regressions pass | `feat: add resilient server-side GitHub data integration` |
| 4B — Dashboard UI | `/github` page, explorer, languages | **Met:** live/fallback verified; axe 0; Lighthouse at target | `feat: add GitHub dashboard` |
| 4C — Homepage + nav | Homepage GitHub, navigation | **Met:** section/nav verified; fallback verified | `feat: integrate GitHub showcase into homepage and navigation` |
| 4D — GitHub audit | Security/resilience/performance audit | **Met:** mocked failures pass; audit 0 vulns; medians at target | `chore: finalize GitHub integration audit and stabilization` |
| 4 — GitHub & case studies | Server-side GitHub route, cache/fallback, dashboard, detail content | API failure/rate-limit fallback tested; no token in client; data matches GitHub | `feat: add GitHub dashboard and project case studies` |
| 5A — CV and resume | Typed resume source, `/resume`, gated one-page PDF + DOCX | **Met:** 1-page ATS PDF; privacy reviewed; axe 0 | `feat: add professional resume and downloadable CV` |
| 5B — SEO/OG | Metadata, OG images, sitemap, robots, JSON-LD | **Met:** sitemap/robots/OG 200; Person+CreativeWork JSON-LD; env-gated indexing | `feat: add SEO metadata, Open Graph, sitemap and structured data` |
| 5C — Visual polish | Typed hierarchy, spacing, mobile polish, preflight | **Met:** preflight commit; baseline/final captures; Lighthouse P99–100 A100 BP100 local (SEO gated by env) | `style: refine portfolio visual hierarchy and responsive interactions` |
| 5D — Media showcase | Authentic project media improvements | **Met:** posters/videos/diagram from verified sources; Lighthouse P100 CLS0 | `feat: enhance portfolio with authentic project media and showcases` |
| 5 — Polish | Motion, responsive refinement, accessibility, performance, OG images | Lighthouse ≥ 95 all categories mobile/desktop; axe 0 serious/critical; reduced-motion pass | `polish: refine motion, accessibility, and performance` |
| 6A — Release candidate | Final audit, corrections, evidence pack | **Met:** build/lint/typecheck pass; axe 0; Lighthouse P100; blockers none | `chore: finalize portfolio v2 release candidate` |
| 6B/6C — Deploy | Vercel preview + approved production promotion | Pending owner approval (planning complete) | — |

No phase may deploy to production. Vercel previews are allowed only after Phase 6 approval. `main` remains production throughout.

## Phase 2 — Design system, architecture, responsive shell

**Status: complete (2026-12-09).**  
**Goal:** a real application shell and design proof, not the final homepage.

### Delivered

- Next.js 16.5.1 App Router shell with static rendering and strict TypeScript.
- Dark-only token system in `app/globals.css`; fonts via `next/font`.
- Typed content for projects, case studies, profile, skills, education, experience, currently-building, and GitHub fallback.
- Responsive homepage: header, hero, five-project editorial index, about, currently, sanitized systems case study, contact, footer, 404.
- Mobile menu with focus trap, inert background, Escape handling, and focus return.
- Copy-email interaction with `aria-live` feedback.
- Evidence screenshots and Phase 2 test record.
- No private repository names, no phone number, no third-party music.

### Tasks

1. Scaffold Next.js App Router with TypeScript, Tailwind CSS, ESLint, and strict `tsconfig`.
2. Add `next/font` with Instrument Serif, Manrope, and JetBrains Mono; self-host/ship licenses.
3. Define tokens in one place: color, type, spacing, radii, motion, container widths.
4. Create the typed content layer:
   - `content/profile.ts`
   - `content/projects.ts`
   - `content/github-fallback.ts`
   - `lib/projects.ts` for filtering/sorting helpers.
5. Build primitives:
   - `SkipLink`, `SiteHeader`, `MobileMenu`, `SiteFooter`
   - `SectionHeading`, `StatusBadge`, `ProjectMedia`, `TechList`, `CopyEmail`
6. Build a static homepage proof with header, hero, selected-work index, about, currently, systems, contact, and footer.
7. Add base metadata, favicon, and a placeholder-free 404 page.
8. Record design decisions and any token changes in `docs/DESIGN_SYSTEM.md`.

### Verification

- **Met:** `npm run typecheck`, `npm run lint`, and `npm run build` pass.
- **Met:** axe returns 0 violations at 1440×900, 768×1024, and 390×844.
- **Met:** no horizontal overflow at 1440, 1366, 1024, 768, 390 px.
- **Met:** skip link, mobile menu focus trap, Escape, focus return, and inert background verified.
- **Met:** fonts are loaded by `next/font`; no runtime Google Fonts request.
- **Met:** reduced-motion CSS verified.
- **Met:** Lighthouse 98 mobile / 100 desktop; screenshots saved in `docs/evidence/phase-2/`.

### Commit

`feat: establish v2 design system and app shell`

## Phase 2.1 — Visual refinement

**Status: complete (2026-12-09).**

- Added a personal technical hero with name, President University, computing-student context, and a limited local terminal.
- Added the verified identity strip and GitHub profile link.
- Rewrote selected-work copy and moved evidence/publication notes into case-study disclosures.
- Corrected project dates to verified 2026 ranges and switched the Survive preview to Barcode Sweep.
- Reduced desktop page height to 10,135 px; added hover/focus and active feedback.
- Lighthouse: 100 mobile / 100 desktop; axe: 0; no overflow or console errors.

## Phase 3 — Homepage and project showcase

**Goal:** a complete, truthful, responsive homepage and project index using verified content.

### Tasks

1. Hero: headline, plain-language intro, two actions, "currently" ledger, real portrait.
2. Selected work: editorial index with 4–5 approved projects; media preview on hover/focus; mobile stacked cards.
3. About: first-person statement, education/experience timeline, grouped verified skills.
4. Currently Building: Survive, Coin Collector, GasGuard, AI Workspace with accurate status.
5. Contact: email, GitHub, LinkedIn, Instagram; form with native fallback and accessible errors; remove phone unless approved.
6. All Projects:
   - search by title/summary/stack
   - filters: Web, Mobile, AI & Automation, Game, Creative Coding, IoT, Academic
   - sort: featured, newest, name
   - URL state optional; empty state.
7. Project detail template:
   - hero media
   - metadata rail
   - Context / System / Build / What broke / Evidence / Next
   - previous/next navigation.
8. Populate only verified projects from `PROJECT_INVENTORY.md`. Keep unverified claims out.
9. Optimize real media: AVIF/WebP, dimensions, posters, lazy loading.
10. Add per-page metadata and JSON-LD Person/Project where accurate.

### Verification

- All routes return 200; no broken internal links.
- Search/filter/sort covered by unit tests or a small test matrix.
- Keyboard-only pass through header, project index, and project detail.
- No console errors.
- Mobile 390 px and desktop 1440 px visual review.
- All media has alt text and captions where evidence is shown.
- No private repo URLs or unverified claims in rendered HTML.

### Commit

`feat: build v2 homepage and project showcase`

## Phase 4 — GitHub integration and case studies

**Goal:** live public GitHub data without exposing credentials or lying about activity.

### Tasks

1. Implement `app/api/github/route.ts`:
   - server-only `GITHUB_TOKEN`
   - `per_page=100`, owned repos
   - normalize fields: name, description, language, stars, forks, updated, topics, URL, fork/private flags
   - `fetch` with `revalidate: 3600` (no ETag; documented in `docs/GITHUB_ARCHITECTURE.md`)
   - timeout and fallback to `content/github-fallback.ts` (snapshot).
2. Build the dashboard:
   - summary counts
   - repository search
   - language filter
   - sort by updated/stars/name
   - originals/forks toggle
   - pagination or incremental reveal
   - loading, empty, error, cached/stale states.
3. Never send the token to the client. Verify by searching the built client bundle and network payloads.
4. Do not render a contribution graph unless a reliable authenticated source exists. State "not available" rather than inventing one.
5. Finish case-study content for approved projects:
   - Survive: authoritative loop, two waves, three disasters, progression, test evidence, open gates.
   - PPM: architecture, auth/CSRF, upload/order/payment flow, 47+19 tests, limitations.
   - Canteen: eight activities, SQLite schema, PBKDF2 migration, transactional checkout, team credit.
   - Cinematic: Remotion pipeline, Shiki tokenization, caret measurement, preview/QA.
   - Motion: full-canvas system, timeline contract, audio/QA gates, demo.
6. Add a public/private boundary note for projects that cannot link a repo.

### Verification

- API route returns normalized data matching GitHub for a sample of repos.
- Simulated 403/rate-limit and network failure show the fallback and a visible stale/error state.
- Token absent from client bundle and browser requests.
- Search/sort/filter deterministic; tests for edge cases (empty query, no language, forks-only).
- No private repository names or URLs rendered.

### Commit

`feat: add GitHub dashboard and project case studies`

## Phase 5 — Visual polish, motion, accessibility, performance

**Goal:** premium feel without regressing speed or access.

### Tasks

1. Refine typography, spacing, and project media composition at 1440/1024/768/390.
2. Add one-time section reveals and media hover/focus motion; no looping decoration.
3. Add page-level OG images from real project stills/typography.
4. Audit contrast for every token and state; fix failures.
5. Accessibility pass:
   - landmarks, heading order, skip link
   - mobile menu focus trap/inert
   - `aria-current`, filter announcements
   - form errors and status live region
   - 44×44 targets
   - reduced motion and forced colors.
6. Performance pass:
   - image dimensions/srcset/AVIF
   - video posters/metadata preload
   - client bundle audit
   - font subsetting
   - no layout shift.
7. Remove any placeholder copy, unused components, and dead CSS.

### Verification

- Lighthouse mobile and desktop: Performance, Accessibility, Best Practices, SEO ≥ 95.
- axe: 0 serious/critical on homepage, All Projects, and one project detail.
- Keyboard-only pass on every interactive surface.
- `prefers-reduced-motion` and 200% zoom.
- No horizontal scroll at 320–1440 px.
- Visual review with real media, not placeholders.

### Commit

`polish: refine motion, accessibility, and performance`

## Phase 6 — Testing, SEO, documentation, release preparation

**Goal:** a production-ready branch and a reviewable preview, not a production deploy.

### Tasks

1. Add only high-value tests:
   - content schema validation
   - project filter/sort helpers
   - GitHub normalization/fallback
   - Playwright smoke: home → project → GitHub → contact
   - axe on key routes.
2. SEO:
   - unique title/description per route
   - canonical URLs
   - OG/Twitter images
   - `sitemap.ts`, `robots.ts`
   - JSON-LD Person and CreativeWork where accurate
   - 404 and redirect behavior.
3. Link check: internal routes, repo links, demo links, email/LinkedIn/GitHub.
4. Documentation:
   - update `README.md` with setup/build/test
   - update `docs/TESTING.md` with actual results
   - update `docs/PROGRESS.md`
   - record any content still awaiting owner evidence.
5. Production build and preview deployment:
   - `npm run build`
   - verify preview at mobile/desktop
   - inspect bundle for secrets
   - confirm no private data.
6. Stop. Do not merge to `main` or deploy production without explicit approval.

### Verification

- `npm run build` clean.
- Playwright smoke passes.
- axe 0 serious/critical.
- Lighthouse thresholds met.
- Sitemap/robots/OG return 200.
- No secrets in client bundle.
- Preview URL reviewed and approved by owner.

### Commit

`chore: prepare v2 for release`

## Content decisions required before Phase 3

| Decision | Why it blocks work |
|---|---|
| Approve or reject the Next.js migration | Determines the entire implementation |
| Approve the five-project featured set | Determines homepage content and media work |
| Publish Survive repo/experience or approve a gameplay capture | Without it, the strongest project has no public proof |
| Publish PPM/Canteen repos or approve screenshot-only case studies | Determines links and claims |
| Remove or keep the public phone number | Privacy and Contact layout |
| Supply contribution statements for team projects | Prevents false attribution |
| Supply or drop QR Flow / Gas hardware evidence | Determines whether they appear at all |
| Approve dark-only launch | Avoids shipping the broken light theme |
| Approve CV creation and download | Hero/contact CTA |

## Deployment policy

- `main` is production. Do not merge or push `main`.
- Work stays on `portfolio-v2` until Phase 6 review.
- Vercel preview deployments are allowed only after approval; production promotion is a separate explicit action.
- GitHub Pages is a duplicate surface. Decide whether to retire it before launch; do not leave two canonical sites.

## Phase 4 implementation plan (proposed, not started)

**Goal:** live public GitHub data without exposing credentials or overstating activity.

1. **Server-only route** (`app/api/github/route.ts`): read `GITHUB_TOKEN` server-side only; fetch owned public repositories (`per_page=100`), normalize name/description/language/stars/forks/updated/topics/URL/fork/archived flags.
2. **Caching:** `fetch` with `revalidate: 3600` (no ETag; see `docs/GITHUB_ARCHITECTURE.md`); timeouts; degrade to the complete `content/github-fallback.ts` snapshot with a visible stale notice (partial totals are never shown as complete).
3. **Rate limits:** handle 403/rate-limit and 5xx by serving cached/fallback data and labelling it; never crash the page.
4. **Privacy:** never send the token to the client; exclude private, empty, and third-party repositories; verify by searching the built client bundle.
5. **Presentation:** quiet dashboard rows (name, description, language, stars, forks, updated, link) with search, language filter, sort, and originals/forks toggle; no invented contribution graph.
6. **Verification:** compare normalized output to GitHub for a sample; simulate 403/timeout; keyboard and axe pass on the dashboard.

## Phase 3 completion note

Phase 3 (3A–3E) is complete on `portfolio-v2`. Production remains V1 on `main`. Phase 4 requires owner approval before implementation.
