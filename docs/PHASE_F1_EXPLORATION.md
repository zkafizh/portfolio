# Phase F.1: Homepage Creative Redesign Exploration

- Author: OpenCode (DeepSeek V4.1 Flash)
- Date: 2026-12-23
- Status: Three prototypes ready, approval gate closed. No concept selected.
- Repository: `home:/portfolio-vercel`
- Branch: `portfolio-v3`
- Baseline: `31dfccd81335b6a511805806ff22dcb707736527`
- Checkpoint for Phase F: `checkpoint/phase-f-polish`
- Local preview: `http://localhost:3100/prototypes` (with `npm run dev -- -p 3100`)

The owner reviewed the Phase F website and rejected it as a refined V2 rather
than a genuinely redesigned V3. Phases G and H are paused. This pass produces
three substantially different homepage directions, each fully rendered,
responsive, theme-aware, and built from real portfolio content and assets.

No concept has been chosen. The Phase F implementation is unchanged and still
serves `/`.

---

## 1. Guardrails held

| Boundary | How it was held |
| --- | --- |
| Phase F implementation | No edits to `app/page.tsx`, `app/layout.tsx`, `app/globals.css`, existing components, existing routes, content, lib, metadata, sitemap, robots, or Next config. `git diff` shows only the pre-existing `next dev` addition to `AGENTS.md`. |
| Isolation | All prototype code lives under `app/prototypes/**`, `components/prototypes/**`, `scripts/prototype-*`, `docs/evidence/phase-f1/`, and this document. |
| Existing facts | Profile, focus areas, education, experience, six featured projects, nine case studies, twelve credential records, currently-building entries, resume facts, and systems metrics all come from the existing typed content modules. |
| Evidence | Evidence metrics in Concept B and C are direct quotes or direct aggregates of existing case-study records (test counts, soak rounds, loudness figures, route checks, emulator tests). No new numbers or claims were invented. |
| GitHub integration | Reuses `getGitHubDataset()` from `lib/github/server.ts` and `freshnessLabel()` from `lib/github/display.ts`. Live, cached, and fallback states keep their visible labels. |
| Credentials | Twelve records; six featured on each homepage; verification links shown where the source record provides them; "Issuer record" shown otherwise. |
| Public CV | Resume link plus direct download of `/cv/Muhammad-Azka-Hafizh-CV-Public.pdf` on every concept. |
| Privacy | No phone number, no restricted repository names, no private paths, credentials, or transcripts. Verified by an automated rendered-DOM check. |
| Terminal | The real `identity.sh` command set is preserved: `whoami`, `study`, `focus`, `status`, `contact`, `github`, `help`, `clear`, plus the same honest unknown-command response. Only presentation and placement changed. |
| SEO | Prototype routes export `robots: { index: false, follow: false }`, are absent from `app/sitemap.ts`, and are not linked from any production route. |
| Dependencies | None added. `package.json` and lockfile are untouched. Newsreader and Anton are loaded through the existing `next/font/google` pipeline, scoped to `/prototypes/**`. |
| Signal Blue | `#2563eb` fill / blue text tokens remain the single personal accent in light and dark modes on all three concepts. |
| Dial | ENERGY 4 / RHYTHM 4 / MOTION 3 for all three, expressed differently per concept. |

---

## 2. Concepts at a glance

| | A. Editorial Developer | B. Engineering Showcase | C. Experimental Minimalism |
| --- | --- | --- | --- |
| Route | `/prototypes/editorial` | `/prototypes/showcase` | `/prototypes/minimal` |
| Design Read | Personal portfolio as a print monograph, ENERGY 4 / RHYTHM 4 / MOTION 3 | Developer portfolio as a product surface with evidence as the hero, ENERGY 4 / RHYTHM 4 / MOTION 3 | Portfolio as a Swiss poster carried by one Signal Blue gesture, ENERGY 4 / RHYTHM 4 / MOTION 3 |
| Focal point | Masthead headline in Newsreader with blue italic and a portrait plate with blue offset | Filterable Project Stage with a real screenshot and real evidence metric | Giant Anton name split by a flat blue disc, plus a pointer-following circular lens |
| Type voice | Newsreader (serif, optical sizing, italics) + Geist + Geist Mono | Geist 600 tight negative tracking + Geist Mono | Anton poster caps + Instrument Serif italic accent + Geist + Geist Mono |
| Surface | Warm paper stock and ink, with one dark ink band | Cool layered blue-black / cool white surfaces with hairline chrome | Gallery paper / near-black with flat Signal Blue blocks |
| Terminal | "Field console" beside Currently, dark ink panel with blue top rule | "Command deck" as a command palette with quick rows and keycaps | Inline `identity.sh` inside the blue contact band |
| Project showcase | Six alternating magazine spreads with visible evidence and notes, plus archive index and featured build | Live 9-tab stage with filter, "/" shortcut, tab keyboard navigation, evidence metric and case-study action | Nine-row index with circular image lens on hover/focus, evidence ticker, featured build panel |
| Motion | Transform-only line entrance, underline sweeps, arrow shifts | Entrance rise, panel swap, 2px repo-card lift, focus rings | Title rise, disc pointer parallax, lens tracking, ticker marquee with pause/play |
| Best for | Personal identity and editorial sophistication | Recruiters who want to inspect engineering evidence quickly | Strong memorability and a distinctive brand moment |

---

## 3. Concept A: Editorial Developer

**Design Read:** personal developer portfolio for recruiters, collaborators, and peers, in a print-monograph editorial style, dial ENERGY 4 / RHYTHM 4 / MOTION 3.

### Direction

The homepage behaves like an issue of a working record rather than a product
landing page. Warm paper, sharp typographic hierarchy, column rules, folio
numbers, figure captions, and margin notes carry the page. Signal Blue behaves
like a printer's accent: the italic word in the headline, the marker behind the
portrait, links, rules, and the Systems band numerals.

### Composition

- **Cover:** full-width two-line Newsreader headline ("Building software.
  Exploring intelligence."), asymmetric intro and contents index on the left, a
  grayscale portrait plate with a hard Signal Blue offset block and a facts
  ledger on the right. Fits 1440×900 with the ledger visible.
- **Selected work:** six spreads with three distinct placement patterns
  (wide media left, copy left with offset media right, portrait plate left or
  right). Each spread shows the deck, three evidence bullets, publication note,
  year, visibility, role, stack, and case-study/repository links without needing
  to open a disclosure.
- **Archive:** the three non-featured builds as a ruled index with summaries and
  statuses, plus a link to all nine projects.
- **Profile:** serif lead paragraph, body copy, skills ledger, and a short
  editorial pull line built from existing bio phrases ("Readable systems. Real
  evidence. The unglamorous parts."). Education and experience sit in a ruled
  rail.
- **Currently + Field console:** active builds as dated editorial entries beside
  the real `identity.sh` terminal restyled as an ink field console.
- **Systems:** polarity-flipped dark ink band with chapters, architecture
  diagram, metric ledger, snapshot note, and case-study link.
- **Credentials:** six featured records as ruled rows with verification links,
  plus a twelve-record summary, category counts, and three real certificate
  thumbnails.
- **Open source:** repository stats, featured repositories, freshness state, and
  link to `/github`.
- **Contact + colophon:** large serif email link, copy-email, resume, public CV
  PDF, social list, and a colophon footer.

### Why the decisions fit

- Newsreader gives the portfolio a personal, authored voice that Geist-only
  layouts cannot.
- Warm paper and ink prevent the site from reading like another dark SaaS clone.
- Visible evidence and publication notes make honesty part of the visual
  hierarchy instead of hidden UI.

### Trade-offs

- The longest mobile page of the three (seven 3,200 px capture slices at 390 px).
- The serif-forward voice reads more "editorial studio" than "engineering
  console", which may feel less product-like to some reviewers.
- Most visual weight lives in typography and plates; there is no signature
  interactive showcase beyond the terminal.

---

## 4. Concept B: Engineering Showcase

**Design Read:** developer portfolio for technical recruiters and peers, in a
Linear + Raycast product-interface language where project evidence is the
primary visual experience, dial ENERGY 4 / RHYTHM 4 / MOTION 3.

### Direction

The hero is not a text block with a screenshot beside it. It is a working
Project Stage: a browser-style chrome bar, a search field with a real `/`
shortcut, nine selectable builds with status dots, and a panel that pairs each
build with its real media, summary, one verified metric, evidence bullets,
stack chips, and case-study/repository actions.

### Composition

- **Hero:** compact availability line, two-line "Software, built to be
  inspected." with Signal Blue emphasis, lede and actions. A single controlled
  radial blue glow focuses the top of the page.
- **Project Stage:** desktop 272 px list + main panel; tablet and mobile become
  a horizontal tab strip above the panel. Keyboard support uses the tablist
  pattern with roving tabindex, Arrow keys, Home, and End. Filtering supports
  multiple tokens, reports "N of 9 builds" live, and has an empty state with a
  reset action. Portrait posters switch to a tall frame instead of being
  cropped into a landscape box. Gas Leak Alert has no screenshot and says so
  honestly instead of showing a placeholder.
- **Proof strip:** featured count, case-study count, credential count, GitHub
  repos/stars/languages with freshness badge.
- **Now:** release-log style rows for the three active builds with status,
  detail, next milestone, date, and case-study links.
- **Systems panel:** single elevated panel with four chapters, architecture
  diagram, 49 / 4 / 3-35 metric tiles, snapshot note, link.
- **About:** sticky portrait/facts card (study, period, GPA, scholarship,
  English) beside a large bio, grouped toolbox chips, and two-column education
  and experience lists.
- **Credentials:** ruled list of six featured records plus a summary panel with
  category counts and certificate thumbnails.
- **Open source:** four stat tiles and three repository cards with monogram
  tiles, language/stars/license metadata, and links.
- **Identity console:** `identity.sh` rebuilt as a command deck. The input runs
  typed commands on Enter; quick command rows run the same lookup; output shows
  the static rows plus a live log. `clear` resets appended output while static
  rows stay, matching the production convention.
- **Contact:** centered CTA panel with email, copy-email, resume, social links,
  and location.

### Why the decisions fit

- Project evidence becomes the first screen, not a section buried after an
  intro.
- The tabbed stage lets a recruiter compare builds without leaving the page.
- Layered surfaces, hairlines, keycaps, and tight tracking read as engineering
  craft while real screenshots and real metrics keep it personal.

### Trade-offs

- The visual grammar is intentionally close to Linear and Raycast; the
  portfolio content must carry the distinctiveness. This is the direction the
  brief named, but it is also the most familiar of the three to design-literate
  reviewers.
- It adds one interactive client surface (stage) plus the command deck. No new
  runtime dependencies, and tabs, filter, and terminal were verified.
- Only the active project's case-study anchor is in the static DOM; the other
  eight are one tab activation away. All nine tab-to-link mappings were tested,
  and `/projects` lists all nine.

---

## 5. Concept C: Experimental Minimalism ("Signal")

**Design Read:** personal portfolio for reviewers who value a point of view, in
a Swiss poster minimalism style carried by one Signal Blue gesture, dial
ENERGY 4 / RHYTHM 4 / MOTION 3.

### Direction

One flat Signal Blue disc does three jobs across the page: it breaks the giant
poster name in the hero, it becomes the circular image lens over the work index,
and it becomes the full-bleed contact band at the end. Everything else is paper,
ink, Anton display type, and small mono captions.

### Composition

- **Poster hero:** huge Anton "AZKA / HAFIZH" with the second line indented. A
  duplicate of the headline is clipped to the disc's exact circle, so letters
  flip from ink to paper where they cross the blue. The disc responds to pointer
  position with subtle transform-only parallax on fine pointers. Header carries
  a live Bekasi clock (UTC+7) and a three-state theme control.
- **Work index:** nine oversized list rows. On desktop, hovering moves a 280 px
  circular lens that previews the matching project image; the lens follows the
  pointer, clamps horizontally, hides when leaving, and pins to a fixed preview
  position on keyboard focus. Gas Leak Alert has no image and shows a blue
  numbered lens. On touch and narrow layouts the lens is replaced by 44 px
  circular thumbnails inside each row with category, year, and status.
- **Evidence ticker:** full-bleed Signal Blue marquee with nine real evidence
  figures. Includes a real Pause/Play control and collapses to a static wrapped
  list under reduced motion.
- **Featured build:** Obsidian Agent Bridge with its 101-test metric, three
  evidence bullets, links, and the architecture diagram in an offset-blue frame.
- **Profile:** circular grayscale portrait with blue dot, facts ledger, bio,
  toolkit rows, education and experience timeline.
- **Systems:** Anton poster metrics, four chapters, diagram, snapshot note.
- **Now + GitHub:** currently-building list beside repository count, stats, three
  repository links, freshness state, and link to all repositories.
- **Record:** six featured credentials plus twelve-record summary and category
  counts.
- **Contact band:** Signal Blue full-bleed band with Anton headline "Start with
  a real problem.", white email link, copy-email, resume, CV PDF, socials, and
  the real terminal rendered inline in pure white.
- **Menu:** "Index" opens a full-screen index with Anton links (nine entries),
  theme selector, status, and contact links.

### Why the decisions fit

- The disc gives the portfolio a reusable visual motif that is not a color
  swap or a card style.
- The poster hero is unmistakably not V2 or a Vercel/Linear composition.
- The lens makes browsing nine projects a memorable interaction while keeping
  the page almost empty of boxes.

### Trade-offs

- The boldest, most polarizing aesthetic. It is the furthest from a conventional
  developer resume page.
- On desktop, most project imagery is revealed through the lens rather than
  visible in the static flow (one featured diagram plus mobile thumbnails add
  static imagery).
- The largest implementation surface to productionize (clipped headline
  geometry, pointer tracking, ticker, inline blue terminal).

---

## 6. Comparison by decision criteria

| Criterion | A. Editorial Developer | B. Engineering Showcase | C. Experimental Minimalism |
| --- | --- | --- | --- |
| First screen memory | High: masthead-serif identity with portrait | High: working product stage with real evidence | Very high: poster name + blue disc |
| Personal warmth | Strongest, through portrait plate, serif, first-person scale | Medium: human details arrive in About; hero is product-led | Medium-high: serif phrase, bio, circular portrait |
| Evidence-first clarity | High: evidence bullets visible on every spread | Highest: metric + evidence + stack always on stage | Medium: ticker + featured build + index titles; details live in case studies |
| Recruiter scan speed | Good, but six long spreads require scrolling | Fastest for evaluating multiple builds in one screen | Fast for names, slower for detail without interaction |
| Project imagery | Plates in every spread | Large live stage, swaps per project | Lens on hover/focus, thumbnails on touch, one featured diagram |
| Terminal expression | Field notes / console beside Currently | Command palette deck with quick rows | Inline on blue contact band |
| Navigation | Masthead + full-screen Index sheet | App bar + app-style sheet with resume/email actions | Minimal quick links + full-screen Index |
| Light mode | Warm paper, print-like | Cool lab white with soft shadow | Gallery paper with hard contrast |
| Dark mode | Warm ink, candle-lit | Deep blue-black, most "native" dark mode | Near-black with paper ink and blue blocks |
| Signature interaction | None beyond editorial rhythm and terminal | Filterable 9-project stage with `/` shortcut | Pointer lens + clipped headline + ticker |
| Mobile translation | Strong, longest scroll | Strong, horizontal project chips | Strong, thumbnails replace lens |
| Productionization risk | Low to medium (mostly layout/CSS) | Medium (one substantial client stage + command deck) | Medium to high (clip geometry, pointer lens, ticker, more bespoke states) |
| Best fit | Owner wants an authored, human, non-SaaS identity | Owner wants recruiters to hit evidence immediately and likes Linear/Raycast craft | Owner wants a bold, ownable visual idea and accepts a more experimental posture |

---

## 7. Shared functional surface (verified on all three)

- Header / menu links to all eight existing targets plus Resume.
- All nine case-study links, `/projects`, `/github`, `/credentials`, `/resume`,
  public CV PDF, mailto, GitHub, LinkedIn, Instagram.
- Theme control: Auto / Light / Dark, persisted in `portfolio-theme`, resolved
  before paint by the existing root layout script; sharing the key with the main
  site means the preference follows the visitor across routes.
- Real `identity.sh` terminal with static rows, input, Run/Enter, log, `clear`.
- Copy email with clipboard fallback and "Copied" state.
- Mobile menu dialog: focus inside, Tab trap, `inert` on main and footer, body
  scroll lock, Escape close, focus return, theme switching inside the sheet.
- Reduced motion collapses animations and disables the ticker marquee.

---

## 8. Screenshots and evidence

All files are under `docs/evidence/phase-f1/`.

### Main layout matrix (62 WebP images)

For each concept (`editorial`, `showcase`, `minimal`):

- `{concept}-desktop-light-hero.webp` and `-dark-hero.webp`: 1440×900 first screen
- `{concept}-desktop-light-full.webp` and `-dark-full.webp`: full desktop page
- `{concept}-mobile-light-hero.webp` and `-dark-hero.webp`: 390×844 at 2x
- `{concept}-mobile-light-full-1..N.webp` and `-dark-full-1..N.webp`: mobile
  full page in 3,200 CSS px high-resolution slices

### Interaction evidence

- `showcase-desktop-light-cinematic.webp`: stage switched to Cinematic Code
  Lyrics (portrait poster frame)
- `showcase-desktop-dark-survive.webp`: dark stage, Survive the Random Chaos
- `showcase-desktop-light-filter-game.webp`: filter "game" narrows to 2 builds
- `showcase-desktop-dark-console.webp`: command deck after running `github`
- `editorial-desktop-light-console.webp`: field console after running `contact`
- `minimal-desktop-light-lens-motion.webp`: lens previewing Motion Graphics
- `minimal-desktop-dark-lens-cinematic.webp`: dark lens over Cinematic Code Lyrics
- `minimal-desktop-light-contact-terminal.webp`: blue band with `status` run
- `editorial-mobile-light-menu.webp`, `showcase-mobile-dark-menu.webp`,
  `minimal-mobile-light-menu.webp`: mobile sheets
- `prototypes-index-desktop-light.webp`, `-dark.webp`,
  `prototypes-index-mobile-light.webp`: review board at `/prototypes`

### Data files

- `capture-report.json`: screenshots, 30 responsive runs, console errors
- `functional-results.json`: 77 interaction/accessibility behavior checks
- `audit-results.json`: 4,206 rendered contrast samples and target-size scan

---

## 9. Preview instructions

```powershell
cd "$HOME/portfolio-vercel"
npm run dev -- -p 3100
```

Open any of these in a browser:

- `http://localhost:3100/prototypes` (review board linking all three)
- `http://localhost:3100/prototypes/editorial`
- `http://localhost:3100/prototypes/showcase`
- `http://localhost:3100/prototypes/minimal`

The production build can also be previewed after `npm run build`:

```powershell
npm run start -- -p 3100
```

### Things to try

- **Every concept:** switch Auto / Light / Dark in the header (or inside the
  mobile menu), reload to confirm persistence, resize between 390 px and 1440+
  px, open the menu on mobile and press Escape, run `help`, `contact`, `github`,
  an unknown command, and `clear` in the terminal, click Copy email.
- **Editorial:** open the Index sheet; click a project title or "Read case
  study"; run `contact` in the field console.
- **Showcase:** press `/` then type `game`, `mobile`, `canteen`, or gibberish
  and use Reset; use Arrow keys / Home / End in the project list; select
  Cinematic Code Lyrics, Campus Canteen, and Gas Leak Alert to see how media
  states adapt; run `github` from the command deck.
- **Minimal:** hover across the Work rows to move the blue lens, tab through
  rows with the keyboard, pause the ticker, open Index, and run `status` in the
  blue contact band.

### Re-running evidence scripts

With the preview server on port 3100:

```powershell
node scripts/prototype-shots.mjs          # layout matrix + responsive checks
node scripts/prototype-interactions.mjs   # interaction screenshots
node scripts/prototype-functional.mjs     # 77 behavior checks
node scripts/prototype-audit.mjs          # contrast + target-size scan
```

---

## 10. Verification summary

| Check | Result |
| --- | --- |
| `npm run typecheck` | Pass |
| `npm run lint` | Pass (0 errors, 0 warnings) |
| `npm run build` | Pass. 24 static pages including `/prototypes`, `/prototypes/editorial`, `/prototypes/showcase`, `/prototypes/minimal`; all existing routes still build. |
| Production smoke (`npm run start`) | `/`, `/prototypes`, all three prototypes, `/projects`, `/github`, `/credentials`, `/resume`, CV PDF, sitemap all 200. Prototypes carry `noindex`; sitemap unchanged (no prototype entries). |
| Functional checks | **77/77 passed**. Themes, persistence, OS preference, terminals, copy-email, internal links 200, privacy strings, landmarks, nine case-study links, stage filter/empty/reset/keyboard/media swaps, lens hover/keyboard/fallback/hide, ticker pause, mobile menu trap/Escape/return, reduced motion. |
| Contrast audit | **4,206 rendered samples, 0 failures** across light/dark and desktop/mobile. Lowest sampled ratio 4.57:1 (Concept B "101" metric, light) and 5.17:1 on Concepts A and C. |
| Responsive / overflow | **30 runs** (3 concepts × 2 themes × 320, 390, 768, 1024, 1440): 0 page overflow, 1 `h1`, 1 `main`, 0 console errors. Elements wider than the viewport are intentional: Concept B's horizontal project tab strip inside its scroll container, and Concept C's marquee track inside its clipped viewport. |
| Target sizes | All buttons, inputs, tabs, nav links, theme controls, menu triggers, and CTAs are 44 px or taller. Remaining sub-44 px items are inline sentence/footer links (WCAG 2.2 inline exception) and large heading links (29 to 38 px tall, 155 to 450 px wide, above the 24 px AA minimum). |
| Reduced motion | 3/3 runs: hero entrances collapse to ≤ 0.01 ms, Minimal ticker becomes static and hides its toggle, no overflow. |
| Screenshots | 62 WebP files, about 12.9 MB total in `docs/evidence/phase-f1/`. |

No Lighthouse run was used as a design-quality proxy for this exploration.
The task is a visual-direction decision; performance was protected by adding no
dependencies, scoping fonts and CSS to `/prototypes/**`, and leaving Phase F
routes and bundles untouched.

---

## 11. Known limitations

- Tested in headless Microsoft Edge (Chromium) only; no Firefox, Safari,
  physical phone, screen reader, or real-world INP measurement.
- Full-page mobile captures are sliced at 3,200 CSS px for WebP readability and
  size limits.
- The prototypes are homepage explorations. `/projects`, case studies,
  `/github`, `/credentials`, and `/resume` still use the Phase F/D/E design.
- GitHub figures shown in screenshots were fetched live on 2026-12-23; when the
  API is unavailable the same pages fall back to the existing snapshot and label
  it as such.
- Copy email uses the same clipboard-with-mailto-fallback logic as production;
  automated verification used granted clipboard permissions and a real pointer
  click.
- `AGENTS.md` shows an uncommitted `next dev` addition that predates this pass.
  No prototype work modified it.

---

## 12. File map (new files only)

```text
app/prototypes/
  layout.tsx                 scoped fonts (Newsreader, Anton) + prototype CSS
  page.tsx                   /prototypes review board
  editorial/page.tsx         Concept A homepage
  showcase/page.tsx          Concept B homepage
  minimal/page.tsx           Concept C homepage
  styles/index.css           shared controls + review board
  styles/editorial.css       Concept A system
  styles/showcase.css        Concept B system
  styles/minimal.css         Concept C system

components/prototypes/
  shared/data.ts             verified data mapping + evidence highlights
  shared/theme-control.tsx   Auto/Light/Dark control
  shared/copy-email-button.tsx
  shared/use-menu-dialog.ts  modal menu focus/inert/Escape contract
  shared/terminal-core.ts    real identity.sh command behavior
  editorial/editorial-header.tsx
  editorial/editorial-terminal.tsx
  showcase/showcase-header.tsx
  showcase/showcase-stage.tsx
  showcase/showcase-terminal.tsx
  minimal/minimal-header.tsx
  minimal/minimal-hero.tsx
  minimal/minimal-work-index.tsx
  minimal/minimal-terminal.tsx

public/prototypes/           three hero thumbnails for the review board
scripts/prototype-*.mjs      CDP driver, shots, interactions, functional, audit
docs/evidence/phase-f1/      screenshots + JSON evidence
docs/PHASE_F1_EXPLORATION.md this document
```

---

## 13. Approval gate

This pass stops here.

- No concept has been selected on the owner's behalf.
- The Phase F homepage at `/` is still the production-facing implementation on
  `portfolio-v3`; prototypes live only under `/prototypes/**`.
- Nothing has been pushed, merged, deployed, or promoted.
- Phase G and Phase H have not started.

**Decision requested from the owner:** choose Concept A, Concept B, or Concept C
(or request specific elements to carry forward from one or more directions).
After a concept is approved, the next step is to productionize that direction
into the real homepage, then resume Phase G verification and Phase H release
preparation.
