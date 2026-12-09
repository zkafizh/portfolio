import type { GitHubRepository } from "./types";

/**
 * Public-only snapshot used when the GitHub API is unavailable.
 * Private repositories and empty repositories are deliberately excluded.
 */
export const githubFallbackSnapshotAt = "2026-12-09";

export const githubFallback: GitHubRepository[] = [
  {
    name: "cinematic-code-lyrics",
    description:
      "Turn a song and a source file into a cinematic lyric video with lyrics typed as code.",
    language: "JavaScript",
    stars: 0,
    forks: 0,
    updatedAt: "2026-12-08",
    url: "https://github.com/zkafizh/cinematic-code-lyrics",
    topics: [
      "agent-skill",
      "ai-agents",
      "motion-graphics",
      "react",
      "remotion",
      "video-generation",
    ],
    isFork: false,
    isArchived: false,
  },
  {
    name: "motion-graphics-agent-skill",
    description:
      "Full-canvas motion graphics system for AI agents: direction, illustration, timing, audio, and QA.",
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
    ],
    isFork: false,
    isArchived: false,
  },
  {
    name: "portfolio",
    description: "Personal portfolio, currently transitioning to V2.",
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
    name: "StudentApp",
    description: "Android student-records exercise using Java and SQLite.",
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
