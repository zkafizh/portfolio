---
name: Azka Hafizh Portfolio V3
codename: Hybrid Editorial
version: 3.1
status: approved; integrated on portfolio-v3 (pending release)
direction: 55% Editorial Developer / 40% Engineering Showcase / 5% Experimental Minimalism
dial: ENERGY 4 / RHYTHM 4 / MOTION 3
source_of_truth: this file
---

# Portfolio V3 Design System: Hybrid Editorial

## 1. Identity and direction

Portfolio of Muhammad Azka Hafizh, Computing undergraduate at President
University, software builder, and developer working across AI automation, game
systems, and creative technology.

Design Read: a personal developer portfolio for recruiters, collaborators, and
technical peers, written as a working record and fitted with a searchable
evidence workbench. Warm paper, precise rules, real project media, and one
restrained Signal Blue mark.

The approved direction is the Phase F.1.1 Concept D Hybrid, promoted into the
production app tree in Phase F.2 (local branch `portfolio-v3`; not yet
deployed):

| Source | Share | What carries over |
| --- | --- | --- |
| Editorial Developer | 55% | Warm ivory light and warm near-black dark themes, Newsreader display and project typography, Geist UI/body, Geist Mono metadata, asymmetric hero, hairline structure, editorial rhythm, ink Systems band, field-console terminal, colophon footer |
| Engineering Showcase | 40% | Searchable nine-project stage, real media, verified metric and evidence, case-study and repository actions, project explorer, credential records and dialog, GitHub repository explorer, honest empty and missing-media states |
| Experimental Minimalism | 5% | One Signal Blue circle behind the portrait, italic serif accent words, controlled transform-only entrance and plate-swap motion |

Three qualities must stay visible on every route:

1. **Engineered editorial.** Rules, columns, folios, and metadata ledgers carry
   the layout. Components earn their place through content, not decoration.
2. **Evidence-first.** Every project claim comes from the typed content
   modules, and every interface that has no artifact says so plainly.
3. **One person's record.** The site reads as Azka's working notebook, not a
   generic SaaS landing page or a template.

Signal Blue remains the only chromatic accent. The geometric circle behind the
portrait is the only signature shape; it is not repeated as a decorative
pattern across pages.

---

## 2. Color and themes

Themes use the existing pre-paint script and storage key `portfolio-theme`.
Modes are Auto (system), Light, and Dark. `html[data-theme]` drives
`color-scheme`, and tokens resolve through `light-dark()`.

| Token | Light | Dark |
| --- | --- | --- |
| Paper (`--ph-paper`) | `#f7f3ea` | `#11100d` |
| Secondary paper (`--ph-paper-2`) | `#efe9dc` | `#181611` |
| Ink (`--ph-ink`) | `#1c1914` | `#f2ede2` |
| Ink 2 / body (`--ph-ink-2`) | `#453f33` | `#cdc5b6` |
| Ink 3 / metadata (`--ph-ink-3`) | `#635b4c` | `#aaa293` |
| Rule (`--ph-rule`) | `#d8cfbd` | `#2e2a22` |
| Strong rule (`--ph-rule-strong`) | `#aa9f89` | `#595345` |
| Accent text (`--ph-accent`) | `#1d4ed8` | `#93b4ff` |
| Accent fill (`--ph-accent-fill`) | `#2563eb` | `#2563eb` |
| Accent fill hover | `#1d4ed8` | `#1d4ed8` |
| Accent soft | `rgba(37, 99, 235, 0.09)` | `rgba(96, 165, 250, 0.17)` |
| Focus ring (`--ph-focus`) | `#2563eb` | `#93b4ff` |
| Overlay (`--ph-overlay`) | `rgba(28, 25, 20, 0.62)` | `rgba(0, 0, 0, 0.82)` |
| Success | `#12703a` | `#7dd3a0` |
| Warning | `#9a4a08` | `#f3c969` |

Polarity bands keep fixed values in both themes:

- **Ink band / field console:** background `#1a1813` (dark theme `#17150f` /
  `#15140f`), text `#f2ede2`, muted `#c7bfaf` / `#beb7a7`, rules `#3a352b` /
  `#393428`, accent `#98b8ff`.
- **Theme color meta:** `#F7F3EA` light, `#11100D` dark. One runtime
  `theme-color` meta is managed by the pre-paint script.

Text and surfaces must meet WCAG 2.2 AA contrast; accent text tokens are darker
than the fill token in light mode so small blue text stays readable on ivory.
Blue filled buttons use white text. Do not use Signal Blue as a large
decorative background wash; use it for actions, italic emphasis, folios, rules,
and the portrait circle.

---

## 3. Typography

| Role | Family | Usage |
| --- | --- | --- |
| Display and editorial serif | Newsreader (`--font-newsreader`), Georgia fallback | Hero headline, section titles, page titles, project and case-study titles, metrics, timeline titles, email, social list |
| UI and body sans | Geist (`--font-geist-sans`), system fallback | Body copy, buttons, navigation, form inputs, labels, descriptions |
| Metadata mono | Geist Mono (`--font-geist-mono`), monospace fallback | Folios, kickers, badges, captions, stack, tabular numbers, terminal, keycaps |

Newsreader ships variable weight (200–800) in normal and italic styles, Latin
subset only. The optional `opsz` axis is intentionally not requested: the
production font budget favors two smaller variable files while keeping
Newsreader's display character, italics, and `font-optical-sizing: auto`
fallback behavior. Geist and Geist Mono ship Latin subsets. Do not add Anton,
Instrument Serif, or any prototype font.

Type rules:

- Headings use Newsreader weight 500, tight tracking (`-0.02em` to `-0.034em`),
  and line-height near 1.0–1.1. Italic accent phrases use weight 400 in Signal
  Blue.
- Body copy is 14–17px at 1.55–1.7 line-height, maximum 60–72ch.
- Metadata is mono 9.5–11.5px. Do not shrink essential metadata below 9.5px or
  use it for long prose.
- Do not use uppercase display headlines, gradient text, or oversized poster
  type. The hero is two short lines at 1440px, not a full-screen name wall.

---

## 4. Layout and geometry

- Page wrap: `max-width: 1240px`, horizontal padding
  `clamp(20px, 3.2vw, 40px)`.
- Sticky header: 64px minimum height, solid paper, 1px strong rule bottom.
- Desktop editorial grid: 12-column feel via explicit grids; stage is a
  312px index column plus a flexible evidence plate; case studies use a 0.34 /
  0.66 record-and-article split with a sticky record rail on desktop.
- Section rhythm: home sections pads 54–56px desktop / 44px mobile; work
  section starts high (y = 523px at 1440×900; y = 735px at 390×844) so selected
  work sits inside the first viewport.
- Radii: 2px on buttons, inputs, chips, and panels; 999px only for status
  badges and status dots; portrait and media frames are square-cornered.
- Rules: 1px. Use `--ph-rule` for interior dividers, `--ph-rule-strong` for
  section edges, and `--ph-ink` for top-of-record emphasis.
- Shadows: none on editorial surfaces. The dialog sits on an overlay; no glow,
  glass, or floating card shadows.

---

## 5. Shared components

- **Header (`SiteHeader`):** AH blue square mark, Newsreader name + "Software
  builder", six desktop links (Work, Projects, GitHub, Credentials, About,
  Contact), Auto/Light/Dark segmented control, underlined Resume link. Below
  1120px the nav/theme/resume hide behind the Menu button. Active routes use
  `aria-current="page"` with a blue underline.
- **Menu sheet:** full-screen paper dialog containing nine targets, theme
  Control with Auto/Light/Dark, availability, location, and email. Focus moves
  in, Tab cycles, Escape closes, background is inert, scroll locks, focus
  returns to trigger.
- **Buttons and links:** `.ph-btn` family (44px height, 2px radius, primary
  blue fill, secondary ruled paper, small variant 13px). Quiet links use an
  underline; strong links use accent text plus underline. Every control has a
  visible 2px focus outline with 3px offset. 44px minimum target for buttons,
  inputs, tabs, and picker chips.
- **Badges:** `.ph-badge` pill with a 6px tone dot; success, warning, muted,
  accent tones. Used for project status, credential type, repository class,
  and data freshness.
- **Project stage (`ProjectStage`):** homepage evidence workbench. Desktop
  two-column ruled spread (index + plate); tablet three-column tab grid; phones
  two-column tile grid; ≤379px single-column ruled list. Search by title,
  summary, year, status, visibility, discipline, stack; `/` shortcut; Arrow
  keys/Home/End roving tabs; `aria-selected`, `role="tab"`, `role="tabpanel"`;
  live count; empty state with clear focus return; honest no-media state.
  Raster media uses the Next image optimizer with responsive `sizes`; SVG
  diagrams pass through unchanged. No horizontal scrollers inside the stage.
- **Project explorer (`ProjectExplorer`):** `/projects` archive with search,
  sort, eight discipline chips, live count, 9 editorial rows with real media
  or honest placeholder, repository and case-study actions, empty/reset state.
- **Case study (`CaseStudy`):** breadcrumb, folio/meta, serif title and lede,
  link actions, real hero media or placeholder, metrics ledger, sticky project
  record, numbered sections (overview, objectives, implemented, architecture,
  technical decisions, verification, evidence gallery, limitations), related
  projects, previous/next pager.
- **Credentials (`CredentialExplorer`, `CertificatePreview`):** search, four
  category chips with counts, 12 rows with real certificate thumbnails, preview
  buttons only for approved media, verification links only where documented,
  honest pending label. Dialog keeps focus trap, Escape, ArrowLeft/Right
  navigation, focus return, scroll lock, mobile auto-height and footer nav.
- **GitHub (`GitHubExplorer`, `/github`):** live/cache/fallback freshness
  badge, five-cell stats ledger, three featured repositories, search/language/
  sort explorer with kind chips, repository rows, primary-language bars, honest
  empty state. No fabricated stats, proficiency claims, or stale fallback
  hiding.
- **Resume (`/resume`):** editorial web resume with Public CV PDF download
  clearly distinguished from the web page, profile links, education, skills,
  selected projects, experience, and selected credentials.
- **Field console (`IdentityTerminal`):** real interactive `identity.sh`
  command set (whoami, study, focus, status, contact, github, help, clear) in a
  dark console panel. Static rows plus appended output log, focus retained
  after submit, honest unknown-command response, clear action.
- **Footer (`SiteFooter`):** name, one-line note, colophon, and internal
  elsewhere links (Projects, Credentials, GitHub, Resume), location, copyright.
- **404:** same shell, concise not-found copy, home action, four useful links.
- **Open Graph:** 1200×630 PNG on warm near-black `#11100D` with bone text,
  Signal Blue `#93B4FF` accents and a `#2563EB` monogram square. Satori uses
  Arial/Helvetica fallback; no additional runtime font is added.

---

## 6. Motion

Motion is quiet, short, and transform-only. There is no Motion/Framer runtime
import; all motion is CSS.

- Hero headline lines: 520ms rise from 9px, second line delayed 70ms. No
  opacity gate, so LCP text paints immediately.
- Stage plate swap: 180ms rise from 4px, keyed by selected project.
- Menu sheet: 200ms translateY entrance; certificate overlay/panel use short
  fade/rise.
- Hover/focus transitions: 120–180ms color, background, border, underline, and
  1–2px arrow shifts.
- Press states: 1px translate on buttons/chips.
- Reduced motion (`prefers-reduced-motion: reduce`) collapses every animation
  and transition in `.ph-root` to 0.01ms and disables smooth scrolling.
- No scroll-triggered fades, parallax, marquees, carousels, looping
  decoration, or layout-affecting animation.

---

## 7. Accessibility and content honesty

- One `<main>` and one `<h1>` per page; skip link is first in the header.
- Landmarks and headings remain ordered; hidden sheet/dialog sections use real
  dialog semantics with labels and focus management.
- All images have meaningful alt text from content; decorative shapes are
  `aria-hidden`. No chart or language bar relies on color alone; labels and
  accessible names accompany them.
- Pages reflow without horizontal page overflow from 320px through 1920px and
  at 200% zoom equivalents. No horizontal scrollers are used for project
  navigation.
- Automated checks use axe-core and rendered contrast sampling in addition to
  manual review; automated results are not a claim of full WCAG compliance.
- Never invent metrics, clients, testimonials, logos, repository activity, or
  hardware claims. Gas Leak Alert stays explicitly simulated and shows an
  honest no-media state.
- Keep private data out of the public bundle and vault: no phone numbers,
  restricted CV names, credential-store paths, raw session logs, or private
  paths.

---

## 8. Performance rules

- Production routes load only Newsreader (normal + italic variable), Geist,
  and Geist Mono. Prototype fonts (Anton) and prototype CSS are excluded from
  the app tree and public assets.
- CSS lives in `app/globals.css` (tokens + home/design system) and
  `app/pages.css` (shared secondary-page styles). Tailwind is not imported by
  the production stylesheet, and the Tailwind/PostCSS dependencies and config
  have been removed; unused utility generation is gone.
- Client JavaScript is limited to the header/menu + theme control, stage,
  terminal, copy email, project explorer, credential explorer/dialog, and
  GitHub explorer. No runtime dependency was added for F.2.
- Header/footer navigation links disable Next prefetch to keep the homepage
  mobile transfer budget under 400 KiB; client navigation still fetches on
  click.
- Raster media uses Next Image with `sizes` and lazy loading except the
  preloaded hero portrait and case-study hero. SVG architecture diagrams pass
  through as-is. Videos use `preload="none"` with posters until played.
- Budgets: Lighthouse Performance ≥95, Accessibility 100, Best Practices ≥95,
  SEO 100 for indexable routes; mobile LCP ≤2.0s, CLS ≤0.02, median TBT
  ≤200ms; homepage mobile transfer ≤400 KiB. Document any justified exception
  in the phase report.

---

## 9. Anti-slop guardrails

Reject: gradient headlines, mesh backgrounds, neon glow, glassmorphism, rounded
card walls, bento-grid mosaics, three identical feature cards, fake browser
chrome or fake terminals, fabricated statistics, skill percentage bars, purple
or multi-accent palettes, oversized script/poster headlines, marquees, endless
decorative motion, and any project claim not backed by an artifact or existing
case-study record. Reject taking Tailwind utility styling back into the
secondary pages without a system reason; use the shared editorial classes and
tokens.

---

## 10. Implementation map

- `app/layout.tsx` loads Newsreader, Geist, Geist Mono, theme script, JSON-LD,
  scroll-to-top, and global/page CSS; `body.ph-root` owns tokens.
- `app/globals.css` is the canonical design system plus homepage layout.
- `app/pages.css` holds shared explorer primitives and secondary routes.
- `app/page.tsx` is the production Hybrid homepage.
- `app/projects/**`, `app/credentials/page.tsx`, `app/github/page.tsx`,
  `app/resume/page.tsx`, `app/not-found.tsx`, `app/opengraph-image.tsx` are
  migrated routes.
- `components/` holds the production header, footer, stage, terminal, project
  explorer/media, case study, credential explorer/dialog, GitHub explorer,
  theme selector, copy-email control, badges, tech list, and section heading.
- `lib/portfolio-data.ts` maps verified project evidence for the stage;
  `lib/theme.ts` owns theme storage and pre-paint; `lib/use-menu-dialog.ts`
  owns modal sheet behavior.
- `content/` remains the single source of truth for profile, projects, case
  studies, credentials, currently-building entries, resume, and GitHub
  fallback data.
- Prototype routes/assets are not part of the deployable app. Concepts A–D and
  the review board remain recoverable in Git checkpoint
  `checkpoint/phase-f11-hybrid` and the local evidence archive; see
  `docs/PHASE_F2_HYBRID_PRODUCTION.md`.

---

## 11. Change control

Changes to tokens, typography, layout primitives, or shared components should
update this file. Changes to factual content go through `content/`, not JSX
copy. Do not reintroduce prototype routes or unused fonts/assets into `app/`,
`components/`, or `public/`. No new runtime dependency without owner approval.
