import type { Project } from "./types";

export const projects = [
  {
    slug: "survive-the-random-chaos",
    title: "Survive the Random Chaos",
    summary:
      "A two-wave Roblox survival prototype set in a supermarket at closing time. Readable hazards, shared wins, and server-authoritative progression.",
    year: "2026",
    status: "in-progress",
    visibility: "private",
    role: "Design and development",
    attribution: "Solo build",
    categories: ["game"],
    stack: ["Luau", "Roblox Studio", "Rojo", "Blender"],
    media: {
      src: "/images/survive-barcode.webp",
      alt: "Aisle Nine checkout floor during a Barcode Sweep, with a closed lane and a SAFE OPEN lane marked",
      width: 1362,
      height: 756,
      aspect: "16 / 9",
      caption: "Barcode Sweep · isolated Studio test",
    },
    links: [],
    evidence: [
      "Two-wave round loop with three disasters and a shared-win condition",
      "8-client Studio pass and a 30-round lifecycle soak",
      "Server-authoritative coins, XP, and cosmetic persistence",
    ],
    note: "Private staging build. No public link or gameplay video is published.",
    featured: true,
    order: 1,
  },
  {
    slug: "cinematic-code-lyrics",
    title: "Cinematic Code Lyrics",
    summary:
      "Turns a song and a source file into a cinematic lyric video, with lyrics typed as code and filmed through a moving editor camera.",
    year: "2026",
    status: "released",
    visibility: "public",
    role: "Design and development",
    attribution: "Solo build",
    categories: ["ai", "creative"],
    stack: ["Remotion", "React", "TypeScript", "Shiki", "FFmpeg"],
    media: {
      src: "/images/cinematic.webp",
      alt: "Close-up of code being typed in a dark editor, with a mint caret and syntax highlighting",
      width: 540,
      height: 960,
      aspect: "4 / 5",
      caption: "Frame from the 16-second preview",
    },
    links: [
      {
        label: "Repository",
        href: "https://github.com/zkafizh/cinematic-code-lyrics",
        kind: "repository",
      },
    ],
    evidence: [
      "Public v1.0.0 release with MIT-licensed source",
      "16-second 540×960 preview rendered from the repository",
      "Config-driven pipeline, Shiki tokenization, and regression tests",
    ],
    note: "Open source. The preview uses original sample text and a synthesised audio bed.",
    featured: true,
    order: 2,
  },
  {
    slug: "motion-graphics-agent-skill",
    title: "Motion Graphics Agent Skill",
    summary:
      "A production-minded motion graphics system for AI agents: art direction, layered scenes, kinetic type, audio, and automated QA.",
    year: "2026",
    status: "active",
    visibility: "public",
    role: "Design and development",
    attribution: "Solo build",
    categories: ["ai", "creative"],
    stack: ["Remotion", "TypeScript", "Python", "FFmpeg"],
    media: {
      src: "/images/motion.webp",
      alt: "Vertical motion graphics still with the words The World Moves over an illustrated night landscape",
      width: 720,
      height: 1280,
      aspect: "4 / 5",
      caption: "Still from the MIT-licensed hello-reel demo",
    },
    links: [
      {
        label: "Repository",
        href: "https://github.com/zkafizh/motion-graphics-agent-skill",
        kind: "repository",
      },
    ],
    evidence: [
      "6-second demo rendered from the repository components",
      "Automated coverage, loudness, and black-frame checks",
      "14 reference chapters covering direction, timing, audio, and QA",
    ],
    note: "Open source. Reference-film audio and third-party assets are not redistributed.",
    featured: true,
    order: 3,
  },
  {
    slug: "ppm-printing-service",
    title: "PPM Printing Service System",
    summary:
      "A locally installable printing-service system with customer ordering, admin operations, payments, uploads, and a printing queue.",
    year: "2026",
    status: "academic",
    visibility: "local",
    role: "Co-developer",
    attribution: "Team of 2 — contribution split not documented",
    categories: ["web", "academic"],
    stack: ["PHP", "MySQL", "PDO", "Vanilla JS", "XAMPP"],
    media: {
      src: "/images/ppm.webp",
      alt: "Printing Service System interface showing the Services and Prices table",
      width: 1200,
      height: 754,
      aspect: "16 / 10",
      caption: "Services & Prices · local XAMPP build",
    },
    links: [],
    evidence: [
      "31 captured screens across customer and admin flows",
      "47 functional checks and 19 guardrail checks passed",
      "77 PHP files across an MVC-inspired module structure",
    ],
    note: "Local course build. No public demo or repository is published.",
    featured: true,
    order: 4,
  },
  {
    slug: "campus-canteen",
    title: "Campus Canteen",
    summary:
      "A native Android canteen app with a persistent cart, transactional checkout, order history, and a SQLite-backed menu.",
    year: "2026",
    status: "academic",
    visibility: "private",
    role: "Android developer",
    attribution: "Team of 3 — contribution split not documented",
    categories: ["mobile", "academic"],
    stack: ["Java", "Android", "SQLite", "Material Components"],
    media: {
      src: "/images/canteen.webp",
      alt: "Campus Canteen Android menu showing food cards, categories, and a cart badge",
      width: 900,
      height: 1600,
      aspect: "4 / 5",
      objectPosition: "top",
      caption: "Menu screen · Android build",
    },
    links: [],
    evidence: [
      "Nine-screen Android flow from sign-in to order history",
      "SQLite cart and transactional checkout with per-user isolation",
      "PBKDF2 password migration and non-destructive schema upgrade",
    ],
    note: "Private course repository. Screens and a debug APK are kept locally.",
    featured: true,
    order: 5,
  },
  {
    slug: "ai-agent-workspace",
    title: "AI Agent Workspace",
    summary:
      "A sanitized view of the shared workspace that keeps agent skills, MCP tools, memory, and recovery procedures inspectable.",
    year: "2026",
    status: "active",
    visibility: "private",
    role: "Systems design and maintenance",
    attribution: "Personal systems work",
    categories: ["systems", "ai"],
    stack: ["OMP", "DSH", "MCP", "Obsidian"],
    links: [],
    evidence: [
      "49 skill entries tracked in the shared-skill manifest",
      "4 MCP servers with documented transports and tool lists",
      "3 OMP and 35 DSH plugin registrations across two runtimes",
    ],
    note: "Sanitized systems case study. Private paths, credentials, and transcripts are excluded.",
    featured: false,
    order: 6,
    caseStudy: {
      lede:
        "A shared, reviewable layer for agent runtimes, skills, tools, and session handover.",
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
      ],
    },
  },
  {
    slug: "coin-collector",
    title: "3D Coin Collector",
    summary:
      "A Blender and UPBGE course project: a rigged character, a maze, 51 collectible coins, and a small sound set.",
    year: "2026",
    status: "in-progress",
    visibility: "local",
    role: "3D art and game development",
    attribution: "Course project",
    categories: ["game", "academic"],
    stack: ["Blender", "UPBGE", "Python"],
    media: {
      src: "/images/coin.webp",
      alt: "Low-poly maze environment with collectible coins from the 3D Coin Collector project",
      width: 960,
      height: 540,
      aspect: "16 / 9",
      caption: "Maze render · Blender / UPBGE project",
    },
    links: [],
    evidence: [
      "367-object maze scene with 51 collectible coins",
      "Rigged character with an idle action",
      "Four original sound cues for click, coin, lose, and win",
    ],
    note: "Course project in progress. Not packaged as a public build.",
    featured: false,
    order: 7,
  },
  {
    slug: "gas-leak-alert",
    title: "Gas Leak Alert",
    summary:
      "A simulated IoT safety prototype: a Kotlin Android app and a Node dashboard reading synthetic gas levels. No hardware firmware is included.",
    year: "2026",
    status: "prototype",
    visibility: "local",
    role: "Prototype developer",
    attribution: "Personal prototype",
    categories: ["iot", "mobile"],
    stack: ["Kotlin", "Jetpack Compose", "Node.js", "Socket.IO"],
    links: [],
    evidence: [
      "Kotlin app posts local leak notifications from simulated readings",
      "Node backend models idle, rising, peak, and falling PPM phases",
      "No ESP32 firmware or physical MQ-6 capture exists in the project",
    ],
    note: "Simulated sensor data. Not a hardware-verified system.",
    featured: false,
    order: 8,
  },
] satisfies Project[];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);

export const systemsCaseStudy = projects.find(
  (project) => project.slug === "ai-agent-workspace",
);
