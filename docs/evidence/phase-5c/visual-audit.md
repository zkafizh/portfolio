# Phase 5C visual audit (baseline 17f8b93)

Screenshots: docs/evidence/phase-5c/baseline/ (desktop 1440 + mobile 390, 7 routes).
Contrast (computed): muted #a7a39a on ink 7.83:1, on surface 7.39:1, accent #f26b3a on ink 6.51:1, paper 17.14:1 — all pass WCAG AA for normal text. focus-visible outline exists globally; prefers-reduced-motion block exists.

Confirmed weaknesses (designer review + code):
1. Hero: name/role/location lockup floats (Portfolio 2026 right-aligned orphan); identity duplicated with header wordmark; italic serif "intelligence." reads as script at small sizes; terminal competes equally with hero copy; secondary links (About/Resume) visually equal to outline button.
2. Metadata scale: 168 uses of 10-12px mono labels; 11px acceptable for labels but dt/labels at 11px uppercase tracking tight on mobile; placeholder muted/80 (~5.2:1) marginal for 15px input text.
3. Projects explorer: count floats detached from controls; filter chips ragged last row (single ACADEMIC chip); search/sort labels detached.
4. Credentials: redundant category labels (chips + in-card badges); card text small; image aspect varies by certificate (accepted: real certificates landscape/portrait mix — keep authentic proportions, unify card chrome instead).
5. GitHub mobile: stat labels all equal weight; helper microcopy tiny; divider abrupt; freshness footer cramped.
6. Case studies/projects cards: generally strong; thumbnail aspect follows source media (authentic) — preserve; focus-within already highlights media. Improvement targets: consistent media frame height on explorer cards, clearer status, stronger intro separation.
7. Footer/header: consistent; touch targets min-h-11 already; keep.

Non-issues (do not churn): dark editorial system, ember accent, serif/mono pairing, authentic imagery, terminal feature.

## Changes applied (5C)
1. Hero (components/sections/hero.tsx): removed floating right-aligned lockup; single left-aligned identity line "Computing student at President University · Portfolio 2026 · Bekasi"; both headline words now ember italic for consistent emphasis; CTAs unchanged (Explore primary, Resume preserved).
2. Explorers (project/credential/github): placeholder text upgraded muted/80 -> muted (7.4:1 on surface) for readable input hints.
3. Project explorer: result count grouped under its own "Showing" label aligned with Search/Sort controls and emphasized in paper color; live-region semantics preserved.
4. Preserved deliberately: authentic media aspects, certificate proportions, terminal feature, dark Field Notes tokens, focus-visible outline, reduced-motion handling, all routes/content. No new dependencies, no new client JS.

## Resource report
- Memory gate sampled ~65-68% used throughout; 85% pause never triggered.
- Browsers: 1 harness-owned Edge per batch (baseline capture, final capture) + Lighthouse short-lived Edge per run, sequential; verified "clean after capture/final" with zero msedge processes after each batch.
- Servers: preserved preview :3100 only (restarted twice to pick up new builds; still running). No fallback servers.
- Remaining portfolio processes: preview :3100 only.
