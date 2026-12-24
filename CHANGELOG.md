# Changelog

## v3.0.0 — 2026-12-24

Portfolio V3 introduces the Hybrid Editorial design system and completes the production release on Vercel.

### Added

- Hybrid Editorial design system: warm ivory and warm near-black themes, Newsreader display type, Geist UI/body, Geist Mono metadata, editorial rules, square media frames, and one Signal Blue accent.
- Rebuilt homepage project workbench with search, keyboard tabs, live counts, evidence, and honest no-media states, plus a redesigned `/projects` explorer and all nine case studies.
- Migrated credentials explorer and certificate dialog, GitHub dashboard and explorer, résumé, 404, Open Graph image, sitemap, robots, and JSON-LD.
- Durable `npm run test:timezone` regression covering five time zones and three browser engines; GitHub repository dates are formatted in UTC to prevent SSR/client hydration mismatches.
- Production security headers and CSP, privacy boundaries, and automated verification suites documented under `docs/`.

### Changed

- Removed unused Motion, Tailwind CSS, and PostCSS dependencies and configuration; motion is CSS-only.
- Renamed the package to `portfolio-v3` and refreshed the GitHub fallback snapshot workflow.
- Updated the public README with current production links, screenshots, stack, verification results, and licensing status.

### Release

- Production deployed on Vercel from `main` commit `e5c334edb35ad6bee594c3f239b9fd6f9391254c`.
- GitHub Pages hosting disabled; Vercel is the canonical host.
- Final production verification: 109/109 functional checks, 74/74 automated accessibility runs with 0 violations, 261/261 responsive/zoom runs, 51 images + 3 videos with 0 broken, and 0 reported npm audit vulnerabilities. Production homepage Lighthouse median 94/100/100/100 (documented host-benchmark exception); Projects 99/100/100/100; remaining five surfaces 100/100/100/100.

## v2.0.0 — 2026-12-10

Portfolio V2 replaces the original single-page site with a rebuilt Next.js portfolio.

### Added

- Redesigned homepage with a personal hero, identity strip, selected work, and contact sections.
- Eight project case studies with evidence galleries, honest limitations, and muted video previews where a verified render exists.
- Interactive project explorer with search, filters, and sorting.
- Credentials page with sanitised certificate previews and clear credential types.
- Résumé page and downloadable one-page public CV (PDF).
- GitHub dashboard and homepage summary, refreshed hourly with snapshot fallback when the API is unavailable.
- SEO basics: per-page titles/descriptions, canonicals, Open Graph/Twitter images, sitemap, robots rules, and Person/CreativeWork structured data. Preview deployments stay noindexed.
- Responsive layouts, keyboard-visible focus states, and reduced-motion support throughout.

### Notes

- The previous production site (V1) remains available as a rollback deployment.
- Development checklists, audits, and test evidence from building V2 are kept under `docs/`.
