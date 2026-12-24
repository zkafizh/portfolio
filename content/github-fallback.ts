import type { GitHubRepository } from "./types";

/**
 * Public-only snapshot of zkafizh's repositories, refreshed 2026-12-24
 * from the GitHub API by scripts/refresh-github-fallback.mjs. Used only
 * when live data is unavailable. Private, empty, and restricted
 * repositories (FinSpace, QR Flow) are deliberately excluded. This data
 * must never be labelled live.
 */
export const githubFallbackSnapshotAt = "2026-12-24";

export const githubFallback: GitHubRepository[] = [
  {
    "name": "CanteenApp",
    "description": "Native Android campus canteen ordering app built with Java, SQLite, and Material Design.",
    "language": "Java",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-14",
    "pushedAt": "2026-12-14",
    "url": "https://github.com/zkafizh/CanteenApp",
    "homepage": null,
    "topics": [
      "android",
      "android-studio",
      "canteen-app",
      "java",
      "material-design",
      "mobile-app",
      "sqlite"
    ],
    "isFork": false,
    "isArchived": false,
    "license": null
  },
  {
    "name": "portfolio",
    "description": "Personal portfolio showcasing my work in software development, AI automation, and creative technology.",
    "language": "TypeScript",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-10",
    "pushedAt": "2026-12-14",
    "url": "https://github.com/zkafizh/portfolio",
    "homepage": "https://zkafizh-portfolio.vercel.app/",
    "topics": [
      "ai-automation",
      "nextjs",
      "personal-website",
      "portfolio",
      "software-development",
      "tailwindcss",
      "typescript",
      "vercel"
    ],
    "isFork": false,
    "isArchived": false,
    "license": null
  },
  {
    "name": "obsidian-agent-bridge",
    "description": "Local-first shared workspace and reviewed cross-agent handover toolkit for AI coding agents. Windows-first. MIT.",
    "language": "Python",
    "stars": 1,
    "forks": 0,
    "updatedAt": "2026-12-13",
    "pushedAt": "2026-12-13",
    "url": "https://github.com/zkafizh/obsidian-agent-bridge",
    "homepage": null,
    "topics": [
      "ai-agents",
      "cli",
      "cross-agent",
      "markdown-vault",
      "mcp",
      "mit",
      "obsidian-compatible",
      "powershell",
      "python",
      "security",
      "session-handoff",
      "windows"
    ],
    "isFork": false,
    "isArchived": false,
    "license": "MIT"
  },
  {
    "name": "cinematic-code-lyrics",
    "description": "Turn a song and a source file into a cinematic lyric video - lyrics typed as code in a filmed editor. Agent skill plus a Remotion implementation.",
    "language": "JavaScript",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-12-08",
    "pushedAt": "2026-12-08",
    "url": "https://github.com/zkafizh/cinematic-code-lyrics",
    "homepage": null,
    "topics": [
      "agent-skill",
      "ai-agents",
      "code-typing",
      "lyric-video",
      "motion-graphics",
      "react",
      "remotion",
      "shiki",
      "typescript",
      "vertical-video",
      "video-generation"
    ],
    "isFork": false,
    "isArchived": false,
    "license": "MIT"
  },
  {
    "name": "motion-graphics-agent-skill",
    "description": "Full-canvas motion graphics system for AI agents: art direction, layered illustration, character animation, kinetic type, VO-locked captions, audio mixing and automated QA. Remotion components included; fframes port planned.",
    "language": "TypeScript",
    "stars": 1,
    "forks": 0,
    "updatedAt": "2026-12-05",
    "pushedAt": "2026-12-05",
    "url": "https://github.com/zkafizh/motion-graphics-agent-skill",
    "homepage": null,
    "topics": [
      "agent-skill",
      "animation",
      "captions",
      "motion-graphics",
      "qa",
      "remotion",
      "svg",
      "video"
    ],
    "isFork": false,
    "isArchived": false,
    "license": "MIT"
  },
  {
    "name": "StudentApp",
    "description": "",
    "language": "Java",
    "stars": 0,
    "forks": 0,
    "updatedAt": "2026-10-27",
    "pushedAt": "2026-10-27",
    "url": "https://github.com/zkafizh/StudentApp",
    "homepage": null,
    "topics": [],
    "isFork": false,
    "isArchived": false,
    "license": null
  }
];
