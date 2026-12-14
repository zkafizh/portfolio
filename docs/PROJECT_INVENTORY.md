# Project Inventory — Phase 1

Verified on 2026-12-09. Public repository metadata comes from the GitHub API; local evidence comes from source trees, READMEs, test logs, and captured assets. Private repository identifiers and URLs are withheld from this document because it will live in a public repository.

## 1. GitHub account inventory

Account: `zkafizh`  
Public repositories: 5  
Owned private repositories: 2  
Accessible collaborator/organization repositories: 0  
Public pull requests authored: 0  
Public issues authored: 0  
Total stars across owned repositories: 1  
Profile bio/name/location: empty (`name: "zkafizh"`, no bio, no blog)

| Repository | Visibility | Type | Language | Status | Stars / forks | Last push | Showcase? |
|---|---|---|---|---|---|---|---|
| [`cinematic-code-lyrics`](https://github.com/zkafizh/cinematic-code-lyrics) | Public | Original | JavaScript / TypeScript / Python | v1.0.0 released; active | 0 / 0 | 2026-12-08 | **Yes — featured** |
| [`motion-graphics-agent-skill`](https://github.com/zkafizh/motion-graphics-agent-skill) | Public | Original | TypeScript / Python | Active; no release tag | 1 / 0 | 2026-12-05 | **Yes — featured** |
| [`portfolio`](https://github.com/zkafizh/portfolio) | Public | Original | HTML | Live; single-page V1 | 0 / 0 | 2026-12-07 | Meta project / source link |
| [`StudentApp`](https://github.com/zkafizh/StudentApp) | Public | Original | Java | Small Android exercise | 0 / 0 | 2026-10-27 | No — academic exercise |
| [`FinSpace`](https://github.com/zkafizh/FinSpace) | Public | Original | — | Empty repository | 0 / 0 | 2026-04-04 | No — exclude |
| [`CanteenApp`](https://github.com/zkafizh/CanteenApp) | Public | Original | Java | Complete course prototype | 0 / 0 | 2026-12-08 | Yes — featured with repository link |
| Private motion pipeline repository | Private | Original | Python | Active private pipeline | — | 2026-12-03 | No — private/client-style work |

### Notes

- No public open-source contributions were verified. Do not claim "open-source contributor" on the site.
- `FinSpace` is empty and must not be presented as a project.
- `StudentApp` is a small two-source-file Android/SQLite CRUD exercise. It is real but too thin for a featured slot.
- The Canteen repository is now public and linked from the project entry; the public report PDF is included in the repository.
- The private motion pipeline repository has no public media or repository link. It can only be described generically, with owner approval, or omitted.

## 2. Local project inventory

Status legend: **Verified** = source and/or runtime evidence inspected; **Partial** = artifacts exist but a required piece is missing; **Claimed** = prose only; **Exclude** = not original, empty, or unrelated.

| Project | Type / status | Stack | Verified evidence | Gaps | Recommendation |
|---|---|---|---|---|---|
| **Survive the Random Chaos** (`Aisle Nine`) | Personal game; playable private prototype, Phase 4 internal | Luau, Roblox Studio, Rojo 7.7.1, Blender art, PowerShell test harness | 29 Luau source files; 11 test files; two-wave round loop; three disasters; Price Check; server-authoritative progression; 8-client Studio pass; 30-round soak; 68 colliders / 16 spawns | No remote; not publicly released; physical mobile, 5-new-player and 16-player gates open; no public gameplay video | **Featured #1** after a public repo/build or approved gameplay capture |
| **Cinematic Code Lyrics** | Personal creative-coding / AI tool; v1.0.0 | Remotion 4.0.549, React 19, TypeScript, Shiki, FFmpeg, Python tooling | Public MIT repo; 16 s 540×960 preview; tests; release v1.0.0; agent skill + implementation | No hosted demo; preview is vertical and 2.4 MiB; no stills in repo | **Featured #2**; extract a poster frame and link the repo |
| **Motion Graphics Agent Skill** | Personal AI/motion system; active | Remotion components, TypeScript, Python QA, FFmpeg | Public MIT repo; 6.1 s 1080×1920 demo; before/after stills; 14 reference chapters; automated QA scripts | No release tag; no hosted demo; 52 s reference film audio is not redistributed | **Featured #3**; use `before-after.jpg` and a muted demo clip/poster |
| **PPM Printing Service System** | Academic team project; complete | PHP 8.2, MySQL/MariaDB, PDO, vanilla JS, XAMPP | 77 PHP files / 6,253 lines; 31 screenshots at 1440×900; 47 functional + 19 guardrail checks; 34 routes; complete use-case traceability | No public repo; no live demo; team of 2 with no documented split; simulated payments | **Featured #4** after repo/demo approval; otherwise a strong case study with screenshots |
| **Campus Canteen App** | Academic team project; complete prototype | Java 17, Android SDK 37, SQLite, Material Components, Gradle 9.6 | 21 Java files; 9 activities; 9 screenshots at 1080×2400; 6.6 MB debug APK; PBKDF2 migration; transactional checkout | Private repo; no public APK release; team of 3 with no documented split; local-only data | **Featured #5** or All Projects; requires publication approval |
| **3D Coin Collector** | Academic Blender/UPBGE project; in progress | Blender 5.0.1, UPBGE 0.50, Python audit scripts | `Charactercoinv2.blend`, `Mapcoin.blend`; 367 objects; 51 coins; 250-frame map; rigged Robot with `Idle` action; 4 sounds; diagnostic renders | No executable; no filled design report; no clean gameplay screenshots; no README | **Currently Building**, not featured yet |
| **Gas Leak Alert / GasGuard** | Personal IoT prototype; partial | Kotlin Android, Jetpack Compose, Node/Express, Socket.IO, sql.js; Flutter and Next.js design mockups | Kotlin app with notification channel; web dashboard; backend with simulated PPM phases; design screenshots | No ESP32 firmware; no MQ-6 hardware capture; sensor values are simulated; no report; no public repo | All Projects / IoT prototype only after labeling simulation honestly |
| **AI Agent Workspace** | Personal systems/tooling; active internal | OMP, DSH, Obsidian, MCP, shared skills, backup/recovery | 49 tracked shared skills; 4 MCP servers; 3 OMP plugins; 35 DSH plugins; manifests dated 2026-12-08; recovery and session-bridge docs | Not a standalone app; no public repo; no UI; no sanitized case-study assets | Do not feature as a product; optional "systems" case study after a public-safe write-up |
| **NOAH — Cinematic Lyrics** | Personal creative-coding film; complete private | Remotion, React, TypeScript, Shiki, FFmpeg, Whisper analysis | 50 s 9:16 master; detailed QA reports; screenshots and audio analysis | Uses a third-party song/reference video; cannot publish the media without rights | Private case study only; publish the sanitized `cinematic-code-lyrics` instead |
| **QR Flow** | Claimed prototype | Unknown | Only portfolio prose and a limitations note | No source, repo, screenshots, demo, or dates | **Exclude** until evidence is supplied |
| **StudentApp** | Academic Android exercise | Java, SQLite | Public repo; add/edit/delete/list student records | No README, screenshots, or depth | All Projects "Academic" at most |
| **Private motion pipeline** | Private production pipeline | Python, GitHub Actions, FFmpeg | Private repo and local outputs | No public media or permission | Omit from public site unless approved |
| **Portfolio V1** | Personal website | HTML, CSS, vanilla JS | Public repo; Vercel + GitHub Pages live | Single page; content issues documented in `AUDIT.md` | Replace with V2; keep as source/meta project if useful |
| **PRESU / old portfolio clones** | Duplicate | HTML | Same repository at an earlier commit | Not a separate project | Exclude |
| **Survive The Random Disaster** | Scaffold | Rojo | `default.project.json`, empty Git history | No commits, no game | Exclude/archive |
| **Sospro / Antigravity repos** | Third-party ownership | — | Git remote points to `Hamzahhar/Sospro-Project`; author is not Azka | Not original work | Exclude |

## 3. Recommended featured set

A five-project editorial set gives range without turning the homepage into a card wall. Order is intentional: strongest engineering first, then creative/AI, then full-stack web, then mobile.

| Order | Project | Why it earns the slot | Public proof available now? |
|---:|---|---|---|
| 1 | **Survive the Random Chaos** | Deepest systems work: authoritative multiplayer loop, disaster state machine, persistence, tests, 8-client Studio evidence | No public link yet; screenshots and gameplay evidence exist |
| 2 | **Cinematic Code Lyrics** | Distinctive creative-technical idea; public MIT repo, release, preview video, tests | Yes |
| 3 | **Motion Graphics Agent Skill** | AI-agent tooling with real Remotion components and automated QA; public repo and visual proof | Yes |
| 4 | **PPM Printing Service System** | Full-stack CRUD, auth, payments, uploads, reports, 31 screenshots, traceability | Screenshots; no public repo/demo |
| 5 | **Campus Canteen App** | Native Android, SQLite, security migration, real APK and screen set | Private repo; screenshots/APK local |

**If only four slots are approved:** move Campus Canteen to All Projects and keep the first four.  
**If a public-only homepage is required:** use Cinematic, Motion Graphics, StudentApp, and Portfolio V1 until Survive/PPM/Canteen are publishable. That set is weaker; publishing selected private work is the better outcome.

## 4. All Projects categories

| Category | Verified candidates |
|---|---|
| Web Development | PPM Printing Service System; Portfolio V1/V2 |
| Mobile Development | Campus Canteen App; GasGuard Android app; StudentApp |
| AI & Automation | Cinematic Code Lyrics; Motion Graphics Agent Skill; AI Agent Workspace |
| Game Development | Survive the Random Chaos; 3D Coin Collector |
| Creative Coding | Cinematic Code Lyrics; Motion Graphics Agent Skill; NOAH (private) |
| IoT | Gas Leak Alert / GasGuard (prototype; simulated sensor) |
| Academic Projects | PPM Printing Service; Campus Canteen; 3D Coin Collector; StudentApp |
| Open Source | None verified; do not create this filter until there is a real contribution |

## 5. Missing assets and information

| Needed | For | Current state | Action |
|---|---|---|---|
| Public repository or playable link | Survive the Random Chaos | Local Git only; private staging place | Owner decides: publish repo, publish a Roblox experience, or approve a recorded gameplay video |
| Clean gameplay stills/video | Survive | Many diagnostic screenshots and contact sheets; no curated 16:9 hero | Capture 3–5 intentional frames at 1920×1080; avoid HUD clutter |
| Public repo/demo | PPM Printing Service | Local only; XAMPP install | Publish repo with `.env` excluded or record a 60–90 s demo |
| Public repo/APK | Campus Canteen | Private repo; debug APK | Publish repo or a signed APK/release page |
| Project posters | All featured | Only Cinematic/Motion have usable stills | Export posters from real footage; no placeholders |
| Final build + report | 3D Coin Collector | `.blend` files, audit renders, blank assignment template | Finish packaging/report; capture clean gameplay; otherwise keep in Currently Building |
| Hardware proof | Gas Leak Alert | Simulated telemetry; no firmware | Add ESP32 sketch, wiring photo, serial log, or relabel as simulation |
| Source/screens | QR Flow | None found | Supply prototype files or remove the project |
| CV PDF | Hero/contact | None found | Create a one-page PDF; link it only if approved |
| OG image | SEO/social | None | Generate a real 1200×630 image from site typography and project still |
| Favicon | Browser/SEO | 404 | Add SVG/ICO set |
| Contribution statements | Canteen, PPM | Team names only | One sentence per project: what Azka built vs teammates |
| Contact preference | Contact | Phone currently public | Confirm removal or keep; email/LinkedIn are enough |
| GitHub profile README | Profile | No bio/name | Add a short bio and pinned repositories |

## 6. Phase 2 implementation status

- The five recommended projects are implemented on the homepage in the approved order.
- Cinematic Code Lyrics and Motion Graphics Agent Skill expose public repository links.
- Survive the Random Chaos, PPM Printing Service, and Campus Canteen are rendered as private/local builds without links.
- AI Agent Workspace is included as a sanitized systems case study with three manifest metrics.
- 3D Coin Collector is in Currently Building.
- Gas Leak Alert has a content record only; it is not featured and is explicitly labelled a simulated prototype.
- QR Flow, FinSpace, private client-style motion work, and NOAH’s copyrighted media are excluded.
- No private repository names or URLs appear in rendered HTML.
- Phase 2.1 corrected all project dates to verified 2026 ranges (Survive: 2026-12-03 to 2026-12-05; Canteen: 2026-11-29 to 2026-12-08; PPM/Cinematic/Motion: 2026).
- The Survive preview now uses the Barcode Sweep capture; its old alt/caption mismatch was removed.
- Evidence and publication notes are in per-project case-study disclosures rather than the main card.

## 7. Accuracy rules for V2 content

1. A project is "Featured" only if it has a truthful status, at least one real visual, and a verifiable artifact or a clearly labeled private case study.
2. Never describe simulated sensor data as hardware telemetry.
3. Never call an event/leadership role a software project.
4. Never claim a team project as solo work. Use "Team project — [role]" and state the split when known.
5. Never publish private repository URLs, client media, or third-party song/film assets without permission.
6. Every number on the site must have a source in `content/` or in a linked artifact.

## 8. Phase 3 implementation status (2026-12-09)

- All eight projects have detail pages (`/projects/[slug]`) with evidence-based case studies; Coin Collector was corrected to the final 10-coin/120-second scope (195 in-engine assertions) during Phase 3B.
- Credentials: 12 records in `content/credentials.ts` with sanitized derivatives in `public/credentials/` (see `docs/CREDENTIALS_INVENTORY.md`). SUHU is preparation training, Linuxhackingid is webinar attendance, and IMPHNEN is membership only.
- Counts (projects 8, featured 5, credentials 12, featured 6) are derived from typed content, not hardcoded.
- Open evidence gaps unchanged: Survive public build/video and device gates; PPM/Canteen public repos and contribution splits; Gas Leak hardware/tests; AI Workspace UI.
