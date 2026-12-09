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
    "Built the authoritative two-wave loop, three readable disasters, and server-owned progression in Luau/Rojo; validated with an 8-client Studio pass and a 30-round soak.",
  "cinematic-code-lyrics":
    "Designed and shipped a config-driven Remotion pipeline (Shiki tokenization, measured caret, generated camera) as a public MIT v1.0.0 release with 19 passing tests.",
  "motion-graphics-agent-skill":
    "Authored a production motion-graphics system for AI agents: timeline contract, Remotion components, length/loudness/coverage QA gates, and a rendered demo.",
  "ppm-printing-service":
    "Co-built a PHP/MySQL printing service (customer ordering, uploads, simulated payments, admin queue) with CSRF/auth guards; 47 functional + 19 guardrail checks passed.",
  "campus-canteen":
    "Built a native Android canteen app with persistent per-user SQLite cart, transactional checkout, and a PBKDF2 password migration; 3 unit + 4 instrumentation tests passed.",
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
  title: "Computing undergraduate · Software builder",
  location: profile.location,
  email: profile.email,
  links: [
    { label: "GitHub", href: profile.links.github },
    { label: "LinkedIn", href: profile.links.linkedin },
    { label: "Instagram", href: profile.links.instagram },
  ],
  summary:
    "Informatics undergraduate at President University (S.Kom. candidate) with practical builds across web, mobile, AI-assisted developer workflows, game development, and creative technology. Focused on readable systems, tested implementations, and honest reporting of limits.",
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
  /** Publication gate: keep false until the owner approves public PDF downloads. */
  pdfPublished: false,
  pdfFileName: "Muhammad-Azka-Hafizh-CV-Public.pdf",
} as const;
