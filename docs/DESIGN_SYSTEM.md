# Design System — Portfolio V2

Status: implemented through Phase 4C on `portfolio-v2`. Dark-only; no light theme shipped.

## 1. Design concept

**Field Notes / Signal.** An engineer's working notebook rather than a SaaS landing page.

The site should feel composed, quiet, and specific: oversized editorial type, hairline rules, asymmetric media, real project artifacts, and one warm accent used like a marker. The work is the decoration. No glow, no glass, no floating gradient orbs, no fake dashboard chrome.

Three rules:

1. **Editorial, not templated.** One strong layout idea per section; no repeated three-card grid.
2. **Evidence, not adjectives.** Real screenshots, videos, repositories, dates, and status labels carry the story.
3. **Motion is punctuation.** One entrance, one hover, one transition. Nothing loops for decoration.

## 2. Visual direction

### Palette (dark-first)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0A0B0C` | Page base; near-black, slightly warm |
| `--surface` | `#121316` | Raised sections, project index hover |
| `--surface-2` | `#17181C` | Nested panels, code blocks |
| `--line` | `#2A2C31` | Hairline borders and dividers |
| `--line-strong` | `#3A3D43` | Focused/hover borders |
| `--fg` | `#F2EFE7` | Primary text; warm bone, not pure white |
| `--muted` | `#A7A39A` | Secondary text; target ≥ 4.5:1 on both surfaces |
| `--accent` | `#F26B3A` | Ember accent: links, selected labels, one hero detail |
| `--accent-soft` | `rgba(242, 107, 58, 0.12)` | Selected state wash, never a glow |
| `--success` | `#9ED3A6` | Verified/live status |
| `--warning` | `#F3C969` | In progress / partial |
| `--error` | `#FF8080` | Error state |

No gradient fills. Images may have a CSS scrim for legibility. Do not use purple, neon mint, or blue-to-purple gradients.

**Light mode:** defer. Dark-first is the product. If light mode ships later, define separate tokens and verify every contrast pair. The current automatic light theme is broken and must not be copied.

### Typography

| Role | Family | Notes |
|---|---|---|
| Display | **Instrument Serif** | 400 + italic; large editorial headlines. Tight leading. |
| Body/UI | **Manrope** | 400/500/600; 16–18 px body, 1.55–1.65 leading. |
| Metadata | **JetBrains Mono** | 11 px, uppercase, tracking 0.1–0.16em; dates, indexes, status. |

Use `next/font` with local subsets; no runtime Google Fonts request. Font files must be OFL-compatible and shipped with their licenses.

Suggested scale:

```text
display-xl  clamp(4rem, 9vw, 8rem)   / 0.95
display-l   clamp(2.75rem, 5vw, 4.5rem) / 1.0
h2          clamp(2rem, 3.5vw, 3.25rem) / 1.05
h3          1.25–1.5rem / 1.2
body        17–18px / 1.6
small       14px / 1.5
mono-label  11–12px / 1.2, uppercase
```

Display headlines may use italic for one phrase, not every heading.

### Grid and spacing

- 12-column grid, max width 1280–1360 px.
- Desktop gutter 24 px; mobile gutter 20 px; section padding 96–160 px desktop, 64–88 px mobile.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Hairline rules between major sections; no card borders everywhere.
- Asymmetry: hero 7/5 or 8/4; project index rows with 1/3 metadata and 2/3 media; bento spans 7/5, 5/7, 12.
- Corners: 2–10 px, not 20 px pills everywhere. One pill shape reserved for status labels.

## 3. Page composition

### Header

- Left: name/wordmark, small role label.
- Center/right: `Work`, `Projects`, `GitHub`, `Credentials`, `About`, `Currently`, `Systems`, `Contact`. No separate external GitHub button (the nav item links to `/github`).
- Right: resume link (only when a real CV exists).
- Sticky but not floating glass; a hairline bottom border appears after scroll.
- Active section uses `aria-current="page"` and a short underline, not a colored pill.
- Mobile: full-screen sheet with focus trap, `inert` on the background, Escape to close, focus returned to the trigger.

### Hero

- Editorial statement: **"Building software. Exploring intelligence."**
- One paragraph of plain language: computing student, software/AI/game/creative technology.
- Two actions: `View selected work` and `Read about me`.
- A small "currently" ledger: location, study, current build, availability.
- Portrait or a project still, not both. Use a real image with a caption.
- No typing effect, no particle field, no floating tech logos.

### Selected work

- A numbered editorial index, not a wall of equal cards.
- Row anatomy: index, title, one-line summary, year, discipline, status, media preview.
- Desktop: hover/focus reveals a large still or muted clip in a fixed media pane; keyboard focus does the same.
- Mobile: each row becomes a stacked media card; no hover-only content.
- Five projects maximum on the homepage. Everything else lives in All Projects.

### About

- Short first-person statement, 2–3 paragraphs.
- Education and experience as a single timeline with real dates.
- Skills grouped by evidence, not percentage bars:
  - Languages: TypeScript/JavaScript, Java, Kotlin, PHP, Luau, Python, SQL.
  - Web: React/Next.js, HTML/CSS, Tailwind, REST.
  - Mobile: Android/Java, Kotlin/Compose, SQLite.
  - Systems: Git, Linux/Windows, Vercel, XAMPP/MySQL, Roblox/Rojo.
  - Creative: Remotion, FFmpeg, Blender/UPBGE, Shiki.
- Only list a skill that appears in a project or coursework artifact.

### Currently building

- A compact ledger, not a second portfolio grid.
- Each item: project, one sentence, status, "last touched" date, next milestone.
- Status vocabulary: `Live`, `In progress`, `Prototype`, `Paused`, `Archived`.
- Never imply completion. Survive is Phase 4 internal, Coin Collector is unfinished, GasGuard is a prototype.

### Project detail

A case study, not a longer card:

1. Title, summary, year, role, team, status.
2. Full-bleed hero media with a real caption.
3. `Context` — the problem and constraints.
4. `System` — architecture, data flow, or gameplay loop; one diagram or code excerpt.
5. `Build` — what was implemented, with evidence.
6. `What broke` — one real challenge and the fix.
7. `Evidence` — tests, screenshots, links, measured outcomes.
8. `Next` — honest open gates.
9. Footer navigation to the next/previous project.

Sticky metadata rail on desktop; inline definition list on mobile.

### GitHub dashboard

- A real data surface, visually quieter than the projects.
- Header: public repo count, originals vs forks, total stars, last sync.
- Controls: search, language filter, sort (updated/stars/name), original/forks toggle.
- Rows: name, description, language dot, stars, forks, updated date, link.
- States: loading skeleton, empty, error with retry, stale/cached notice.
- No fake contribution calendar. If contribution data is unavailable, say so and omit it.

### Footer

- Name, one-line role, email, GitHub, LinkedIn, Instagram.
- Small `Built with Next.js` note only if true.
- No giant "Let's work together" section duplicating Contact.

## 4. Components

| Component | Behavior |
|---|---|
| `SiteHeader` | Sticky, responsive, focus-managed mobile sheet |
| `SectionIntro` | Mono index + display title + optional lede |
| `ProjectIndex` | Filterable list; rows are links; media preview follows focus/hover |
| `ProjectRow` | Title, summary, year, discipline, status; no nested link traps |
| `MediaFrame` | Aspect-ratio box, caption, optional video with poster, no CLS |
| `StatusBadge` | One pill, semantic color + text, never color-only |
| `TechList` | Text list with separators; no logo soup |
| `Timeline` | Semantic ordered list; dates in `<time>` |
| `GitHubDashboard` | Client component; server-fed initial data; cache/error states |
| `CaseStudy` | Structured sections with anchor links |
| `ContactForm` | Native labels, autocomplete, visible errors, real action fallback |
| `SkipLink` | First focusable element; jumps to `<main id="main">` |

## 5. Motion

- Duration: 180–280 ms for UI; 500–700 ms for one-time media reveal.
- Easing: `cubic-bezier(0.2, 0.7, 0.2, 1)`.
- Entrance: opacity + 12–20 px translate, once per section. Never re-trigger on scroll.
- Hover: border color, image scale ≤ 1.02, title underline. No lift + glow + shadow stack.
- Page transitions: none or a simple fade; do not animate route content out.
- `prefers-reduced-motion: reduce`: remove transforms and smooth scrolling; content visible immediately.
- No autoplay audio. Video previews are muted, loop only when the user opts in, and always have a poster.

## 6. Accessibility contract

- WCAG 2.2 AA: body text ≥ 4.5:1, large text ≥ 3:1, non-text UI ≥ 3:1.
- One `<main>`; skip link; logical heading order; landmarks.
- Visible `:focus-visible` ring with 3 px offset on every interactive element.
- All interactive targets ≥ 44×44 px.
- No hover-only information.
- Mobile menu: focus trap, `inert` background, Escape closes, focus returns to trigger, `aria-expanded` and label update.
- Project index: rows are real links; filter state is announced; empty state is text, not a blank grid.
- Forms: labels, `autocomplete`, native validation plus server errors, `aria-describedby`, status live region.
- Images: meaningful alt; decorative images empty alt; captions for evidence.
- Reduced motion and forced-colors checks.
- No content hidden behind JS-only reveal classes.

## 7. Anti-slop checklist

Before shipping a page, reject it if it has:

- A gradient headline, glow, or glass card with no functional reason.
- Three identical feature cards in a row.
- "Passionate developer" copy with no specific project, date, or artifact.
- Fake metrics, fake testimonials, fake contribution graphs, or placeholder screenshots presented as real work.
- A skill percentage bar.
- A hero with a typing animation and floating technology icons.
- More than one accent color per view.
- A project card with no link, no media, and no status.
- Body text below 16 px or metadata below 11 px at 1.4 leading.
- A light theme that has not been contrast-tested.

## 8. Phase 2 implementation record

Implemented:

- Tokens in `app/globals.css` via Tailwind `@theme`; no light theme.
- Instrument Serif, Manrope, and JetBrains Mono via `next/font`; no runtime font request.
- Header, skip link, footer, mobile menu, section heading, status badge, project media, technology list, copy-email button, and section components.
- Editorial hero with an 8/4 desktop split, five alternating project rows, grayscale portrait, numbered sections, and hairline rules.
- Motion limited to the mobile menu; all other transitions are CSS.
- Focus-visible ring, 44 px targets, mobile focus trap, inert background, reduced-motion path.
- Evidence at 1440×900, 1366×768, 768×1024, and 390×844.
- axe: 0 violations at 1440, 768, and 390.

Deliberate omissions in Phase 2:

- No light mode.
- No custom cursor, glow, glass, gradient headline, or scroll-jacking.
- No project detail pages or filter UI yet; those are Phase 3.
- No autoplaying video; media is still imagery until a poster/video treatment is implemented.

## 9. Phase 2.1 refinement

- Hero now leads with Azka Hafizh, President University, and computing-student context; the headline remains unchanged.
- The code image is replaced by a server-rendered technical terminal with a limited local command set. It uses native form semantics, a labelled input, a 44px input/button target, and a polite live log.
- A 7/5 desktop and 6/6 tablet hero split replaces the previous 8/4 image split.
- A compact technical identity strip adds verified counts and a GitHub profile link without a live API.
- Selected-work uses `Selected work.` with the approved "Real-world ideas, built into software." lede; project dates are verified 2026 ranges.
- Evidence and publication restrictions moved into native `<details>` case-study disclosures; full routes remain Phase 3.
- Media uses a hairline border, top alignment, 44px summary/link targets, and reduced-scale hover/focus treatment.
- Hero reveal is transform-only; all content is visible at first paint. Terminal interaction is the only new hydration surface.
- Desktop page height dropped from 10,560 px to 10,135 px while adding content.
- Phase 2.1 Lighthouse: 100 mobile / 100 desktop; mobile LCP improved from 2.3 s to 0.9 s; transfer 321 KiB mobile. Mobile TBT varied 50–180 ms across runs.

## 10. Phase 3 additions

- Project explorer reuses the editorial index language: hairline rows, mono metadata, accent pressed states, and a polite live count.
- Case-study pages keep the metadata rail (sticky on desktop, first on mobile) and hairline-section rhythm; architecture flows are text chips, not diagram images.
- Credentials page reuses the same tokens; certificate cards use real WebP media with reserved aspect boxes. The preview dialog is a full-screen sheet with the mobile-menu focus pattern (trap, Escape, scroll lock, restore).
- Homepage credentials section is a compact numbered list, keeping the Field Notes hierarchy without a card wall.

## 11. Phase 4B GitHub dashboard

- Dedicated `/github` page: “Building in public.” headline, profile stats distinguishing profile-wide vs displayed counts, featured repositories, explorer rows, and a compact language distribution.
- Rows are quiet editorial entries (no admin cards/charts): name, description, language, stars/forks, pushed date, license, classification, GitHub/demo/case-study links.
- Freshness is explicit (live/cached/snapshot) with timestamps; partial data never masquerades as complete totals.
- No navigation item and no homepage section yet (Phase 4C); no contribution calendar.

## 12. Phase 4C homepage GitHub

- Open Source is section 06 between Credentials (05) and Contact (07): compact stats, two featured repositories, freshness text, and an “Explore all repositories” CTA. It does not reproduce the dashboard.
- The identity strip reads the same server dataset as `/github`, so counts cannot drift between surfaces.
- No homepage activity timeline: recent-activity detail stays on `/github` to avoid duplicating pushed-date metadata.
