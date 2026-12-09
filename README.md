# Muhammad Azka Hafizh — Portfolio V2

Portfolio V2 (Phase 4C in progress): a dark-first, editorial developer portfolio with a personal technical hero, verified identity strip, project explorer and case studies, and a credentials showcase with sanitized certificate previews.

**Status:** Phases 3A–3E and 4A–4C are implemented on `portfolio-v2`. It has not been pushed, merged, or deployed. Production remains the V1 single-file site on `main`.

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

Phase 3 results are recorded in [`docs/TESTING.md`](docs/TESTING.md) and [`docs/PHASE-3-CHECKLIST.md`](docs/PHASE-3-CHECKLIST.md). Screenshots and Lighthouse reports are in [`docs/evidence/phase-3a/`](docs/evidence/phase-3a/) through [`docs/evidence/phase-3e/`](docs/evidence/phase-3e/).

## Phase 4 scope (4A–4B)

- Server-only GitHub data module with hourly revalidation and snapshot fallback (4A).
- `/github` dashboard: profile summary, featured repositories, explorer, language distribution (4B). No contribution calendar.
- Homepage Open Source section, live identity strip, and GitHub navigation (4C).

## Phase 3 scope (3A–3E)

- Project explorer with search, filters, and sort (3A).
- Eight case-study detail pages with evidence galleries (3B).
- Credential inventory and sanitized asset pipeline (3C).
- Credentials page, preview dialog, homepage section, and navigation (3D).
- Final audit, clean-checkout build, and documentation (3E).

## Current scope

- Responsive header, personal hero with a limited terminal, verified technical identity strip, selected work, about, currently-building, systems case study, contact, and footer.
- Five featured projects: Survive the Random Chaos, Cinematic Code Lyrics, Motion Graphics Agent Skill, PPM Printing Service System, Campus Canteen.
- Per-project case-study disclosures containing evidence and publication notes.
- Sanitized AI Agent Workspace systems case study.
- 3D Coin Collector and Gas Leak Alert content records for later phases.
- Eight project detail pages, a searchable project explorer, and a credentials showcase shipped in Phase 3; a GitHub dashboard page (`/github`) shipped in Phase 4B (homepage integration is Phase 4C).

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
  mobile menu, hero terminal, identity strip, copy-email, project media, project explorer, case study, credential explorer, certificate preview
  sections/hero, selected-work, about, currently, systems, credentials, contact
content/
  profile, projects, case-studies, credentials, credential-types, currently, github-fallback, types
lib/
  navigation, project display helpers, project index, credentials, github (server, normalize, display)
public/images/
  optimized project and portrait media
public/credentials/
  sanitized certificate thumbnails and previews (signatures redacted)
docs/
  Phase 1 audit, Phase 2/2.1 evidence, Phase 3 checklist, credentials inventory/manifest, Phase 3A–3E evidence
```

## V1

`index.html`, `IMG_7475.JPG`, and the existing deployment remain untouched for the production site. V2 is additive on `portfolio-v2` until approved.
