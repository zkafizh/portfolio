# Phase 5D optimization + privacy report

## Authenticity manifest (sources)
- Cinematic poster/video: extracted/encoded from `cinematic-code-lyrics/previews/preview.mp4` (repo render). Video muted (audio stripped; original bed was synthesised). Brightness +0.10 applied only to video/poster for legibility; identity preserved.
- Motion poster/video: from `motion-graphics-agent-skill/assets/demo/hello-reel.mp4` (MIT demo). Muted, user-initiated.
- Survive lobby hero: `Survive the Random Chaos/build/41-review/lobby.jpg` (gameplay render, no Studio debug UI). Barcode Studio shot moved to gallery.
- PPM admin/mobile: `printing-service-system/screenshots/21_admin_dashboard.png`, `29_responsive_mobile.png` (running-app captures, demo data; vision audit: no emails/tokens/paths).
- AI Workspace diagram: hand-built SVG from verified manifests (49 skills / 4 MCP / 3-35 plugins). Labelled diagram, no paths/credentials/IDs.
- Campus Canteen / Coin Collector / Gas Leak: existing media kept; no authentic new assets located (source screenshots unavailable / project dir not found / no captures exist). No fakes created.

## Sizes (new public assets)
- cinematic-preview.mp4 965,552B (16s, muted, poster) vs source preview 2,480,903B — preload=none, no initial download.
- motion-hello-reel.mp4 416,982B (6s, muted) vs source 759,217B.
- cinematic-poster.webp 11,046B; motion-poster.webp 20,624B; survive-lobby.webp 39,154B; ppm-admin.webp 35,856B; ppm-mobile.webp 23,774B; ai-workspace-architecture.svg 3,733B.
- SEO/OG now uses lobby/poster/diagram images automatically via media fields.

## Privacy audit
- PPM admin shot: demo stats only (Customers 4, Orders 5...), empty queue rows; no personal data.
- Survive lobby: in-game scene only; chat hint text is client UI, no accounts.
- Videos: muted; no copyrighted audio published.
- Diagram: generic component names only.

## Performance (Lighthouse medians, 3 runs, local)
- Cinematic mobile: P100 A100 BP100 SEO69* LCP1.13s CLS0 TBT33ms
- Survive mobile: P100 A100 BP100 SEO69* LCP1.21s CLS0 TBT59ms
*SEO locally reflects intended noindex env gate (see 5C evidence). Vs 5C home/projects medians (P99-100, CLS0): no regression; videos lazy (preload=none) so initial weight unchanged.

## Responsive/accessibility
- Overflow checked at 320/390/768/1024/1440 on home + cinematic + PPM: all true (no overflow).
- Videos: native controls, keyboard accessible, poster + aria-label; reduced-motion: no autoplay/animation added.
- Full-page captures: docs/evidence/phase-5d/fullpage/ (desktop+mobile, 6 routes).

## Resources
- Memory gate 58.6% at start; sequential ffmpeg encodes (2 short clips) + one harness Edge batch + sequential Lighthouse; verified no msedge remains. Preview :3100 preserved.
