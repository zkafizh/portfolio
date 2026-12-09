# Phase 3 recovery checklist

Recovered 2026-12-09 from `portfolio-v2` at `90408f2` (Phase 2.1). Working tree was clean; no Phase 3 files had landed.

## 3A — Project explorer and search/filter

- [x] Add `/projects` route with verified project content.
- [x] Add search by title, summary, stack, discipline, role, and year.
- [x] Add discipline filters: All, Web, Mobile, AI & automation, Game, Creative coding, IoT, Academic.
- [x] Add sort: Featured, Newest, Name A–Z.
- [x] Add announced result count, pressed filter state, clear search, and reset empty state.
- [x] Link the homepage selected work to the archive.
- [x] Make primary navigation route-safe.
- [x] Verify typecheck, lint, build, and browser behaviour.

### 3A verification — 2026-12-09

| Check | Result |
|---|---|
| `npm run typecheck` | 0 errors |
| `npm run lint` | 0 errors |
| `npm run build` | Pass; `/projects` prerendered static |
| Browser matrix | 19/19 pass: search, clear, AI filter, name sort, empty state, reset |
| Keyboard | Skip link first; search, sort, and filter buttons reachable |
| Responsive | No horizontal overflow at 320, 390, 768, 1024, 1440 px |
| Console | 0 errors on `/` and `/projects` |
| Evidence | `docs/evidence/phase-3a/projects-1440.png`, `projects-390.png`, `homepage-1440.png` |

Deferred to 3B: detail routes, explorer-to-detail links, and case-study bodies.

## 3B — Project detail pages and case studies

- [ ] Add `/projects/[slug]` route and static params.
- [ ] Add metadata rail, case-study sections, evidence, and previous/next navigation.
- [ ] Link explorer rows and homepage selected work to detail pages.
- [ ] Verify all routes render and no internal links break.

## 3C — Credentials inventory and certificate asset processing

- [ ] Inventory certificate files and extract only verifiable claims.
- [ ] Process certificate assets into publish-safe previews.
- [ ] Record private-source handling and publication limits.

## 3D — Credentials UI and integration

- [ ] Add credentials route or section with verified entries.
- [ ] Integrate navigation and project/person metadata.
- [ ] Verify keyboard, responsive, and evidence labelling.

## 3E — Testing and documentation

- [ ] Update `docs/PROGRESS.md`, `docs/ROADMAP.md`, and `docs/TESTING.md`.
- [ ] Run the Phase 3 verification matrix.
- [ ] Record evidence and remaining limitations.
