import type { ProjectCaseStudy } from "./types";

export const caseStudies: Record<string, ProjectCaseStudy> = {
  "obsidian-agent-bridge": {
    lede:
      "A portable, open-source toolkit that gives AI coding agents one shared Markdown workspace with reviewed checkpoints instead of copied conversation logs.",
    objectives: [
      "Let agents share project memory, a skill index, and MCP configuration without opening each other's native session stores.",
      "Keep credentials, raw transcripts, and native configs out of the shared vault by construction.",
      "Make installation, handover, and recovery explicit, reviewed, and reversible.",
    ],
    features: [
      "Session Bridge with save / list / resume / export behind an explicit review gate, secret-pattern rejection, and immutable checkpoint files.",
      "Index-first memory convention so agents read one note instead of loading the whole vault.",
      "Generated one-line-per-skill index; skill bodies load on demand from a single canonical root.",
      "Credential-free MCP registry templates with separate per-agent transports.",
      "Plan-first installer (read-only preview, hash-verified backups, ownership manifest, rollback) and a transactional uninstaller.",
      "Allowlist-driven release export with a redacting scanner so private files cannot ship by accident.",
    ],
    architecture: {
      summary:
        "Each agent keeps its own native sessions and configuration. Handover happens as reviewed checkpoint JSON through a shared Obsidian-compatible vault; ordinary commands — never background services — do the rest.",
      steps: [
        "Agent A (native session)",
        "Reviewed checkpoint JSON",
        "Shared vault (Markdown)",
        "Agent B resumes explicitly",
        "Installer · backup · validator",
      ],
      notes: [
        "Nothing runs in the background: no hooks, daemons, watchers, or databases.",
        "Checkpoints are untrusted input; the receiving agent confirms project and working directory before acting.",
      ],
    },
    challenges: [
      {
        title: "Filesystem containment",
        problem:
          "Journals, ownership manifests, and snapshots are metadata that could name paths outside the workspace if taken at face value.",
        resolution:
          "Every metadata path is relative and resolved against caller-authorized roots; absolute paths, dot segments, and junctions are rejected before any write.",
      },
      {
        title: "Journaled recovery",
        problem:
          "An interrupted replace could leave a missing or half-updated configuration file.",
        resolution:
          "A fsynced transaction journal plus a retained rollback copy lets the next run complete or undo the change; previews never mutate.",
      },
      {
        title: "Concurrent operations",
        problem:
          "Install, uninstall, and backup racing each other could corrupt managed files.",
        resolution:
          "One canonical vault-scoped lock serializes all three, with stale-lock takeover only after an exclusive-open proof.",
      },
      {
        title: "Safe publication boundary",
        problem:
          "Internal reports and personal data live next to release files in development.",
        resolution:
          "An explicit allowlist defines the release; an export tool proves the published set matches it and a scanner re-checks the result.",
      },
      {
        title: "Windows short paths",
        problem:
          "CI runners reference temp directories through 8.3 aliases, which broke a strict path-equality check.",
        resolution:
          "Containment compares canonical forms on both sides while absolute-drive, traversal, and reparse checks stay enforced per component.",
      },
      {
        title: "Cross-version CI",
        problem:
          "PowerShell 5.1 and 7, plus three Python minors, behave differently in edge cases.",
        resolution:
          "Five Windows CI jobs run the suite and fixtures on every push; an exact test-inventory guard fails the build if a test disappears.",
      },
    ],
    testing: [
      {
        label: "Full suite",
        result:
          "101 tests collected; 99 passed with 2 host-capability skips locally (Python 3.12, Windows).",
      },
      {
        label: "Remote CI",
        result:
          "Five Windows jobs green on the release commit: Python 3.10, 3.12, 3.13 and PowerShell 5.1, 7 — github.com/zkafizh/obsidian-agent-bridge/actions/runs/48647415169",
      },
      {
        label: "Review process",
        result:
          "Independent AI-assisted security review with iterative remediation before release; findings tracked to closure. Not a human-led security certification.",
      },
    ],
    limitations: [
      "Windows-first: Linux and macOS are untested.",
      "Checkpoint handovers are reviewed and explicit, not automatic native session synchronization.",
      "Checkpoint IDs do not authenticate content; directory permissions and human review are the control.",
      "No GUI, daemon, or Obsidian plugin — plain files and ordinary commands only.",
    ],
    gallery: [
      {
        kind: "video",
        src: "/media/oab-review-cut-v31-primary.mp4",
        poster: "/media/oab-launch-poster.jpg",
        alt: "The Review Cut launch film: two AI agents pass a reviewed checkpoint through a shared local vault as a synthetic Python task moves from one agent to the other",
        width: 1920,
        height: 1080,
        aspect: "16 / 9",
        caption:
          "The Review Cut · 38 s · reviewed checkpoint handover, not session sync",
      },
      {
        src: "/images/obsidian-agent-bridge.svg",
        alt: "Architecture diagram: two AI agents connect through reviewed checkpoints to a shared Obsidian vault holding the memory index, session bridge, skill index, and MCP registry, with installer, backup, and validator tools alongside",
        width: 1200,
        height: 675,
        aspect: "16 / 9",
        caption: "Shared vault and reviewed checkpoint handover",
      },
    ],
  },
  "survive-the-random-chaos": {
    lede:
      "A two-wave Roblox survival prototype where three readable disasters, a locked roster, and server-owned verdicts decide who reaches the receipt.",
    objectives: [
      "Make Soup Flood, Duck Delivery, and Barcode Sweep readable at floor and shelf height without relying on color alone.",
      "Lock a fair two-wave round: late joiners watch from the lobby, survivors keep their position, and a wipe skips unused waves.",
      "Keep progression server-authoritative and cosmetic-only; no purchase changes survival.",
      "Prove the loop with automated Studio multiplayer, lifecycle, and settlement tests before any public release.",
    ],
    features: [
      "Two waves with an 8-second intermission, 5-second countdown, 8-second active window, and 5-second results.",
      "Three disasters with authored warning markers, safe routes, and exact impact geometry.",
      "Price Check bonus for a wave-two sticker; shared wins remain possible without it.",
      "Server-built supermarket arena with 68 colliders and 16 spawn pads; no baseplate or HTTP service.",
      "Locker with coin- and XP-gated borders and titles, plus a per-round receipt.",
    ],
    architecture: {
      summary:
        "One server script owns the phase, roster, deadlines, and hazard verdict. Pure rules and event modules decide transitions and geometry; clients only render state.",
      steps: [
        "Waiting",
        "Intermission 8 s",
        "Countdown 5 s",
        "Active — wave 1",
        "Countdown / wave 2",
        "Results 5 s",
      ],
      notes: [
        "RoundRules holds pure transition and population logic; EventDirector and DisasterBag seed event order independently of layout.",
        "Hazard predicates resolve at one deadline tick. There are no touch handlers or delayed damage coroutines.",
        "ReplicatedStorage.RoundState attributes are display outputs. ProfileCommand accepts only Sync, Buy, or Equip after server validation.",
      ],
    },
    challenges: [
      {
        title: "Exactly-once settlement",
        problem:
          "A receipt can be acknowledged twice, a client can reconnect mid-round, and a writer can roll back while a newer round is pending.",
        resolution:
          "The server counts the delta between consecutive acknowledged wallets, fences writes per round, and gives duplicate acknowledgements zero credit.",
      },
      {
        title: "Hazard verdicts match the paint",
        problem:
          "Soup that eliminates on touch, a scanner that kills on contact, or a duck circle that does not match its marker would all feel unfair.",
        resolution:
          "Soup checks the crest height at the deadline, Barcode checks the marked lane at impact, and Duck checks the marked X/Z footprint. Paired snapshots compare geometry.",
      },
      {
        title: "Cleanup between waves",
        problem:
          "A hazard coroutine, touch handler, or GUI left alive could affect the next wave or the results screen.",
        resolution:
          "Every event parents temporary parts under one disaster scope and destroys it before the next warning. A 30-round soak exercises recurring cleanup.",
      },
      {
        title: "Roster fairness",
        problem:
          "A late join or a character reset could add an entrant after the warning and change the round.",
        resolution:
          "The roster locks at wave one's warning. Late joiners stay in the lobby, and a replaced character is not readmitted.",
      },
    ],
    testing: [
      {
        label: "Luau, rules, and profile mocks",
        result:
          "155 gameplay/forecast, 126 progression, 24 command-admission, 23 routing, and 18 receipt assertions passed, plus 15 injected transactional scenarios.",
      },
      {
        label: "30-round Studio soak",
        result:
          "Passed in 13:46 with five smoke scenarios and 25 mixed cleanup, reset, late-join, and empty-server rounds.",
      },
      {
        label: "Eight-client Studio pass",
        result:
          "Passed with eight distinct pads; six survivors in a Barcode round, two Price Check awards, and a clean restart.",
      },
      {
        label: "Two-client progression",
        result:
          "Passed on the Studio memory backend: debit, duplicate rejection, equip, and wallet isolation.",
      },
      {
        label: "HUD viewport checks",
        result:
          "Text fit passed at virtual 320×568 portrait and 568×320 landscape. This was not a physical-phone test.",
      },
    ],
    limitations: [
      "Not publicly released. No repository, playable link, or gameplay video is published.",
      "Physical mobile, five-new-player comprehension, and 16-player staging remain open release gates.",
      "Standard Roblox movement is client-network-owned; server bounds are not a comprehensive movement anti-cheat.",
      "Eight clients were simulated on one workstation, not eight human testers.",
    ],
    gallery: [
      {
        src: "/images/case-studies/survive-soup.webp",
        alt: "Soup Flood warning inside the supermarket arena during an automated Studio round",
        width: 1200,
        height: 666,
        aspect: "1200 / 666",
        caption: "Soup Flood · automated Studio client",
      },
      {
        src: "/images/case-studies/survive-duck.webp",
        alt: "Duck Delivery warning with marked landing circles during an automated Studio round",
        width: 1200,
        height: 666,
        aspect: "1200 / 666",
        caption: "Duck Delivery · automated Studio client",
      },
      {
        src: "/images/case-studies/survive-receipt.webp",
        alt: "Winner receipt showing cleared waves, coins, and XP",
        width: 1200,
        height: 666,
        aspect: "1200 / 666",
        caption: "Winner receipt · automated Studio client",
      },
      {
        src: "/images/survive-barcode.webp",
        alt: "Aisle Nine checkout floor during a Barcode Sweep, with a closed lane and a SAFE OPEN lane marked",
        width: 1362,
        height: 756,
        aspect: "16 / 9",
        caption: "Barcode Sweep · isolated Studio test",
      },
    ],
  },

  "cinematic-code-lyrics": {
    lede:
      "A config-driven Remotion pipeline that turns a song and a source file into a lyric video typed inside a moving code editor.",
    objectives: [
      "Keep lyrics verbatim by turning them into code identifiers instead of overlaying text.",
      "Generate realistic typing, camera moves, and focus from one timeline rather than hand-animated scenes.",
      "Make the same system reusable by an agent or a human through config and JSON, not animation-code edits.",
      "Render preview-first, inspect real frames, then verify the final file before delivery.",
    ],
    features: [
      "Shiki tokenization at build time; syntax colors are grammar output, not painted spans.",
      "Character timing from word timings, with a caret positioned from the measured glyph advance.",
      "Generated shot list with spline interpolation, holds on long notes, caret-following spring, and parallax planes.",
      "Defocus rack, mirrored glass reflection, restrained bloom, grain, and a time-varying grade.",
      "Editor affordances: autocomplete, diagnostic squiggle, unreachable-code hint, console prompt, and failure panel.",
      "Preview, frame-range benchmark, final render, and an ffprobe/decode/sync verifier.",
    ],
    architecture: {
      summary:
        "A build step validates config and timeline, cuts audio, tokenizes the document, and writes generated schedules. Remotion reads only generated data.",
      steps: [
        "config.json + timeline.json",
        "Validate + FFmpeg audio cut",
        "Shiki tokenize",
        "Generated typing and camera",
        "Remotion preview",
        "Verify + final",
      ],
      notes: [
        "The measured glyph advance lives in src/generated/font.json; caret, squiggle, inline pill, and camera follow share that unit.",
        "One timeline clock drives typing, camera, and editor events so a re-cut song does not require scene-by-scene retiming.",
      ],
    },
    challenges: [
      {
        title: "Caret drifted behind the text",
        problem:
          "The caret used a 46.2 px design-grid advance while the resolved font advanced at 49.219 px, leaving it up to 2.4 characters behind.",
        resolution:
          "Measure the real glyph advance, store it in generated font data, and use it for caret, squiggle, pill, and camera follow.",
      },
      {
        title: "Prefilled lines rendered empty",
        problem:
          "A schedule entry with no spans returned zero visible characters, blanking lines that should start fully written.",
        resolution:
          "Treat an empty span list as fully written and add a regression test for prefilled lines.",
      },
      {
        title: "Caret left the frame",
        problem:
          "Fast typing could outrun both the spring and the authored camera keys, pushing the caret outside the safe area.",
        resolution:
          "Clamp horizontal camera position while tracking; measured coverage rose from 88% to 100% of every sung word.",
      },
      {
        title: "Timeline gaps",
        problem:
          "Overlapping segments and an end before the start were accepted until late in the build.",
        resolution:
          "Reject both cases with the offending line number during validation.",
      },
    ],
    testing: [
      {
        label: "Automated suite",
        result:
          "npm test: 19/19 passed, covering caret metrics, monotonic typing, prefilled lines, frame clamping, config, lyric alignment, and shot generation.",
      },
      {
        label: "Preview render",
        result:
          "480 frames at 540×960 and 30 fps rendered in 55 seconds on the development laptop.",
      },
      {
        label: "Final sample",
        result:
          "120 frames at 1080×1920 and 60 fps rendered at 189 ms/frame (22.7 seconds).",
      },
      {
        label: "Output verifier",
        result:
          "ffprobe, decode, sync, and native-render checks run against the encoded master.",
      },
      {
        label: "Public release",
        result:
          "v1.0.0 is tagged and published under the MIT license; the demo ships original text and a synthesised audio bed.",
      },
    ],
    limitations: [
      "Remotion is not MIT-licensed; the repository documents that boundary.",
      "Only Windows 11, Node 26, and the recorded toolchain were tested.",
      "A roughly 0.2-second transient can leave the caret outside the frame during a line-wrap pan; the sung word stays framed.",
      "The demo audio is a synthesised pad, not a licensed song.",
    ],
    gallery: [
      {
        kind: "video",
        src: "/media/cinematic-preview.mp4",
        poster: "/images/cinematic-poster.webp",
        alt: "Cinematic Code Lyrics 16-second preview: lyrics typed as code in a moving editor camera (muted)",
        width: 540,
        height: 960,
        aspect: "9 / 16",
        caption: "16s preview · muted · rendered from repository",
      },
      {
        src: "/images/case-studies/cinematic-frame.webp",
        alt: "Later frame from the Cinematic Code Lyrics preview showing typed code and the mint caret",
        width: 540,
        height: 960,
        aspect: "9 / 16",
        caption: "Preview frame at 00:08 · 540×960",
      },
    ],
  },

  "motion-graphics-agent-skill": {
    lede:
      "A production-minded motion system for agents: one timeline, full-canvas scenes, working Remotion components, and QA gates that read encoded frames.",
    objectives: [
      "Replace dashboard-like AI video with full-canvas illustrated scenes that bleed to every edge.",
      "Make a generated timeline the single clock for scenes, word cues, beats, and captions.",
      "Ship re-usable Remotion components and a runnable demo, not a prompt pack.",
      "Gate delivery with composition coverage, loudness, black-frame, and fast-start checks.",
    ],
    features: [
      "Five-layer depth language, seamless ridge generator, and a camera that can pan without a seam.",
      "Distance-driven walk cycle with weight cues and an amp channel so poses do not snap.",
      "Kinetic typography with mask reveals, measured caption pills, and one display idea per beat.",
      "Voice-over-first timing from a generated timeline.json; no scene hardcodes a duration.",
      "Music-bed synthesiser plus a −16 LUFS mix target and true-peak check.",
      "Class-based frame coverage, loudness, black-frame, fast-start, and contact-sheet tooling.",
    ],
    architecture: {
      summary:
        "A timeline drives scene, camera, type, and audio. Remotion renders the components; Python gates inspect the encoded result before delivery.",
      steps: [
        "timeline.json",
        "Scene + camera",
        "Remotion components",
        "Encoded render",
        "QA gate",
        "Delivery",
      ],
      notes: [
        "The demo is built from this repository's components only, with a different topic and palette.",
        "The QA scripts read the encoded file, not stills, so they catch real coverage and loudness failures.",
      ],
    },
    challenges: [
      {
        title: "Dashboard to film",
        problem:
          "The earlier cut floated a card inside a 1130 px art band and left the bottom of the frame empty.",
        resolution:
          "Recompose to the full canvas, keep only text inside the safe zone, and treat canvas, camera, and draw order as engine-level concepts.",
      },
      {
        title: "Foot slide",
        problem:
          "A naive walk cycle slid the planted foot by 27% between poses.",
        resolution:
          "Drive phase from distance travelled and add weight cues; measured slide dropped to 4%.",
      },
      {
        title: "Captions against faces",
        problem:
          "Eyeballed caption placement regularly touched faces and reduced legibility.",
        resolution:
          "Measure caption pills against the rendered face boxes instead of estimating placement.",
      },
      {
        title: "Audio delivery",
        problem:
          "A visually finished reel could still fail loudness, true peak, or fast-start requirements.",
        resolution:
          "Add encoded-file gates for loudness, silence, black frames, and fast-start, and verify the demo at −16.2 LUFS.",
      },
    ],
    testing: [
      {
        label: "Demo render",
        result:
          "180 frames at 1080×1920 and 30 fps; H.264 + AAC 48 kHz, fast-start.",
      },
      {
        label: "Loudness",
        result:
          "−16.2 LUFS integrated and −4.6 dBFS true peak on the encoded demo.",
      },
      {
        label: "Coverage gate",
        result:
          "check_composition.py passed on three demo frames with zero empty bottom bands.",
      },
      {
        label: "QA gate",
        result:
          "qa_render.py checks streams, loudness, silence, duration, and fast-start on the encoded file.",
      },
    ],
    limitations: [
      "No release tag or hosted demo yet; the public repository is the artifact.",
      "fframes support is a design note only; there is no implementation.",
      "The coverage gate is a heuristic: a deliberately dark but composed frame can fail it.",
      "Only Windows 11, Node 26, Remotion 4.0.548, FFmpeg 9.1, and Python 3.12 were exercised.",
    ],
    gallery: [
      {
        kind: "video",
        src: "/media/motion-hello-reel.mp4",
        poster: "/images/motion-poster.webp",
        alt: "Motion Graphics Agent Skill hello-reel demo: full-canvas vertical motion graphics (muted)",
        width: 540,
        height: 960,
        aspect: "9 / 16",
        caption: "hello-reel demo · muted · rendered from repository",
      },
      {
        src: "/images/case-studies/motion-before-after.webp",
        alt: "Before-and-after comparison between the v3 dashboard composition and the approved full-canvas film",
        width: 1080,
        height: 960,
        aspect: "9 / 8",
        caption: "v3 dashboard vs approved film · same beat",
      },
      {
        src: "/images/case-studies/motion-demo.webp",
        alt: "hello-reel demo still with a character in an illustrated night landscape",
        width: 540,
        height: 960,
        aspect: "9 / 16",
        caption: "hello-reel · demo still",
      },
    ],
  },

  "ppm-printing-service": {
    lede:
      "A locally installable PHP/MySQL printing service built from a course interface specification, with customer ordering and a complete admin operating loop.",
    objectives: [
      "Recreate the supplied use-case, class, sequence, architecture, and interface designs as a working application.",
      "Cover the full customer path from registration and upload to payment, tracking, and receipt.",
      "Give administrators customer, service, document, order, payment, stock, and report controls.",
      "Keep the build installable on stock XAMPP with no framework or Composer dependency.",
    ],
    features: [
      "Customer registration, login, profile, services, cart, document upload, and order placement.",
      "Server-side cost calculation for B/W, color, and binding, with customer-entered page counts.",
      "Simulated payment submission, admin verification or rejection, and receipt printing.",
      "Admin customer management, service maintenance, document controls, walk-in orders, and printing queue.",
      "Material stock and reports modules kept intentionally small.",
      "Transactional database setup, seeded demo accounts, and a repeatable reset script.",
    ],
    architecture: {
      summary:
        "Every request enters one front controller, resolves through a module UI and controller, then reaches PDO-backed SQL. Uploads live outside the web root.",
      steps: [
        "Browser",
        "index.php router",
        "Module ui.php",
        "Module ctrl.php",
        "Module db.php / PDO",
        "MySQL",
      ],
      notes: [
        "bootstrap.php owns session hardening, error handling, and a CSRF guard on every POST.",
        "Uploads are extension-checked, MIME-sniffed, size-limited, randomly named, stored outside the reachable path, and streamed after an ownership check.",
        "The layout follows a modular MVC-inspired path: ui → con → db, matching the supplied architecture diagram.",
      ],
    },
    challenges: [
      {
        title: "Upload before order",
        problem:
          "Customers need to attach documents before an order exists, but files must still belong to a real order later.",
        resolution:
          "Use a draft-file mechanism, then bind the uploaded records during order placement.",
      },
      {
        title: "Deleting a file already in printing",
        problem:
          "A document attached to an order already in the printing queue could still be deleted because the file lookup did not return order status.",
        resolution:
          "Return order_status from FileDb::find and block deletion once the order leaves a safe state.",
      },
      {
        title: "Payment cannot unlock printing early",
        problem:
          "Order status and payment state are separate records and can drift if either transition is unguarded.",
        resolution:
          "Guard status changes server-side and require a verified payment before an order can enter the printing queue.",
      },
      {
        title: "CSRF and role checks",
        problem:
          "A module-by-module build can easily miss a POST guard or an admin-only route.",
        resolution:
          "Centralize the CSRF guard in bootstrap.php and require customer or admin roles on every route, with per-record ownership checks.",
      },
    ],
    testing: [
      {
        label: "Route smoke test",
        result:
          "All 34 routes answered as expected (200, 302, 403, or 404) on the local XAMPP install.",
      },
      {
        label: "Functional end-to-end",
        result:
          "47/47 steps passed across two browser contexts.",
      },
      {
        label: "Guardrail checks",
        result:
          "19/19 validation, permission, and security checks passed.",
      },
      {
        label: "Defects",
        result:
          "8 defects found and fixed, including the printing-queue file deletion guard.",
      },
      {
        label: "Database",
        result:
          "The single import file was re-tested from scratch; the seed restores demo accounts and sample data.",
      },
      {
        label: "Evidence",
        result:
          "31 screenshots captured from the running application and packaged with use-case descriptions.",
      },
    ],
    limitations: [
      "Payments are simulated; no payment provider is integrated.",
      "Page counts are entered by the customer and are not measured from the uploaded file.",
      "Material stock and reports are intentionally minimal for the course scope.",
      "Team of two; the contribution split is not documented.",
      "Layout was verified in Chromium and Edge only; no public repository or live demo is published.",
    ],
    gallery: [
      {
        src: "/images/case-studies/ppm-order.webp",
        alt: "Place Order screen with service selection, upload, page count, and calculated cost",
        width: 1200,
        height: 750,
        aspect: "8 / 5",
        caption: "Place Order · customer flow",
      },
      {
        src: "/images/case-studies/ppm-payment.webp",
        alt: "Admin payment verification screen with submitted payment records",
        width: 1200,
        height: 750,
        aspect: "8 / 5",
        caption: "Verify Payment · admin flow",
      },
      {
        src: "/images/case-studies/ppm-queue.webp",
        alt: "Printing queue with order status controls",
        width: 1200,
        height: 750,
        aspect: "8 / 5",
        caption: "Process Orders · printing queue",
      },
      {
        src: "/images/case-studies/ppm-admin.webp",
        alt: "Admin dashboard with customers, orders, payments to verify, revenue, and order-status tables using demo data",
        width: 1440,
        height: 900,
        aspect: "8 / 5",
        caption: "Admin Dashboard · demo data",
      },
      {
        src: "/images/case-studies/ppm-mobile.webp",
        alt: "Responsive mobile view of the Printing Service System in a phone-width layout",
        width: 430,
        height: 900,
        aspect: "430 / 900",
        caption: "Responsive mobile layout",
      },
    ],
  },

  "campus-canteen": {
    lede:
      "A native Android canteen app with a persistent per-user cart, transactional checkout, and a SQLite schema that survives an in-place security migration.",
    objectives: [
      "Demonstrate a complete campus ordering flow without a server or external service.",
      "Cover the course requirements: eight activities, intents, six registration components, and SQLite.",
      "Keep carts isolated per account and checkout atomic.",
      "Strengthen password storage without deleting existing accounts or orders.",
    ],
    features: [
      "Eight activities from splash and login through menu, detail, cart, order history, and profile.",
      "Registration with text, password, spinner, checkbox, button, and SeekBar controls.",
      "Category-filtered menu, two-column cards, quantity limits, and live subtotals.",
      "Persistent per-user cart with duplicate protection and item removal.",
      "Transactional checkout that writes order and order items together and clears only that user's cart.",
      "PBKDF2-HMAC-SHA256 password hashing with a non-destructive database migration.",
    ],
    architecture: {
      summary:
        "Android activities call DatabaseHelper, which owns SQLite schema, migrations, cart, checkout, and password verification. SessionManager stores only the remembered login preference.",
      steps: [
        "Activity",
        "DatabaseHelper",
        "SQLite tables",
        "Cursor / model",
        "RecyclerView UI",
      ],
      notes: [
        "users, foods, orders, order_items, and cart_items are the five tables; cart_items has a unique user/food pair and a quantity check.",
        "Checkout runs one transaction and clears only the active user's cart.",
        "The version 2 → 3 migration adds password_hash, orders.notes, and cart_items while preserving existing records.",
      ],
    },
    challenges: [
      {
        title: "Non-destructive security migration",
        problem:
          "Existing accounts stored plaintext passwords, and deleting them to add hashing would lose real course data.",
        resolution:
          "Add password_hash, hash legacy values during the upgrade, clear the legacy column, and keep users, orders, and order items intact.",
      },
      {
        title: "Per-user carts",
        problem:
          "A single cart table without account scoping leaks items between users after logout or account switching.",
        resolution:
          "Scope every cart query by user_id, enforce a unique user/food pair, and test isolation across two accounts.",
      },
      {
        title: "Checkout consistency",
        problem:
          "Writing an order, its items, and clearing the cart as separate statements can leave a partial order.",
        resolution:
          "Run all three in one SQLite transaction and clear only the current user's cart.",
      },
      {
        title: "Edge-to-edge Android 15+",
        problem:
          "System bars and the keyboard can cover fields and controls on compact screens.",
        resolution:
          "Apply insets in BaseActivity and verify the registration and login layouts at 360×640 dp.",
      },
    ],
    testing: [
      {
        label: "JVM unit tests",
        result:
          "3/3 passed: hash/verify, wrong-password rejection, unique salts, and malformed hash rejection.",
      },
      {
        label: "Instrumentation tests",
        result:
          "4/4 passed on an API 37 emulator: registration/login, cart isolation, checkout/status, and v2→v3 migration.",
      },
      {
        label: "Build and lint",
        result:
          "assembleDebug succeeded; lint reported 0 errors and 7 advisory warnings.",
      },
      {
        label: "Migration audit",
        result:
          "3 users, 2 orders, and 3 order items preserved; 0 plaintext passwords remained; 3 PBKDF2 hashes written.",
      },
      {
        label: "Manual matrix",
        result:
          "Registration, validation, login, Remember Me, filtering, cart edits, totals, checkout, order history, and account isolation passed.",
      },
    ],
    limitations: [
      "Local academic prototype; no canteen, kitchen, vendor, or payment integration.",
      "Order status is simulated locally as Pending or Completed.",
      "Data is device-only; uninstalling or clearing app data removes accounts and orders.",
      "No server sync, multi-device support, or account recovery.",
      "Team of three; the contribution split is not documented, and the repository remains private.",
    ],
    gallery: [
      {
        src: "/images/case-studies/canteen-menu.webp",
        alt: "Canteen menu grid with food items, prices in Rupiah, and category chips (Rice, Noodle, Snack, Drink)",
        width: 720,
        height: 1600,
        aspect: "9 / 20",
        caption: "Menu browsing · Android build",
      },
      {
        src: "/images/case-studies/canteen-detail.webp",
        alt: "Food detail screen in the Campus Canteen Android app",
        width: 720,
        height: 1600,
        aspect: "9 / 20",
        caption: "Item detail · Android build",
      },
      {
        src: "/images/case-studies/canteen-cart.webp",
        alt: "Canteen cart screen with quantity controls and order total",
        width: 720,
        height: 1600,
        aspect: "9 / 20",
        caption: "Cart · Android build",
      },
      {
        src: "/images/case-studies/canteen-orders.webp",
        alt: "Order history screen with local order status and received action",
        width: 720,
        height: 1600,
        aspect: "9 / 20",
        caption: "Order history · Android build",
      },
    ],
  },

  "ai-agent-workspace": {
    lede:
      "A shared, reviewable layer for agent runtimes, skills, tools, and session handover.",
    objectives: [
      "Give skills, MCP servers, memory, and session handovers one inspectable source of truth.",
      "Keep native runtime configs, credentials, and raw transcripts out of the shared vault.",
      "Make recovery and handover procedures reviewable instead of implicit.",
    ],
    features: [
      "A canonical shared-skill manifest with 49 tracked entries.",
      "An MCP registry with 4 servers and documented transports and tool lists.",
      "3 OMP and 35 DSH plugin registrations across two runtimes.",
      "A memory index and selective-retrieval rules instead of wholesale vault loading.",
      "A session bridge with immutable checkpoints and review gates.",
      "Recovery runbooks that keep private state outside the shared vault.",
    ],
    architecture: {
      summary:
        "Agent runtimes read shared manifests, load only the needed skill or memory page, and publish reviewed handover checkpoints. Private state stays in each runtime.",
      steps: [
        "OMP / DSH runtimes",
        "Shared manifests",
        "Skills + MCP tools",
        "Memory index",
        "Session bridge",
      ],
      notes: [
        "The workspace is a set of documented surfaces, not a standalone hosted application.",
        "Counts are a checked snapshot dated 2026-12-08, not live telemetry.",
      ],
    },
    challenges: [
      {
        title: "Context duplication",
        problem:
          "Agent skills, MCP servers, memory notes, and session handovers were spread across runtimes and easy to duplicate.",
        resolution:
          "Use one manifest per surface, a single memory index, and selective retrieval by task.",
      },
      {
        title: "Secrets in a shared vault",
        problem:
          "Native configs and transcripts can contain credentials or private paths.",
        resolution:
          "Keep native config, credentials, sessions, and caches isolated; publish sanitized manifests and reviewed checkpoints only.",
      },
      {
        title: "Unreviewed handover",
        problem:
          "A checkpoint can look like completion even when it only records an attempt.",
        resolution:
          "Require reviewed checkpoints and record completed, pending, and blocked work separately.",
      },
    ],
    testing: [
      {
        label: "Manifest audit",
        result:
          "49 skill entries, 4 MCP servers, and 3/35 plugin registrations checked against the manifests on 2026-12-08.",
      },
      {
        label: "Shared-vault boundary",
        result:
          "No credentials, raw transcripts, or private paths are rendered in this case study.",
      },
    ],
    limitations: [
      "The personal predecessor of Obsidian Agent Bridge, now published as a portable open-source toolkit at github.com/zkafizh/obsidian-agent-bridge.",
      "Counts are a dated snapshot and will drift.",
      "No automated end-to-end test surface exists for the workspace itself; the portable toolkit added its own suite.",
    ],
    metrics: [
      { value: "49", label: "skill entries tracked" },
      { value: "4", label: "MCP servers registered" },
      { value: "3 / 35", label: "OMP / DSH plugin registrations" },
    ],
    sections: [
      {
        title: "Problem",
        body: [
          "Agent work was spread across runtimes, skill folders, MCP servers, memory, and session handovers. Context was easy to duplicate and hard to audit.",
        ],
      },
      {
        title: "System",
        body: [
          "A shared workspace with a canonical skill manifest, MCP registry, memory index, and reviewable session bridge. Each surface has a documented owner and verification state.",
        ],
      },
      {
        title: "Safeguards",
        body: [
          "Private configs, credentials, raw logs, and recovery data stay outside the shared vault. Changes are scoped, backups are verified, and session handovers require review.",
        ],
      },
      {
        title: "Progression",
        body: [
          "This workspace started as a personal fix for cross-agent continuity, then hardened into a portable implementation with its own installer, tests, and security review — released as Obsidian Agent Bridge (MIT) at github.com/zkafizh/obsidian-agent-bridge.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/ai-workspace-architecture.svg",
        alt: "Architecture diagram linking OMP and DSH through shared skills, MCP servers, memory index, and session bridge",
        width: 1200,
        height: 675,
        aspect: "16 / 9",
        caption: "Workspace architecture · diagram (not a screenshot)",
      },
    ],
  },

  "coin-collector": {
    lede:
      "A short third-person UPBGE maze game: BOLT has 120 seconds to collect 10 energy coins and restore the power station.",
    objectives: [
      "Deliver the course final as a playable UPBGE 0.50 build with a complete menu-to-results loop.",
      "Preserve the original robot, rig, animations, props, and maze assets.",
      "Make all 10 coins reachable and keep the timer tied to maze entry.",
      "Validate game logic in-engine when the Windows session blocks runtime capture.",
    ],
    features: [
      "BOLT controller with walk, run, collision, smooth yaw, and a follow camera.",
      "Menu, introduction, gate transition, 120-second maze, victory, loss, retry, and main menu.",
      "10 energy coins with single-collection logic and an Ambil animation.",
      "HUD with coins, timer, and hints; functional button hitboxes and hover states.",
      "Optional procedural sounds; the game runs without external audio assets.",
      "Standalone UPBGE runtime and launcher beside the editable blend.",
    ],
    architecture: {
      summary:
        "A Python component drives the game state machine; UPBGE owns the scene, physics, camera actuator, and UI meshes.",
      steps: ["MENU", "INTRO", "TRANSITION", "MAZE 120 s", "WIN / LOSE", "Retry / Menu"],
      notes: [
        "CoinCollectorGame owns state, coin collection, timer, HUD, retry, and menu reset.",
        "A Scene camera actuator keeps GameplayCamera active independently of the editor viewport.",
        "Coins were checked with a 0.10 m grid BFS from the maze spawn against expanded wall, gate, and power-center bounds.",
      ],
    },
    challenges: [
      {
        title: "UPBGE camera fallback",
        problem:
          "The engine fell back to __default__cam__ instead of the authored gameplay camera.",
        resolution:
          "Activate GameplayCamera through scene.active_camera and a permanent Scene logic actuator, and mirror the fallback every update.",
      },
      {
        title: "Coin reachability",
        problem:
          "Collected objects can sit inside walls or behind gates in the original maze.",
        resolution:
          "Run a 0.10 m grid BFS from the spawn with the character radius expanded; 10/10 coins are reachable.",
      },
      {
        title: "Spawn inside the gate collider",
        problem:
          "The original spawn at (0, -8.8) overlapped the south gate collider.",
        resolution:
          "Move the spawn to (0, -8.0) and verify movement and collision from that point.",
      },
      {
        title: "Runtime capture blocked",
        problem:
          "The locked Windows session made the external game window and desktop capture black.",
        resolution:
          "Validate with the in-engine autotest and EEVEE renders from the actual gameplay camera, and label them as such.",
      },
    ],
    testing: [
      {
        label: "In-engine autotest",
        result:
          "195 PASS / 0 FAIL in the v2 test build, covering camera, movement, collision, coins, timer, win, lose, retry, and menu.",
      },
      {
        label: "Movement matrix",
        result:
          "Walk measured 3.2 m/s and run 6.0 m/s over 0.20 s; W/S/A/D stayed screen-consistent.",
      },
      {
        label: "Coin reachability",
        result:
          "10/10 active coins reachable from the maze spawn.",
      },
      {
        label: "Camera and UI",
        result:
          "GameplayCamera active at menu, intro, maze, win, retry, lose, and menu-after; UI root follows the camera.",
      },
      {
        label: "Capture limit",
        result:
          "Runtime GPU capture was blocked by the locked session; EEVEE renders from the gameplay camera are evidence, not window captures.",
      },
    ],
    limitations: [
      "Local course build; no public repository, executable, or store listing is published.",
      "Runtime window capture remains missing because the Windows session was locked during verification.",
      "The HUD and robot are shown through EEVEE renders and an earlier in-game frame, not a fresh runtime capture.",
      "No physical-device or performance benchmark was recorded.",
    ],
    gallery: [
      {
        src: "/images/case-studies/coin-win.webp",
        alt: "Coin Collector victory screen rendered from the gameplay camera",
        width: 1200,
        height: 675,
        aspect: "16 / 9",
        caption: "Victory screen · gameplay camera",
      },
    ],
  },

  "gas-leak-alert": {
    lede:
      "A simulated IoT safety prototype: a phase-driven gas simulator, a Node/Socket.IO backend, an Android app, and a web dashboard. No hardware is included.",
    objectives: [
      "Demonstrate an end-to-end leak alert path from synthetic readings to a mobile notification.",
      "Model idle, rising, peak, and falling gas phases instead of a single random number.",
      "Keep the simulation boundary explicit: no firmware, sensor, or hardware capture is claimed.",
    ],
    features: [
      "Node/Express backend with SQLite persistence through sql.js.",
      "Socket.IO broadcast of readings and alerts to connected clients.",
      "Simulator with idle, rising, peak, and falling phases and a 400 PPM default threshold.",
      "Kotlin/Jetpack Compose app with gauge, history, settings, and local notifications.",
      "Web dashboard for live readings and alert history.",
      "Threshold crossing creates an active alert; falling below the threshold resolves it.",
    ],
    architecture: {
      summary:
        "A timer-driven simulator writes readings and broadcasts them. The Android app and web dashboard consume the same Socket.IO stream; SQLite keeps alert history.",
      steps: [
        "Simulator phases",
        "gasMonitor threshold",
        "SQLite + Socket.IO",
        "Android app / dashboard",
      ],
      notes: [
        "The backend starts from backend/server.js and calls gasMonitor.start() after the database and Socket.IO are ready.",
        "The simulator uses a 30-second idle window and a 400–700 PPM peak target by default.",
        "Sensor values are synthetic; there is no ESP32 firmware or MQ-6 capture in the project.",
      ],
    },
    challenges: [
      {
        title: "Honest simulation boundary",
        problem:
          "A polished dashboard can imply real hardware even when every reading is generated.",
        resolution:
          "Label the project as a simulated prototype in the summary, case study, and evidence notes.",
      },
      {
        title: "Alert lifecycle",
        problem:
          "A threshold crossing that never resolves leaves a permanent active alert.",
        resolution:
          "Create an active alert on the upward crossing and resolve it when the reading falls back below the threshold.",
      },
      {
        title: "Cross-client consistency",
        problem:
          "The Android app and web dashboard need the same reading without separate polling logic.",
        resolution:
          "Broadcast one normalized reading payload over Socket.IO and persist the same value for history.",
      },
    ],
    testing: [
      {
        label: "Automated tests",
        result:
          "No automated test suite was found for the backend or Android app.",
      },
      {
        label: "Hardware verification",
        result:
          "No ESP32 firmware, wiring, serial log, or physical MQ-6 capture exists.",
      },
      {
        label: "Source review",
        result:
          "Simulator phases, threshold logic, Socket.IO broadcast, SQLite persistence, and the Android screens were inspected.",
      },
    ],
    limitations: [
      "Every sensor value is simulated; this is not hardware-verified telemetry.",
      "No public repository, demo, report, or publishable screenshot is available.",
      "No automated tests or physical-device performance measurements were found.",
      "The design mockups are not evidence of a running production app.",
    ],
  },
};
