import { featuredCredentials } from "@/content/credentials";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

/**
 * Single source of truth for the web résumé (/resume) and the
 * downloadable CV PDFs. Derived from profile/projects/credentials;
 * owner-confirmed academic facts (below) are the only additions.
 * Nothing here invents qualifications, metrics, or contributions.
 */

export interface ResumeProject {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  statusLabel: string;
  attribution: string;
}

const statusLabels: Record<string, string> = {
  released: "Released (public)",
  active: "Active",
  "in-progress": "In progress",
  academic: "Academic project",
  prototype: "Prototype",
};

/** Evidence-based one-line bullets per selected project (no invented metrics). */
const projectBullets: Record<string, string> = {
  "survive-the-random-chaos":
    "Developing a two-wave Roblox survival game in a supermarket. Implemented the server-authoritative round loop, three readable hazards, and progression; validated with multiplayer Studio tests and a 30-round soak.",
  "cinematic-code-lyrics":
    "Turns a song and source file into a lyric video with lyrics typed as code. Built the Remotion pipeline end to end — Shiki highlighting and measured caret positioning drive the typing. Public MIT release v1.0.0; 19 automated tests pass.",
  "motion-graphics-agent-skill":
    "Created a reusable motion-graphics system for producing full-canvas vertical videos with AI agents. Defined the timeline contract and Remotion components, with automated QA checks (coverage, loudness, black-frame) and a rendered demo.",
  "ppm-printing-service":
    "Co-developed a local printing-service web app: customers upload files, order, and track jobs; admins manage services, payments, and the print queue. PHP/MySQL modules with CSRF and role checks; 47 functional + 19 guardrail checks passed.",
  "campus-canteen":
    "Co-developed a native Android canteen app with browsing, cart, checkout, and order history on SQLite. Added per-user carts, transactional checkout, and a PBKDF2 password migration; unit and emulator tests pass.",
  "ai-agent-workspace":
    "Design and maintain a shared agent workspace (49 tracked skills, 4 MCP servers, memory index, session bridge) with documented privacy boundaries.",
  "gas-leak-alert":
    "Prototyped a simulated IoT alert path: phase-driven Node/Socket.IO backend with SQLite history and a Kotlin/Jetpack Compose app. Clearly labelled simulation; no hardware.",
};

const wantedSlugs = [
  "cinematic-code-lyrics",
  "motion-graphics-agent-skill",
  "survive-the-random-chaos",
  "ppm-printing-service",
  "campus-canteen",
];

export const resumeProjects: ResumeProject[] = wantedSlugs
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter((project): project is NonNullable<typeof project> => Boolean(project))
  .map((project) => ({
    slug: project.slug,
    title: project.title,
    summary: projectBullets[project.slug] ?? project.summary,
    stack: [...project.stack],
    statusLabel: statusLabels[project.status] ?? project.status,
    attribution: project.attribution,
  }));

export const resumeCredentials = featuredCredentials;

/** Owner-confirmed academic facts (Phase 5A.1, 2026-12-10). */
export const confirmedAcademic = {
  institution: "President University",
  program: "Informatics — Candidate for Sarjana Komputer (S.Kom.)",
  period: "Sep 2025 — Present",
  gpa: "3.63/4.00",
  scholarship: "Active Jababeka Scholarship",
  scholarshipPeriod: "Aug 2025 — Present",
  toefl: "TOEFL Prediction Test — Score: 583",
} as const;

export const resume = {
  name: profile.name,
  title: "Informatics Undergraduate | Software Development & AI Automation",
  location: profile.location,
  email: profile.email,
  links: [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Instagram", href: profile.links.instagram },
  ],
  summary:
    "Informatics undergraduate at President University (S.Kom. candidate, GPA 3.63/4.00) with hands-on experience building web and mobile applications, AI-assisted developer tools, and creative technology projects. Active Jababeka Scholarship holder seeking a software development internship.",
  education: [
    {
      institution: confirmedAcademic.institution,
      program: `${confirmedAcademic.program} · GPA ${confirmedAcademic.gpa}`,
      period: confirmedAcademic.period,
      location: "Bekasi, West Java",
      detail: `${confirmedAcademic.scholarship} (${confirmedAcademic.scholarshipPeriod}). ${confirmedAcademic.toefl}. Coursework in software development, data structures, algorithms, and web technologies.`,
    },
    ...profile.education.slice(1),
  ],
  skills: profile.skills,
  experience: profile.experience,
  projects: resumeProjects,
  credentials: resumeCredentials,
  /** Publication gate: enabled after owner approval of the Public CV (Phase 5A final). */
  pdfPublished: true,
  pdfFileName: "Muhammad-Azka-Hafizh-CV-Public.pdf",
} as const;
