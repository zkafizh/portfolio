import { caseStudies } from "@/content/case-studies";
import {
  credentials,
  featuredCredentials,
} from "@/content/credentials";
import { currentlyBuilding } from "@/content/currently";
import type { GitHubDataset } from "@/content/github-types";
import {
  featuredProjects,
  projects,
  systemsCaseStudy,
} from "@/content/projects";
import type { Project, ProjectMedia } from "@/content/types";
import {
  FEATURED_REPOSITORY_NAMES,
  freshnessLabel,
} from "@/lib/github/display";
import { categoryMeta, statusMeta, visibilityMeta } from "@/lib/projects";

/** All nine projects in curated order (featured first, then the archive). */
export const orderedProjects = [...projects].sort((a, b) => a.order - b.order);
export const archiveProjects = orderedProjects.filter(
  (project) => !project.featured,
);

/**
 * One verified evidence highlight per project, quoted from the existing
 * case-study records. Nothing here is estimated or invented.
 */
export interface EvidenceMetric {
  value: string;
  label: string;
  detail: string;
}

export const evidenceMetrics: Record<string, EvidenceMetric> = {
  "obsidian-agent-bridge": {
    value: "101",
    label: "tests collected",
    detail:
      "99 passed, 2 host-capability skips locally. Five Windows CI jobs green.",
  },
  "survive-the-random-chaos": {
    value: "30",
    label: "round Studio soak",
    detail:
      "Plus an 8-client Studio pass and server-authoritative progression.",
  },
  "cinematic-code-lyrics": {
    value: "19/19",
    label: "automated tests",
    detail:
      "Public v1.0.0 MIT release and a 16-second 540×960 preview render.",
  },
  "motion-graphics-agent-skill": {
    value: "−16.2",
    label: "LUFS integrated",
    detail:
      "−4.6 dBFS true peak on the encoded demo. Coverage, loudness, and black-frame gates.",
  },
  "ppm-printing-service": {
    value: "47 + 19",
    label: "checks passed",
    detail:
      "47/47 functional steps and 19/19 guardrail checks. 34 routes smoke tested.",
  },
  "campus-canteen": {
    value: "4/4",
    label: "instrumentation tests",
    detail:
      "API 37 emulator, plus 3/3 JVM unit tests. Non-destructive PBKDF2 migration.",
  },
  "ai-agent-workspace": {
    value: "49",
    label: "skill entries tracked",
    detail:
      "4 MCP servers and 3/35 OMP and DSH plugin registrations, checked 2026-12-08.",
  },
  "coin-collector": {
    value: "195",
    label: "in-engine assertions",
    detail:
      "195 passed, 0 failed in the v2 test build. 10/10 coins reachable.",
  },
  "gas-leak-alert": {
    value: "Simulated",
    label: "sensor data",
    detail:
      "No ESP32 firmware, physical MQ-6 capture, or automated suite is claimed.",
  },
};

export function projectMeta(project: Project) {
  return {
    status: statusMeta[project.status],
    categories: project.categories.map((category) => categoryMeta[category]),
    visibility: visibilityMeta[project.visibility],
    repository: project.links.find((link) => link.kind === "repository"),
    release: project.links.find((link) => link.kind === "demo"),
  };
}

export function featuredRepositories(dataset: GitHubDataset) {
  return dataset.repositories.filter(
    (repo) => FEATURED_REPOSITORY_NAMES[repo.name],
  );
}

export function githubFreshness(dataset: GitHubDataset) {
  return freshnessLabel(dataset.status);
}

export interface StageMedia {
  kind?: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  width: number;
  height: number;
  aspect: string;
  caption?: string;
  objectPosition?: string;
}

export interface StageProject {
  slug: string;
  title: string;
  summary: string;
  year: string;
  statusLabel: string;
  statusTone: "success" | "warning" | "muted" | "accent";
  categories: string[];
  visibility: string;
  role: string;
  attribution: string;
  stack: string[];
  note?: string;
  evidence: string[];
  metricValue: string;
  metricLabel: string;
  metricDetail: string;
  repository?: { label: string; href: string };
  release?: { label: string; href: string };
  media?: StageMedia;
  portrait?: boolean;
}

const portraitSlugs = new Set([
  "cinematic-code-lyrics",
  "motion-graphics-agent-skill",
  "campus-canteen",
]);

const aspectOverrides: Record<string, string> = {
  "cinematic-code-lyrics": "9 / 16",
  "motion-graphics-agent-skill": "9 / 16",
  "campus-canteen": "4 / 5",
};

/** Serializable, verified data for the editorial homepage project stage. */
export function buildStageProjects(): StageProject[] {
  return orderedProjects.map((project) => {
    const meta = projectMeta(project);
    const metric = evidenceMetrics[project.slug];
    const portrait = portraitSlugs.has(project.slug);
    const rawMedia = project.media as ProjectMedia | undefined;
    let media: StageMedia | undefined;

    if (rawMedia) {
      if (rawMedia.kind === "video") {
        media = {
          kind: "video",
          src: rawMedia.src,
          poster: rawMedia.poster,
          alt: rawMedia.alt,
          width: rawMedia.width,
          height: rawMedia.height,
          aspect: aspectOverrides[project.slug] ?? "4 / 5",
          caption: rawMedia.caption,
        };
      } else {
        media = {
          kind: "image",
          src: rawMedia.src,
          alt: rawMedia.alt,
          width: rawMedia.width,
          height: rawMedia.height,
          aspect: aspectOverrides[project.slug] ?? rawMedia.aspect,
          caption: rawMedia.caption,
          objectPosition: rawMedia.objectPosition,
        };
      }
    }

    return {
      slug: project.slug,
      title: project.title,
      summary: project.summary,
      year: project.year,
      statusLabel: meta.status.label,
      statusTone: meta.status.tone,
      categories: meta.categories,
      visibility: meta.visibility,
      role: project.role,
      attribution: project.attribution,
      stack: [...project.stack],
      note: project.note,
      evidence: [...project.evidence],
      metricValue: metric.value,
      metricLabel: metric.label,
      metricDetail: metric.detail,
      repository: meta.repository
        ? { label: meta.repository.label, href: meta.repository.href }
        : undefined,
      release: meta.release
        ? { label: meta.release.label, href: meta.release.href }
        : undefined,
      media,
      portrait,
    };
  });
}

export const counts = {
  projects: orderedProjects.length,
  featured: featuredProjects.length,
  archive: archiveProjects.length,
  credentials: credentials.length,
  featuredCredentials: featuredCredentials.length,
  activeBuilds: currentlyBuilding.length,
} as const;

export {
  caseStudies,
  credentials,
  currentlyBuilding,
  featuredCredentials,
  featuredProjects,
  systemsCaseStudy,
};
