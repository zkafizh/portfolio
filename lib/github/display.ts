import type {
  GitHubDataStatus,
  RepositorySummary,
} from "@/content/github-types";
import { projects } from "@/content/projects";

export type RepoKindFilter = "all" | "originals" | "forks";
export type RepoSort = "recent" | "stars" | "name";

/** Curated featured repositories (not GitHub-pinned items). */
export const FEATURED_REPOSITORY_NAMES: Record<string, true> = {
  "cinematic-code-lyrics": true,
  "motion-graphics-agent-skill": true,
  "obsidian-agent-bridge": true,
};

const caseStudyByRepo: Record<string, string> = Object.fromEntries(
  projects.map((project) => [project.slug, project.slug]),
);

export function caseStudySlugFor(repoName: string): string | null {
  return caseStudyByRepo[repoName] ?? null;
}

export function languageOptions(
  repositories: readonly RepositorySummary[],
): string[] {
  const languages = new Set<string>();
  for (const repo of repositories) {
    languages.add(repo.primaryLanguage ?? "Unknown");
  }
  return [...languages].sort((a, b) => a.localeCompare(b));
}

export function filterRepositories(
  repositories: readonly RepositorySummary[],
  query: string,
  language: string,
  kind: RepoKindFilter,
): RepositorySummary[] {
  const tokens = query
    .toLocaleLowerCase("en")
    .split(/\s+/)
    .filter(Boolean);
  return repositories.filter((repo) => {
    if (kind === "originals" && repo.isFork) return false;
    if (kind === "forks" && !repo.isFork) return false;
    if (
      language !== "all" &&
      (repo.primaryLanguage ?? "Unknown") !== language
    ) {
      return false;
    }
    if (tokens.length === 0) return true;
    const haystack = [
      repo.name,
      repo.description ?? "",
      repo.primaryLanguage ?? "",
      ...(repo.topics ?? []),
    ]
      .join(" ")
      .toLocaleLowerCase("en");
    return tokens.every((token) => haystack.includes(token));
  });
}

export function sortRepositories(
  repositories: readonly RepositorySummary[],
  sort: RepoSort,
): RepositorySummary[] {
  const sorted = [...repositories];
  if (sort === "stars") {
    return sorted.sort(
      (a, b) =>
        b.stars - a.stars ||
        (b.pushedAt || b.updatedAt).localeCompare(a.pushedAt || a.updatedAt),
    );
  }
  if (sort === "name") {
    return sorted.sort((a, b) => a.name.localeCompare(b.name, "en"));
  }
  return sorted.sort((a, b) =>
    (b.pushedAt || b.updatedAt).localeCompare(a.pushedAt || a.updatedAt),
  );
}

export interface LanguageSlice {
  language: string;
  count: number;
  percent: number;
}

export function languageDistribution(
  repositories: readonly RepositorySummary[],
): LanguageSlice[] {
  const counts = new Map<string, number>();
  for (const repo of repositories) {
    const language = repo.primaryLanguage ?? "Unknown";
    counts.set(language, (counts.get(language) ?? 0) + 1);
  }
  const total = repositories.length || 1;
  return [...counts.entries()]
    .map(([language, count]) => ({
      language,
      count,
      percent: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.count - a.count || a.language.localeCompare(b.language));
}

export function formatRepoDate(repo: RepositorySummary): string {
  const raw = repo.pushedAt || repo.updatedAt;
  if (!raw) return "—";
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return raw;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function freshnessLabel(status: GitHubDataStatus): {
  label: string;
  detail: string;
} {
  if (status.source === "live") {
    return {
      label: "GitHub API · hourly refresh",
      detail: status.fetchedAt
        ? `Fetched ${formatTimestamp(status.fetchedAt)}`
        : "Fetched from the GitHub API",
    };
  }
  if (status.source === "cache") {
    return {
      label: "Cached GitHub data · hourly refresh",
      detail: status.fetchedAt
        ? `Fetched ${formatTimestamp(status.fetchedAt)}; refreshed hourly`
        : "Refreshed hourly",
    };
  }
  return {
    label: "Snapshot · GitHub unavailable",
    detail: status.snapshotAt
      ? `Verified snapshot ${status.snapshotAt}`
      : "Verified snapshot",
  };
}

function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
  });
}
