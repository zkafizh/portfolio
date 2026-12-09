# Muhammad Azka Hafizh — Portfolio V2

Phase 2 of the portfolio rebuild: a dark-first, editorial developer portfolio built with Next.js, TypeScript, and Tailwind CSS.

**Status:** Phase 2 shell is implemented on `portfolio-v2`. It has not been pushed, merged, or deployed. Production remains the V1 single-file site on `main`.

## Live production

The existing site is still live at <https://zkafizh-portfolio.vercel.app>. Do not deploy this branch without approval.

## Stack

- Next.js 16.5.1 — App Router, static rendering
- React 19.3.1
- TypeScript 5.9.3
- Tailwind CSS 4.3.5
- Motion 15.0.2 — mobile menu only
- Lucide 1.89.0
- Instrument Serif, Manrope, JetBrains Mono via `next/font`

## Local development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Production build:

```bash
npm run build
npm run start -- -p 3100
```

Open <http://localhost:3100>.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

Phase 2 results are recorded in [`docs/TESTING.md`](docs/TESTING.md). Screenshots are in [`docs/evidence/phase-2/`](docs/evidence/phase-2/).

## Current scope

- Responsive header, hero, selected work, about, currently-building, systems case study, contact, and footer.
- Five featured projects: Survive the Random Chaos, Cinematic Code Lyrics, Motion Graphics Agent Skill, PPM Printing Service System, Campus Canteen.
- Sanitized AI Agent Workspace systems case study.
- 3D Coin Collector and Gas Leak Alert content records for later phases.
- No project detail pages, GitHub dashboard, search, or filters yet. Those are Phase 3–4.

## Content rules

- Private repositories and local-only projects are described without links.
- Public links point only to public repositories.
- Simulated telemetry is labelled as simulated.
- Empty repositories, unverified project claims, and unauthorized third-party media are excluded.
- The public phone number is removed from V2.

## Structure

```text
app/
  layout.tsx, page.tsx, globals.css, icon.svg, not-found.tsx
components/
  mobile menu, copy-email, project media, status badge, tech list
  sections/hero, selected-work, about, currently, systems, contact
content/
  profile, projects, currently, github-fallback, types
lib/
  navigation, project display helpers
public/images/
  optimized project and portrait media
docs/
  Phase 1 audit and Phase 2 evidence
```

## V1

`index.html`, `IMG_7475.JPG`, and the existing deployment remain untouched for the production site. V2 is additive on `portfolio-v2` until approved.
