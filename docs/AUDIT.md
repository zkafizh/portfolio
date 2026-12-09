# Phase 1 Audit — Portfolio V2

Date: 2026-12-09  
Canonical repository: `https://github.com/zkafizh/portfolio`  
Phase 2 update: the Next.js shell is implemented on `portfolio-v2`; see `PROGRESS.md` and `TESTING.md`. Production remains V1 on `main`.  
Working clone: owner's workstation (absolute path omitted)  
Audit branch: `portfolio-v2` (created from clean `main`; not pushed)

## 1. Executive verdict

The current site is a fast, well-intentioned single-page portfolio, but it cannot support the V2 brief without structural change. It has no project routes, no real project media, no GitHub integration, no content model, and several accessibility and truthfulness issues.

A migration to Next.js is justified. The design should also change: the current mint-on-black, glow-and-card aesthetic is coherent but generic, and it presents four non-software activities as "projects". V2 should be an editorial, evidence-led portfolio with fewer, stronger claims.

Measured baseline (Lighthouse 13.7.0, 2026-12-09):

| Category | Mobile | Desktop |
|---|---:|---:|
| Performance | 99 | 99 |
| Accessibility | 90 | 90 |
| Best practices | 96 | 96 |
| SEO | 100 | 100 |

Mobile: FCP 1.8 s, LCP 1.8 s, TBT 0 ms, CLS 0, total transfer 473 KiB.  
Desktop: FCP 0.6 s, LCP 0.9 s, TBT 0 ms, CLS 0.

## 2. Current implementation

| Area | Finding |
|---|---|
| Repository | Public `zkafizh/portfolio`; one `index.html`, one portrait `IMG_7475.JPG`, `README.md` |
| Stack | Hand-written HTML5, inline CSS, vanilla JS, Google Fonts, Formspree AJAX |
| Build | None. No `package.json`, bundler, tests, linting, or CI |
| Size | `index.html` 81,078 bytes / 1,861 lines; portrait 406,315 bytes (1440×2160) |
| Deployment | Vercel production at `https://zkafizh-portfolio.vercel.app`; GitHub Pages also live from `main` |
| Git history | 3 commits; working tree was clean before the audit branch |
| License | README says MIT; no `LICENSE` file in the repository |
| Analytics | None found |

The site's sections are Hero, About, Education, Experience, Projects, Skills & Certificates, Languages, Contact, and Footer. The visual system uses Space Grotesk + JetBrains Mono, a mint accent (`#00d4aa`), dark-first colors, reveal animations, and a responsive single-column-to-three-column project grid.

## 3. What works and should be preserved

- Fast static delivery: 473 KiB total, 0 ms TBT, 0 CLS.
- Clear dark-first palette and readable body text.
- Semantic section headings and a generally sensible document order.
- Real portrait, real education/work dates, and a working Formspree endpoint pattern.
- Honest project descriptions on the surface; no fake testimonials or invented client logos.
- Responsive layout has no horizontal overflow at 1440 px or 390 px.
- Reduced-motion CSS exists and removes reveal/transition effects.
- Existing production URL and Git history are intact.

## 4. Blocking findings

### 4.1 Content and truthfulness

| Severity | Finding | Evidence |
|---|---|---|
| High | 4 of 7 "Featured Work" items are event/leadership roles, not software projects (Khutbatul Arsy Camp, Art Arena, Zahirul Ma'ala, Sports/Arts/Scouts Week). | Project cards in `index.html`; no repository, demo, or technical artifact |
| High | "2+ Years Experience" is not supported by the listed work history (Jul 2024–May 2025, ~10 months). | About metric vs Experience timeline |
| High | "Gas Leak Alert" claims ESP32 + MQ-6 hardware and real-time mobile notifications. Local evidence is an Android app and Node backend that **simulate** sensor readings; no ESP32 firmware or hardware capture was found. | `gas-leak/backend/services/gasMonitor.js`; `gas_guard_flutter/lib/gas_data.dart`; no firmware in project |
| High | "QR Flow" has no repository, source, screenshot, or demo in the accessible projects. Only the portfolio copy and a short limitations note exist. | No matching project files; only `PRESU/index.html` and `weakness of the qr code generator prototype.txt` |
| Medium | English is labelled "Beginner" while the same card shows TOEFL 583 and "Excellent". | Languages section |
| Medium | "7 Projects Completed" counts four non-software activities. | About metric vs Projects section |
| Medium | Team roles are ambiguous for Canteen App (3 people) and PPM Printing Service (2 people). Individual contribution splits are not documented. | Project READMEs; Git authors do not establish role split |
| Medium | The site claims "MIT" in the README but has no license file. | Repository tree |
| Medium | No CV/resume file exists. The available `linkedin pdf.pdf` is a one-page contact card, not a CV. | Local documents |

Do not carry any of these claims into V2 without a verified artifact.

### 4.2 Accessibility

Measured with axe-core 4.10.2 after animations completed, plus manual keyboard checks.

| Severity | Finding | Evidence |
|---|---|---|
| Critical | `.hero-social` and `.footer-social` use `role="list"` but their children are bare `<a>` elements, not list items. | axe `aria-required-children` |
| Serious | Small metadata text uses `--color-text-subtle` `#5a5a6a` at 2.55:1 on `#1a1a24` and 2.92:1 on `#0a0a0f`. This affects timeline locations, achievement headings, project periods/tags, language notes, and footer copy. | axe `color-contrast` |
| Moderate | No `<main>` landmark. | axe `landmark-one-main` |
| Minor | `role="listitem"` is applied to `<article>` elements, which is not an allowed role for that element. | axe `aria-allowed-role` |
| High | Closed mobile menu links remain keyboard-focusable off-screen. The panel is only translated with `transform`; 8 links are in tab order while closed. | Manual tab test at 390 px |
| High | The mobile menu has no focus trap and does not move focus into the panel. Background links remain focusable while open. | Manual keyboard test |
| Medium | No skip link. In-page navigation calls `target.focus()` on sections without `tabindex`, so focus does not move. | Source inspection |
| Medium | The mobile menu button is 27×44 px at 390 px (below a 44×44 target), and its label stays "Open menu" when expanded. | Manual measurement |
| Medium | Content is hidden without JavaScript: 3 timeline items and 7 project cards start at `opacity: 0`; only JS adds `.visible`. | CSS + JS; no `<noscript>` fallback |
| Medium | Form has `novalidate` and no `action`/`method`; if the Formspree script fails, submission falls back to a GET to the current URL. | `<form class="contact-form" id="contact-form" novalidate>` |

### 4.3 Light theme

The automatic light theme is broken:

- `--color-cool` is set to invalid `#3a7fdore`; `.logo-mark` gets `background-image: none`.
- The logo text computes to `rgb(250, 250, 250)` on `#fafafa`, effectively invisible.
- Any token derived from `--color-cool` (logo mark, blue highlight, gradient bars) loses its color.

Dark-first is the intended direction. Do not ship an automatic light theme until every token and state is verified.

### 4.4 SEO, metadata, and assets

| Finding | Evidence |
|---|---|
| Only 3 `<meta>` tags: charset, viewport, description | No Open Graph, Twitter Card, canonical, theme-color, or JSON-LD |
| No favicon | `/favicon.ico` returns 404; this is the only Lighthouse console error |
| No `robots.txt` or `sitemap.xml` | Both return 404 |
| No social preview image | Portrait is not an OG image |
| No per-project metadata or routes | One page, no project detail URLs |
| Project cards have no links | 0 `<a>` elements inside the project grid |
| Title/description are generic but valid | SEO 100 despite missing social metadata |

### 4.5 Security, privacy, and third parties

- No API keys, tokens, or credentials were found in the repository.
- The Formspree form ID is public by design; no secret is exposed.
- A personal phone number is published in the Contact section. Remove it unless the owner explicitly wants it public; email and LinkedIn are sufficient.
- Formspree's AJAX script loads from `unpkg.com` without SRI. Google Fonts loads from `fonts.googleapis.com`. Both add third-party runtime dependencies and privacy surface.
- The site has HSTS from Vercel, but no CSP, `Referrer-Policy`, or `X-Content-Type-Options` configuration.
- The public GitHub Pages deployment and Vercel deployment both serve the same commit. This is a duplicate production surface; decide which one is canonical before V2 launch.

## 5. Deployment audit

| Surface | Status |
|---|---|
| Vercel | 200; `Server: Vercel`; HSTS; production URL in repo metadata |
| GitHub Pages | 200; legacy build from `main`; same commit `f7ec795` |
| Custom domain | None |
| Vercel config | No `vercel.json`; static root deployment |
| CI/CD | None in repository |
| Preview safety | V2 work is local on `portfolio-v2`; no deployment has been triggered by this audit |

The existing production deployment remains untouched. Do not merge `portfolio-v2` to `main` or deploy without explicit approval.

## 6. Architecture decision

### Recommendation: migrate to Next.js (App Router) + TypeScript + Tailwind CSS + Motion + Lucide, deployed on Vercel

**Why migration is justified**

- The current single file cannot support per-project routes, per-project metadata, case studies, filtering, or a GitHub dashboard without duplicating an 81 KB document.
- The brief requires content separated from presentation. A typed content layer is the cheapest way to add projects safely.
- GitHub integration needs a server-side token/caching path. A pure static page would either expose a token or hit the unauthenticated 60 requests/hour limit from each visitor's IP.
- Vercel is already the production host, so there is no new infrastructure.
- Next.js can keep the performance profile: static-render the homepage and project pages, ship client JS only for navigation, filters, and the GitHub dashboard.

**Why not keep the single HTML file**

- Every new project, case study, and metadata block would be hand-edited in one large file.
- No reusable media, status, or technology components.
- No safe path for GitHub API caching or rate-limit handling.

**Why not Astro**

Astro is a credible alternative for a mostly static portfolio and would produce less JS. It was not chosen because the GitHub dashboard still needs a server/runtime endpoint, and Next.js on Vercel gives the team a single deployment model, server route, image pipeline, and metadata API. If the GitHub dashboard is later removed, Astro becomes worth re-evaluating.

**Why not static export**

A static export would force GitHub requests into the browser, where a token cannot be safely stored. It also removes the server-side cache that protects the rate limit. Keep the GitHub route on the server.

### Proposed structure

```text
app/
  layout.tsx
  page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  about/page.tsx
  api/github/route.ts
  opengraph-image.tsx
  sitemap.ts
  robots.ts
components/
  site-header.tsx
  site-footer.tsx
  project-index.tsx
  project-row.tsx
  project-hero.tsx
  case-study.tsx
  media-frame.tsx
  status-badge.tsx
  tech-list.tsx
  github-dashboard.tsx
  timeline.tsx
content/
  profile.ts
  projects.ts
  github-fallback.json
lib/
  github.ts
  projects.ts
  seo.ts
public/
  images/
  video/
```

Use a typed `Project` model:

```ts
type Project = {
  slug: string
  title: string
  summary: string
  year: string
  status: "live" | "in-progress" | "academic" | "prototype" | "archived"
  categories: Array<"web" | "mobile" | "ai" | "game" | "creative" | "iot" | "academic">
  role: string
  team?: string
  stack: string[]
  links?: { repo?: string; demo?: string; video?: string }
  preview: { src: string; alt: string; poster?: string }
  featured: boolean
  order: number
  caseStudy: CaseStudySection[]
}
```

Do not put private repository URLs or unverified claims in `content/projects.ts`.

### GitHub integration strategy

- Server route only: `GITHUB_TOKEN` in Vercel environment, never in client code.
- Cache with `fetch(..., { next: { revalidate: 3600 } })` and ETag/conditional requests.
- Fetch owned, non-fork repositories with `per_page=100`; normalize name, description, language, stars, forks, updated date, topics, URL, visibility, fork status.
- Include a checked-in `github-fallback.json` for API failure or rate-limit exhaustion.
- Client-side search/sort/pagination over the normalized list (small dataset).
- Loading, empty, error, and stale states are explicit.
- Do not show a contribution graph unless a reliable authenticated source is available; GitHub REST does not provide the contribution calendar. Do not fabricate one.

### Performance and quality budgets

- Lighthouse mobile: Performance ≥ 95, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- LCP ≤ 2.0 s on mobile; CLS < 0.05; TBT < 200 ms.
- No layout shift from media; all images have dimensions or aspect ratios.
- JS shipped to the homepage: only navigation/filtering/GitHub widgets; static sections stay server-rendered.
- No runtime Google Fonts request; use `next/font`.
- All project media optimized to AVIF/WebP; videos use posters and `preload="metadata"`.

## 7. Risks and limitations

| Risk | Impact | Mitigation |
|---|---|---|
| Unverified project claims (Gas Leak hardware, QR Flow, stats) | Reputation damage if a recruiter checks | Remove or label as prototype; require artifacts before publication |
| Private repositories cannot be linked | Strong work is invisible | Ask owner to publish selected repos or provide redacted case-study evidence |
| Team projects have no documented contribution split | Cannot attribute role honestly | Ask for a one-line contribution statement per project |
| Missing screenshots/builds for QR, Gas, Coin | Cannot build premium previews | Capture or rebuild; otherwise exclude from featured |
| GitHub API rate limits | Dashboard failure under traffic | Server token + 1-hour cache + fallback JSON + error state |
| Image/video weight | Performance regression | Responsive images, posters, lazy loading, budget checks |
| Migration changes URLs | Broken bookmarks/SEO | Keep `/`; add redirects only for removed anchors if needed; project URLs are new |
| Duplicate Vercel + GitHub Pages production | Confusing canonical URL | Choose Vercel as canonical; retire or redirect Pages before launch |
| Public phone number | Privacy exposure | Remove unless explicitly approved |
| Light theme tokens are broken | Unreadable UI in light mode | Ship dark-first; add light mode only after token/contrast audit |
| Formspree external dependency | Form failure/privacy risk | Keep endpoint but add native fallback or documented error state; consider server-side form handler |
| Copyrighted NOAH assets | Cannot publish the private lyric film | Publish only the sanitized `cinematic-code-lyrics` repo/preview, or obtain rights |
| Deployment without approval | Production regression | Keep `main` untouched; deploy only from `portfolio-v2` preview after approval |

## 8. Phase 1 conclusion

Phase 1 is complete when the six audit documents are committed on `portfolio-v2`. No redesign, migration, or production deployment has been performed. Phase 2 requires explicit approval of:

1. The Next.js migration.
2. The editorial visual direction.
3. The featured-project set and the removal/labeling of unverified claims.
4. Whether private/team repositories may be published or linked.
5. Whether the phone number should be removed.
