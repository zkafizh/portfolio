import type {
  RepositoryStatistics,
  RepositorySummary,
} from "@/content/github-types";

/** Repositories that must never appear in the public portfolio dataset. */
export const EXCLUDED_REPOSITORIES: Record<string, true> = {
  finspace: true,
  "qr-flow": true,
  qrflow: true,
};

interface RawRepository {
  id?: unknown;
  name?: unknown;
  description?: unknown;
  html_url?: unknown;
  homepage?: unknown;
  language?: unknown;
  stargazers_count?: unknown;
  forks_count?: unknown;
  topics?: unknown;
  fork?: unknown;
  archived?: unknown;
  size?: unknown;
  created_at?: unknown;
  updated_at?: unknown;
  pushed_at?: unknown;
  license?: { spdx_id?: unknown } | null;
  default_branch?: unknown;
}

function text(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function safeHttpsUrl(value: unknown): string | null {
  const raw = text(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

/**
 * Validate and normalize one raw GitHub API repository object.
 * Returns null for malformed, restricted, or empty repositories.
 * Descriptions and topics are untrusted text: they are returned as plain
 * strings and must never be rendered as HTML.
 */
export function normalizeRepository(
  raw: unknown,
): RepositorySummary | null {
  if (typeof raw !== "object" || raw === null) return null;
  const repo = raw as RawRepository;
  const name = text(repo.name);
  const htmlUrl = safeHttpsUrl(repo.html_url);
  if (!name || !htmlUrl) return null;
  if (EXCLUDED_REPOSITORIES[name.toLocaleLowerCase("en")]) return null;
  // Empty repositories (no content) are excluded from the showcase.
  if (count(repo.size) === 0) return null;

  const topics = Array.isArray(repo.topics)
    ? repo.topics.filter(
        (topic): topic is string => typeof topic === "string",
      )
    : [];

  return {
    id: count(repo.id),
    name,
    description: text(repo.description),
    htmlUrl,
    homepage: safeHttpsUrl(repo.homepage),
    primaryLanguage: text(repo.language),
    stars: count(repo.stargazers_count),
    forks: count(repo.forks_count),
    topics: topics.slice(0, 20),
    isFork: repo.fork === true,
    isArchived: repo.archived === true,
    createdAt: text(repo.created_at) ?? "",
    updatedAt: text(repo.updated_at) ?? "",
    pushedAt: text(repo.pushed_at) ?? "",
    license: text(repo.license?.spdx_id),
    defaultBranch: text(repo.default_branch),
  };
}

export function computeStatistics(
  publicRepos: number,
  repositories: readonly RepositorySummary[],
): RepositoryStatistics {
  const originals = repositories.filter((repo) => !repo.isFork);
  const languageCounts = new Map<string, number>();
  for (const repo of repositories) {
    if (repo.primaryLanguage) {
      languageCounts.set(
        repo.primaryLanguage,
        (languageCounts.get(repo.primaryLanguage) ?? 0) + 1,
      );
    }
  }
  return {
    publicRepos,
    displayedRepos: repositories.length,
    originalRepos: originals.length,
    forkRepos: repositories.length - originals.length,
    archivedRepos: repositories.filter((repo) => repo.isArchived).length,
    totalStarsOriginals: originals.reduce((sum, repo) => sum + repo.stars, 0),
    totalForksOriginals: originals.reduce((sum, repo) => sum + repo.forks, 0),
    languageDistribution: [...languageCounts.entries()]
      .map(([language, count]) => ({ language, count }))
      .sort(
        (a, b) => b.count - a.count || a.language.localeCompare(b.language),
      ),
  };
}
