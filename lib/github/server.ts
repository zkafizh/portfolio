"server-only";

import {
  githubFallback,
  githubFallbackSnapshotAt,
} from "@/content/github-fallback";
import type {
  GitHubDataStatus,
  GitHubDataset,
  GitHubProfile,
  RepositorySummary,
} from "@/content/github-types";
import {
  computeStatistics,
  normalizeRepository,
  safeHttpsUrl,
} from "@/lib/github/normalize";

const LOGIN = "zkafizh";
const API_BASE = "https://api.github.com";
const USER_AGENT = "portfolio-v2-github-integration";
const REQUEST_TIMEOUT_MS = 8000;
const MAX_PAGES = 5;
const REVALIDATE_SECONDS = 3600;

function text(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function count(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function fallbackDataset(message: string): GitHubDataset {
  const repositories: RepositorySummary[] = githubFallback.map((repo) => ({
    id: 0,
    name: repo.name,
    description: repo.description,
    htmlUrl: repo.url,
    homepage: null,
    primaryLanguage: repo.language || null,
    stars: repo.stars,
    forks: repo.forks,
    topics: repo.topics,
    isFork: repo.isFork,
    isArchived: repo.isArchived,
    createdAt: "",
    updatedAt: repo.updatedAt,
    pushedAt: "",
    license: null,
    defaultBranch: null,
  }));
  return {
    profile: {
      login: LOGIN,
      htmlUrl: `https://github.com/${LOGIN}`,
      publicRepos: repositories.length,
    },
    repositories,
    statistics: computeStatistics(repositories.length, repositories),
    status: {
      source: "fallback",
      fetchedAt: null,
      snapshotAt: githubFallbackSnapshotAt,
      message,
    },
  };
}

function buildDataset(
  profile: GitHubProfile,
  repositories: RepositorySummary[],
  source: GitHubDataStatus["source"],
  message: string | null,
): GitHubDataset {
  const sorted = [...repositories].sort((a, b) =>
    (b.pushedAt || b.updatedAt).localeCompare(a.pushedAt || a.updatedAt),
  );
  return {
    profile,
    repositories: sorted,
    statistics: computeStatistics(profile.publicRepos, sorted),
    status: {
      source,
      fetchedAt: new Date().toISOString(),
      snapshotAt: source === "fallback" ? githubFallbackSnapshotAt : null,
      message,
    },
  };
}

interface FetchResult {
  status: number;
  data: unknown;
  retryAfterSeconds: number | null;
}

async function fetchJson(path: string): Promise<FetchResult> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": USER_AGENT,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  const { promise, resolve } = Promise.withResolvers<FetchResult>();
  void (async () => {
    try {
      const response = await fetch(`${API_BASE}${path}`, {
        headers,
        signal: controller.signal,
        next: { revalidate: REVALIDATE_SECONDS },
      });
      const retryAfter = response.headers.get("retry-after");
      const retryAfterSeconds = retryAfter ? Number(retryAfter) : null;
      const body = await response.text();
      let data: unknown = null;
      if (body) {
        try {
          data = JSON.parse(body);
        } catch {
          data = null;
        }
      }
      resolve({
        status: response.status,
        data,
        retryAfterSeconds: Number.isFinite(retryAfterSeconds)
          ? retryAfterSeconds
          : null,
      });
    } catch (error) {
      resolve({
        status: error instanceof Error && error.name === "AbortError" ? 0 : -1,
        data: null,
        retryAfterSeconds: null,
      });
    } finally {
      clearTimeout(timer);
    }
  })();
  return promise;
}

async function fetchWithRetry(path: string): Promise<FetchResult> {
  let result = await fetchJson(path);
  if (result.status >= 500 || result.status === 429) {
    const { promise, resolve } = Promise.withResolvers<void>();
    setTimeout(
      resolve,
      Math.min((result.retryAfterSeconds ?? 1) * 1000, 5000),
    );
    await promise;
    result = await fetchJson(path);
  }
  return result;
}

/**
 * Server-only GitHub dataset for the fixed `zkafizh` account.
 *
 * Cache behavior (Next.js 16): each `fetch` uses
 * `next: { revalidate: 3600 }`, so GitHub is contacted at most about once
 * per hour per deployment instance rather than per visitor. No ETag
 * handling is implemented because the fetch cache already bounds request
 * volume; adding conditional requests would complicate the fallback path.
 * Token is read only here on the server and never returned.
 */
export async function getGitHubDataset(): Promise<GitHubDataset> {
  try {
    const userResult = await fetchWithRetry(`/users/${LOGIN}`);
    if (userResult.status === 403 || userResult.status === 429) {
      return fallbackDataset(
        "GitHub rate limit reached; showing the latest snapshot.",
      );
    }
    if (
      userResult.status !== 200 ||
      typeof userResult.data !== "object" ||
      userResult.data === null ||
      Array.isArray(userResult.data)
    ) {
      return fallbackDataset(
        "GitHub profile request failed; showing the latest snapshot.",
      );
    }
    const rawUser = userResult.data as Record<string, unknown>;
    const profile: GitHubProfile = {
      login: text(rawUser.login) ?? LOGIN,
      name: text(rawUser.name) ?? undefined,
      htmlUrl:
        safeHttpsUrl(rawUser.html_url) ?? `https://github.com/${LOGIN}`,
      publicRepos: count(rawUser.public_repos),
      followers: count(rawUser.followers),
      following: count(rawUser.following),
    };

    const repositories: RepositorySummary[] = [];
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const result = await fetchWithRetry(
        `/users/${LOGIN}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`,
      );
      if (result.status === 403 || result.status === 429) {
        return repositories.length
          ? buildDataset(
              profile,
              repositories,
              "cache",
              "Repository list was truncated by a rate limit.",
            )
          : fallbackDataset(
              "GitHub rate limit reached; showing the latest snapshot.",
            );
      }
      if (result.status !== 200 || !Array.isArray(result.data)) {
        return repositories.length
          ? buildDataset(
              profile,
              repositories,
              "cache",
              "Repository list was truncated; showing partial data.",
            )
          : fallbackDataset(
              "GitHub repository request failed; showing the latest snapshot.",
            );
      }
      for (const item of result.data) {
        const normalized = normalizeRepository(item);
        if (normalized) repositories.push(normalized);
      }
      if (result.data.length < 100) break;
    }

    if (repositories.length === 0) {
      return fallbackDataset(
        "No eligible public repositories were returned; showing the latest snapshot.",
      );
    }

    return buildDataset(profile, repositories, "live", null);
  } catch {
    return fallbackDataset(
      "GitHub request failed; showing the latest snapshot.",
    );
  }
}
