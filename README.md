# Muhammad Azka Hafizh — Portfolio

Personal portfolio showcasing my work in software engineering, AI automation, game development, and creative technology. I'm an Informatics undergraduate at President University, Indonesia, with a focus on building practical, reliable, and well-documented systems.

[Live Portfolio](https://zkafizh-portfolio.vercel.app) · [Projects](https://zkafizh-portfolio.vercel.app/projects) · [Résumé](https://zkafizh-portfolio.vercel.app/resume) · [GitHub](https://github.com/zkafizh)

[![Production](https://img.shields.io/badge/production-live%20on%20Vercel-2563EB)](https://zkafizh-portfolio.vercel.app) [![Next.js](https://img.shields.io/badge/Next.js-16.5.1-11100D)](https://nextjs.org/) [![React](https://img.shields.io/badge/React-19.3.1-087EA4)](https://react.dev/) [![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6)](https://www.typescriptlang.org/)

![Portfolio V3 homepage in the Hybrid Editorial light theme, showing the hero, portrait, and selected work workbench](docs/assets/portfolio-home-desktop.webp)

## Overview

The site uses the **Hybrid Editorial** design system documented in [`DESIGN.md`](./DESIGN.md): warm ivory and warm near-black themes, Newsreader display type, Geist UI and body type, Geist Mono metadata, editorial rules, square media frames, and a single Signal Blue accent. Auto (system), Light, and Dark themes are initialized before paint, and motion is CSS-only with reduced-motion support.

The content is written as a working record rather than a static brochure. Project claims come from typed content modules with verified metrics, links, evidence, and limitations. Team projects are labelled as team projects, simulated data is labelled as simulated, and projects without real media use an honest empty state.

<p align="center"><img src="docs/assets/portfolio-home-mobile.webp" alt="Mobile homepage preview in the Hybrid Editorial light theme" width="260"></p>

## Selected projects

- **Obsidian Agent Bridge** — Windows-first, local-first toolkit that lets AI coding agents share project memory, reusable skills, and reviewed session checkpoints through an Obsidian workspace. Open source under MIT, v0.1.0. [Case study](https://zkafizh-portfolio.vercel.app/projects/obsidian-agent-bridge) · [Repository](https://github.com/zkafizh/obsidian-agent-bridge) · [Release](https://github.com/zkafizh/obsidian-agent-bridge/releases/tag/v0.1.0)
- **Survive the Random Chaos** — two-wave Roblox survival prototype (Luau/Rojo) with server-authoritative rounds, progression, and a shared-win loop. Private staging build; no public repository or demo. [Case study](https://zkafizh-portfolio.vercel.app/projects/survive-the-random-chaos)
- **Cinematic Code Lyrics** — turns a song and source file into a cinematic lyric video with lyrics typed as code (Remotion, TypeScript, Shiki, FFmpeg). Open source under MIT. [Case study](https://zkafizh-portfolio.vercel.app/projects/cinematic-code-lyrics) · [Repository](https://github.com/zkafizh/cinematic-code-lyrics)
- **Motion Graphics Agent Skill** — reusable motion-graphics system for AI agents with art direction, layered scenes, kinetic type, audio, and automated QA checks. Open source under MIT. [Case study](https://zkafizh-portfolio.vercel.app/projects/motion-graphics-agent-skill) · [Repository](https://github.com/zkafizh/motion-graphics-agent-skill)
- **PPM Printing Service System** — locally installable PHP/MySQL printing-service system with ordering, admin operations, payments, uploads, and a printing queue. Academic team project (team of 2; contribution split not documented); no public repository. [Case study](https://zkafizh-portfolio.vercel.app/projects/ppm-printing-service)
- **Campus Canteen** — native Android canteen app with a persistent SQLite cart, transactional checkout, order history, and a SQLite-backed menu. Academic team project (team of 3; contribution split not documented). [Case study](https://zkafizh-portfolio.vercel.app/projects/campus-canteen) · [Repository](https://github.com/zkafizh/CanteenApp)

The full archive adds the [AI Agent Workspace](https://zkafizh-portfolio.vercel.app/projects/ai-agent-workspace) systems case study (the origin of Obsidian Agent Bridge), [3D Coin Collector](https://zkafizh-portfolio.vercel.app/projects/coin-collector), and the [Gas Leak Alert](https://zkafizh-portfolio.vercel.app/projects/gas-leak-alert) simulator. See all nine on the [projects page](https://zkafizh-portfolio.vercel.app/projects).

## Features

- **Homepage project workbench** — nine project tabs with search, keyboard tabs (arrow keys, Home/End), a `/` search shortcut, live counts, empty/no-media states, and case-study and repository actions.
- **Project explorer** — search, eight discipline filters, sorting, live counts, and an empty/reset state at `/projects`.
- **Nine case studies** — overview, objectives, architecture, technical decisions, verification evidence, limitations, related projects, and previous/next navigation, with real media and muted video previews where available.
- **Credentials** — twelve documented records (courses, labs, training, bootcamp, and organisational roles) with search, category filters, sanitised certificate previews, and an accessible preview dialog.
- **Résumé and CV** — a web résumé at `/resume` and a downloadable one-page public CV PDF.
- **GitHub** — server-rendered repository summary and explorer at `/github`, refreshed hourly, with honest live versus snapshot fallback labels and deterministic UTC date formatting.
- **Themes and accessibility** — Auto/Light/Dark themes with pre-paint initialization and persistence, visible focus outlines, modal focus traps, 44 px targets, reduced-motion support, and semantic landmarks.
- **SEO and privacy** — per-page metadata, canonicals, sitemap, robots rules, JSON-LD, Open Graph/Twitter images, production security headers and CSP, and noindexed preview builds.

## Tech stack

- **Framework:** Next.js 16.5.1 (App Router), React 19.3.1, TypeScript 5.9.3, Node.js >=20.9.0
- **Styling and icons:** custom CSS design system in `app/globals.css` and `app/pages.css`; Lucide React 1.89.0 icons. Tailwind CSS, PostCSS, and Motion are not direct dependencies; motion is CSS-only.
- **Typography:** Newsreader (display), Geist (UI/body), and Geist Mono (metadata) through `next/font`
- **Data and media:** server-side GitHub REST integration with hourly revalidation and a dated fallback snapshot; `sharp` for image processing; no client-side analytics or third-party scripts
- **Hosting:** Vercel production deployments from `main`; GitHub Pages is disabled

## Verification

Final production verification ran against <https://zkafizh-portfolio.vercel.app> on 2026-12-24, except cross-browser checks, which ran against the identical local release tree. Headline results:

| Check | Result |
| --- | --- |
| Functional, privacy, security, and SEO suite | **109/109 passed** |
| Automated accessibility | **74/74 axe runs, 0 violations** |
| Responsive and zoom | **261/261 runs, 0 issues** |
| Production homepage Lighthouse median | **94/100/100/100** (documented lower-host-benchmark exception) |
| Dependency audit | **0 reported vulnerabilities** |

<details>
<summary>Detailed verification results, performance tables, and limitations</summary>

Detailed results:

| Check | Result | Notes |
| --- | --- | --- |
| Functional, privacy, security, and SEO suite | **109/109 passed** | 14 sitemap routes plus 404, headers/CSP, private CV and prototype isolation, explorers, dialog, terminal, themes, live GitHub and fallback fixtures; 0 CSP violations, console, or hydration errors |
| Automated accessibility | **74/74 axe runs, 0 violations** | 5,042 contrast samples, 0 failures (lowest 5.17:1); 0 small targets or heading/landmark issues |
| Responsive and zoom | **261/261 runs, 0 issues** | 320–1920 px in Light, five Dark widths, and six zoom configurations from 125% to 200% |
| Media integrity | **51 images, 3 videos, 11 assets; 0 broken** | Across 14 routes |
| Cross-browser | **66/66 checks, 180/180 route-matrix entries** | Chromium 159.0.8154.6, Firefox 159.0, and WebKit 27.2; local exact release tree |
| GitHub timezone regression | **108/108 local checks; 107/108 production checks** | Five time zones across three engines. The single production mismatch was a Firefox cached HTTP 304 status assertion; `/github` dates, theme attributes, and hydration passed |
| Dependency audit | **0 reported vulnerabilities** | `npm audit` at final verification on 2026-12-24 |

Production mobile Lighthouse medians (Lighthouse 13.8.0, headless Edge 159, three sequential runs per surface, 2026-12-24):

| Surface | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Home | 94 | 100 | 100 | 100 |
| Projects | 99 | 100 | 100 | 100 |
| Obsidian Agent Bridge | 100 | 100 | 100 | 100 |
| AI Agent Workspace | 100 | 100 | 100 | 100 |
| Credentials | 100 | 100 | 100 | 100 |
| GitHub | 100 | 100 | 100 | 100 |
| Résumé | 100 | 100 | 100 | 100 |

The production homepage Lighthouse median is **94/100/100/100** (LCP 1.10 s, TBT 275 ms, CLS 0, transfer 373.3 KiB). The controlled run took place on a host with a lower Lighthouse benchmarkIndex than the earlier release baseline; homepage Performance and TBT miss the internal ≥95 and ≤200 ms targets and are recorded as an accepted, documented exception. Lighthouse results are synthetic lab data, not field measurements.

These checks do not establish full WCAG certification, native Safari compatibility, physical-device or spoken screen-reader behavior, or real-world INP. Playwright WebKit is an emulation engine, not native Safari.

</details>

## Getting started

Requires Node.js >=20.9.0 and npm.

```bash
npm ci
npm run dev        # http://localhost:3000
```

For a local production build:

```bash
VERCEL_ENV=production npm run build
npm run start -- -p 3100
```

`VERCEL_ENV=production` enables indexable pages and `robots.txt`; local and preview builds stay `noindex`. On Windows shells that do not support `VAR=value` prefixes, set environment variables with your shell's own syntax.

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `GITHUB_TOKEN` | No | Server-only. Raises GitHub API rate limits and is read only in `lib/github/server.ts`; never prefix it with `NEXT_PUBLIC_`. Without it, the site uses the unauthenticated API limit and falls back to the dated snapshot in `content/github-fallback.ts`. |
| `VERCEL_ENV` | No (set by Vercel) | When `production`, pages and `robots.txt` are indexable; preview and local builds are `noindex`. |

See [`.env.example`](./.env.example) for the `GITHUB_TOKEN` entry.

## Testing

Run the static checks from the repository root after `npm ci`:

```bash
npm run typecheck
npm run lint
npm run build
```

### `npm run test:timezone`

`npm run test:timezone` runs `scripts/regression-github-timezone.mjs`, which guards the UTC-fixed GitHub repository date formatting added in the timezone hydration fix. It checks SSR/client date agreement, theme persistence, and route hydration across five browser time zones (UTC, Asia/Jakarta, America/Los_Angeles, Asia/Tokyo, Pacific/Auckland), 14 routes, and 404.

Prerequisites:

- A production build served with the server time zone set to UTC on port 3100, or `PROTO_BASE` pointed at another running production server. The script defaults to `http://localhost:3100`.
- A local Playwright installation passed through `PLAYWRIGHT_MODULE`. Playwright is intentionally not a project dependency; install the browser binaries for the engines you want to run.
- `BROWSERS` selects engines (default `chromium`; use `chromium,firefox,webkit` for all three). `EVIDENCE_DIR` is optional and writes `timezone-results.json`.

```bash
VERCEL_ENV=production npm run build
TZ=UTC VERCEL_ENV=production PORT=3100 npm run start

# in a second terminal, with a local Playwright package:
PLAYWRIGHT_MODULE=/path/to/playwright BROWSERS=chromium npm run test:timezone
```

On Windows shells without `VAR=value` command prefixes, set the same variables with your shell's environment syntax.

## Repository layout

```text
app/          Next.js App Router: home, projects, case studies, credentials, GitHub, résumé, API, sitemap/robots, OG image
components/   Header/footer, theme controls, project stage, explorers, case study, terminal, certificate dialog
content/      Typed content: profile, nine projects, case studies, credentials, résumé, GitHub fallback snapshot
lib/          Theme and menu state, SEO helpers, GitHub server/normalizer/display modules, project lookup
public/       Production images, credential previews, public CV PDF, case-study media
docs/         DESIGN.md, verification reports, evidence, and README screenshots (documentation only)
scripts/      Maintenance scripts and local verification suites, including timezone regression and fallback refresh
```

## Production status and maintenance

Portfolio V3 is live on Vercel at <https://zkafizh-portfolio.vercel.app> from `main` commit `e5c334edb35ad6bee594c3f239b9fd6f9391254c` (released 2026-12-24). GitHub Pages is disabled; Vercel is the canonical host. The repository is in maintenance-only mode.

- GitHub repository data is revalidated hourly. Refresh the fallback snapshot manually with `node scripts/refresh-github-fallback.mjs` when public repository metadata changes.
- GitHub dates are formatted in UTC. Run `npm run test:timezone` when changing GitHub date formatting or explorer behavior.
- Run `npm run lint`, `npm run typecheck`, `npm run build`, and `npm audit` before future releases.
- No `vercel.json` ignore rule is configured in this repository, so under Vercel's default Git integration any merge to `main`, including a documentation-only change, triggers a production deployment unless the project's Ignored Build Step is configured.

Release evidence is kept in [`docs/evidence/phase-g1/`](./docs/evidence/phase-g1/) and [`docs/evidence/phase-h/`](./docs/evidence/phase-h/); phase reports are under [`docs/`](./docs/).

## Author

Muhammad Azka Hafizh — Bekasi, Indonesia

[Portfolio](https://zkafizh-portfolio.vercel.app) · [GitHub](https://github.com/zkafizh) · [LinkedIn](https://www.linkedin.com/in/zkafizh/) · [Email](mailto:hafizhziyad@gmail.com)

## Licensing

This repository does not include a `LICENSE` file, so no license is granted for the source code, written content, images, videos, CV, or other media here. Please contact the author before reusing them. Individual project repositories linked above carry their own licenses; for example, Obsidian Agent Bridge, Cinematic Code Lyrics, and Motion Graphics Agent Skill are MIT-licensed. The third-party design-reference notes under [`docs/design-references/`](./docs/design-references/) carry their own license in [`docs/design-references/LICENSE`](./docs/design-references/LICENSE) and are not part of the production application.
