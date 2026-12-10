# Phase 5D media inventory (authenticity audit)

Baseline commit 1cad5ec. Originals inspected read-only; nothing modified.

| Project | Current portfolio media | Authentic originals located | Verdict / plan |
|---|---|---|---|
| Cinematic Code Lyrics | cinematic.webp 540x960 6.8KB (dark frame); gallery cinematic-frame.webp 540x960 | Repo `Documents/AI-Workspace/projects/cinematic-code-lyrics`: previews/preview.mp4 2.48MB 540x960 16s (aac), renders/final.mp4 9.7MB 1080x1920 16s | Extract brighter representative frames from preview.mp4; add muted user-initiated preview (poster = extracted frame). Audio: synthesised bed per case note — keep muted by default, no autoplay. |
| Motion Graphics Agent Skill | motion.webp 720x1280; gallery before-after + demo frames | `Documents/Buat AI/motion-graphics-agent-skill`: assets/demo/hello-reel.mp4 759KB 1080x1920 6.1s; assets/img/*.jpg frames | Add hello-reel as user-initiated muted preview; refresh poster from verified frames. |
| Survive the Random Chaos | survive-barcode.webp 1362x756 (Studio test); gallery soup/duck/receipt | `Documents/RobloxProjects/Survive the Random Chaos`: docs/screenshots/ 49 PNGs (core-*, phase31-live-*, phase3-*); build/41-review/*.jpg gameplay renders (lobby, overview, checkout...) | Promote lobby/overview gameplay render as hero (actual output, not Studio debug); keep barcode as gallery evidence. No publishing/modifying game. |
| PPM Printing Service | ppm.webp + gallery order/payment/queue (1200px) | `.../printing-service-system/screenshots/` 31 PNGs incl. 21_admin_dashboard, 25_reports, 29_responsive_mobile | Add admin dashboard + responsive mobile shots to gallery (authentic captures). Sanitized demo data already. No relaunch needed. |
| Campus Canteen | canteen.webp 900x1600 + gallery cart/orders | No canteen source found under AndroidStudioProjects (finalmad26/Assignment* unrelated labels; no kantin/canteen code hits). Existing screenshots are verified app captures. | Keep existing media; limitation recorded. No emulator launch (cost + no source). |
| AI Agent Workspace | NONE (no media field) | Docs in AI-Workspace (Shared-Skills/MCP manifests sampled). No screenshots exist. | Create architecture diagram from verified docs (labelled diagram, not screenshot). Remove private paths/IDs. |
| Coin Collector | coin-final.webp 1280x720 + gallery coin-win | Project dir not located (only Temp autosave .blends in AppData). Existing renders are authentic UPBGE output. | Keep existing; limitation recorded. |
| Gas Leak Alert | NONE | `Documents/gas-leak/` source exists; no screenshots/video found. | No fake media. Optionally diagram? Keep media-less with honest note; diagram only if data flow verified from backend code — defer, report limitation. |

Privacy: PPM screenshots use demo data (31 captures packaged for report). Survive screenshots are local Studio captures (no user accounts visible expected — spot-checked). Videos: cinematic preview audio is synthesised bed (per case-study note); motion hello-reel — prefer muted playback regardless.
