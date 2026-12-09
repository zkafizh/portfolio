export interface GitHubProfile {
  login: string;
  name?: string;
  htmlUrl: string;
  publicRepos: number;
  followers?: number;
  following?: number;
}

export interface RepositorySummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  primaryLanguage: string | null;
  stars: number;
  forks: number;
  topics: string[];
  isFork: boolean;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  license: string | null;
  defaultBranch: string | null;
}

export interface RepositoryLanguage {
  name: string;
  bytes: number;
}

export interface RepositoryStatistics {
  publicRepos: number;
  displayedRepos: number;
  originalRepos: number;
  forkRepos: number;
  archivedRepos: number;
  totalStarsOriginals: number;
  totalForksOriginals: number;
  languageDistribution: Array<{ language: string; count: number }>;
}

export type GitHubDataSource = "live" | "cache" | "fallback";

export interface GitHubDataStatus {
  source: GitHubDataSource;
  fetchedAt: string | null;
  snapshotAt: string | null;
  message: string | null;
}

export interface GitHubDataset {
  profile: GitHubProfile;
  repositories: RepositorySummary[];
  statistics: RepositoryStatistics;
  status: GitHubDataStatus;
}
