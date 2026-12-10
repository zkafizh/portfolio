import type { GitHubRepository } from "./types";

/**
 * Public-only snapshot of zkafizh's repositories, refreshed 2026-12-09
 * from the GitHub API. Used only when live data is unavailable.
 * Private, empty, and restricted repositories (FinSpace, QR Flow)
 * are deliberately excluded. This data must never be labelled live.
 */
export const githubFallbackSnapshotAt = "2026-12-09";

export const githubFallback: GitHubRepository[] = [
  {
    name: "cinematic-code-lyrics",
    description:
      "Turn a song and a source file into a cinematic lyric video - lyrics typed as code in a filmed editor. Agent skill plus a Remotion implementation.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-08",
    url: "https://github.com/zkafizh/cinematic-code-lyrics",
    topics: [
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
      "video-generation",
    ],
    isFork: false,
    isArchived: false,
  },
  {
    name: "portfolio",
    description: "https://zkafizh-portfolio.vercel.app",
    language: "HTML",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-07",
    url: "https://github.com/zkafizh/portfolio",
    topics: [],
    isFork: false,
    isArchived: false,
  },
  {
    name: "motion-graphics-agent-skill",
    description:
      "Full-canvas motion graphics system for AI agents: art direction, layered illustration, character animation, kinetic type, VO-locked captions, audio mixing and automated QA. Remotion components included; fframes port planned.",
    language: "TypeScript",
    stars: 1,
    forks: 0,
    updatedAt: "2026-12-05",
    url: "https://github.com/zkafizh/motion-graphics-agent-skill",
    topics: [
      "agent-skill",
      "animation",
      "captions",
      "motion-graphics",
      "qa",
      "remotion",
      "svg",
      "video",
    ],
    isFork: false,
    isArchived: false,
  },
  {
    name: "StudentApp",
    description: "",
    language: "Java",
    stars: 0,
    forks: 0,
    updatedAt: "2026-10-27",
    url: "https://github.com/zkafizh/StudentApp",
    topics: [],
    isFork: false,
    isArchived: false,
  },
];
