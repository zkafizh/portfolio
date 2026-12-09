import { featuredCredentials } from "@/content/credentials";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

/**
 * Single source of truth for the web résumé (/resume) and the
 * downloadable CV PDF. Derived from profile/projects/credentials;
 * nothing here invents qualifications, metrics, or contributions.
 */

const MAX_SELECTED_PROJECTS = 5;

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

export const resumeProjects: ResumeProject[] = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order)
  .slice(0, MAX_SELECTED_PROJECTS)
  .map((project) => ({
    slug: project.slug,
    title: project.title,
    summary: project.summary,
    stack: [...project.stack],
    statusLabel: statusLabels[project.status] ?? project.status,
    attribution: project.attribution,
  }));

export const resumeCredentials = featuredCredentials;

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
    "Computing undergraduate at President University building software across web, mobile, AI-assisted workflows, game development, and creative technology. Projects emphasize readable systems, verified evidence, and honest limits.",
  education: profile.education,
  skills: profile.skills,
  experience: profile.experience,
  projects: resumeProjects,
  credentials: resumeCredentials,
  /** Explicit publication gate: set true only after owner review of the PDF. */
  pdfPublished: false,
  pdfFileName: "Muhammad-Azka-Hafizh-CV.pdf",
} as const;
