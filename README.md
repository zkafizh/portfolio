# Muhammad Azka Hafizh — Portfolio

Hi, I'm Azka — an Informatics undergraduate at President University (S.Kom. candidate) who builds software, AI-assisted tools, games, and creative tech projects. This repository contains my personal portfolio website.

**Live site:** <https://zkafizh-portfolio.vercel.app> · [**Résumé**](https://zkafizh-portfolio.vercel.app/resume) · [GitHub](https://github.com/zkafizh)

![Homepage](docs/assets/homepage.webp)

## About

The site collects nine projects I’ve built or co-developed, with a case-study page for each one covering what the project does, how it’s built, and what I verified about it. There’s also a credentials page with certificate previews, a résumé page with a downloadable CV (PDF), and a dashboard that summarises my public GitHub repositories.

I try to keep the claims on the site honest: team projects are labelled as team projects, simulated data is labelled as simulated, and things I couldn’t verify aren’t on there.

## Featured projects

- **Obsidian Agent Bridge** — an open-source, Windows-first toolkit that lets AI coding agents share project memory, skills, and reviewed session checkpoints through an Obsidian workspace (MIT, v0.1.0).
- **Survive the Random Chaos** — a two-wave Roblox survival game (Luau/Rojo) with server-authoritative rounds and progression.
- **Cinematic Code Lyrics** — turns a song and source file into a lyric video typed as code (Remotion, released publicly under MIT).
- **Motion Graphics Agent Skill** — a reusable motion-graphics system for AI agents, with automated QA checks on the rendered videos.
- **PPM Printing Service System** — a PHP/MySQL printing-service web app (academic team project).
- **Campus Canteen** — a native Android canteen app with a persistent SQLite cart (academic team project).

The full archive, including the AI Agent Workspace case study (the origin of Obsidian Agent Bridge), 3D Coin Collector, and Gas Leak Alert simulator, is on the site’s [projects page](https://zkafizh-portfolio.vercel.app/projects).

## Design system

The site uses the **Hybrid Editorial** design system documented in [`DESIGN.md`](./DESIGN.md): warm ivory and warm near-black themes, Newsreader display type, Geist UI/body type, Geist Mono metadata, editorial rules, and one Signal Blue accent. Themes support Auto (system), Light, and Dark with a pre-paint initialization script.

## What’s on the site

- Project explorer with search, discipline filters, and sorting — every filter state is reachable by URL-free keyboard interaction, and results announce politely to screen readers.
- Nine case studies with evidence galleries, honest limitations, and (where I have a real render) short muted video previews you play on demand.
- Credentials page: 12 documented records (courses, labs, training, bootcamp, organisational roles) with sanitised certificate previews — signatures are redacted, and each record says what kind of credential it actually is.
- Résumé page with a downloadable one-page CV.
- GitHub dashboard at `/github` plus a homepage summary: repository counts, languages, and featured repos, refreshed hourly.

## Release and deployment

The Hybrid Editorial release is prepared on the local release branch
`release/portfolio-v3` from a clean squash commit based on `main`; the
development history remains on `portfolio-v3` with its checkpoint tags. Pushing
the release branch, opening a pull request, creating a Vercel Preview, merging
to `main`, and promoting to production are explicit owner-approval gates. See
[`docs/PROGRESS.md`](./docs/PROGRESS.md) for the current gate and
[`docs/PHASE_H_RELEASE.md`](./docs/PHASE_H_RELEASE.md) for backups, verification
evidence, and rollback instructions. Production remains on the previous
deployment until the preview and production gates are approved.

## Tech stack

- **Next.js 16** (App Router) and **React 19**
- **TypeScript**, custom CSS design system (Tailwind/PostCSS and Motion dependencies removed; CSS-only motion)
- **Lucide** icons
- Fonts: Newsreader (display), Geist (UI/body), Geist Mono (metadata) via `next/font`
- Deployed on **Vercel**

## GitHub data & fallback

The GitHub dashboard is server-rendered. The server fetches my public repositories from the GitHub API (hourly revalidation) and falls back to a dated snapshot if the API is unreachable — the page always tells you which one you’re looking at (“GitHub API · hourly refresh” vs “Snapshot · GitHub unavailable”). There’s no contribution-graph scraping and no fake activity data.

The fallback snapshot (`content/github-fallback.ts`) is refreshed manually with `node scripts/refresh-github-fallback.mjs`, which verifies the `zkafizh` account, fetches public (`type=owner`) repositories only, applies the same eligibility rules as the server normalizer, validates URLs and metadata, and refuses to write if the live data cannot be verified. The current snapshot is dated 2026-12-24 (6 eligible public repositories, 2 stars on originals).

An optional `GITHUB_TOKEN` raises API rate limits. It’s read only on the server (`lib/github/server.ts`) — never expose it as a `NEXT_PUBLIC_` variable. Without a token the site still works via the unauthenticated rate limit and the snapshot fallback.

## Run it locally

```bash
npm ci
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start -- -p 3100
```

Checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Environment

| Variable | Required | Notes |
| --- | --- | --- |
| `GITHUB_TOKEN` | No | Server-only. Only used to increase GitHub API rate limits; the site falls back to a snapshot without it. |

See `.env.example`.

## Repository layout

```text
app/          routes: home, projects, case studies, credentials, github, resume, API, OG
components/   production UI: header/footer, project stage, terminal, explorers, dialog
content/      typed content: profile, projects, case studies, credentials, résumé, fallback
lib/          theme, menu dialog, SEO, display helpers, server-only GitHub data layer
public/       images, credential previews, downloadable CV, case-study media
docs/         design notes, checklists, and test evidence from building the site
scripts/      local verification suites and manually invoked maintenance scripts
```

## Author

Muhammad Azka Hafizh — Bekasi, Indonesia
GitHub: <https://github.com/zkafizh> · LinkedIn: <https://www.linkedin.com/in/zkafizh/> · Email: <hafizhziyad@gmail.com>

No license file is included for this repository yet; feel free to look around, but please ask before reusing the content or media.
