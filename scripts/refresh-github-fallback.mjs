#!/usr/bin/env node
// Manually invoked generator for content/github-fallback.ts.
//
//   node scripts/refresh-github-fallback.mjs            # fetch, validate, write
//   node scripts/refresh-github-fallback.mjs --dry-run  # validate only
//   GITHUB_TOKEN=... node scripts/refresh-github-fallback.mjs
//
// Mirrors the eligibility and normalization rules in lib/github/normalize.ts:
// - fixed public account zkafizh only (users/zkafizh, type=owner -> public repos)
// - restricted names (FinSpace, QR Flow) and empty repositories are excluded
// - forks and archived repositories are kept and classified, not hidden
// - HTTPS html_url required; homepage must be HTTPS when present
// - topics are capped at 20 and treated as plain strings
// - never reads or serializes credentials into the snapshot
//
// If the live API cannot be verified, the script exits non-zero without
// touching content/github-fallback.ts.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LOGIN = "zkafizh";
const API_BASE = "https://api.github.com";
const USER_AGENT = "portfolio-v3-github-fallback-refresh";
const REQUEST_TIMEOUT_MS = 15000;
const MAX_PAGES = 5;
const OUT_FILE = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "content",
  "github-fallback.ts",
);

const EXCLUDED_REPOSITORIES = new Set(["finspace", "qr-flow", "qrflow"]);

const dryRun = process.argv.includes("--dry-run");

function text(value) {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function integer(value) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? Math.trunc(value)
    : null;
}

function safeHttpsUrl(value) {
  const raw = text(value);
  if (!raw) return null;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

function isoDate(value) {
  const raw = text(value);
  if (!raw) return null;
  const date = new Date(raw);
  if (Number.isNaN(date.getTime())) return null;
  return date.toISOString().slice(0, 10);
}

function authHeaders() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": USER_AGENT,
    "X-GitHub-Api-Version": "2022-11-28",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
}

async function fetchJson(pathname) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(`${API_BASE}${pathname}`, {
      headers: authHeaders(),
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`GitHub API ${pathname} returned HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

function normalizeRepository(raw) {
  if (typeof raw !== "object" || raw === null) return null;
  const name = text(raw.name);
  const htmlUrl = safeHttpsUrl(raw.html_url);
  if (!name || !htmlUrl) return null;
  if (EXCLUDED_REPOSITORIES.has(name.toLocaleLowerCase("en"))) return null;
  if (raw.size === 0) return null;

  const url = new URL(htmlUrl);
  if (url.hostname !== "github.com" || !url.pathname.startsWith(`/${LOGIN}/`)) {
    throw new Error(`Repository URL escaped the ${LOGIN} account: ${htmlUrl}`);
  }

  const stars = integer(raw.stargazers_count);
  const forks = integer(raw.forks_count);
  const pushedAt = isoDate(raw.pushed_at);
  const updatedAt = isoDate(raw.updated_at);
  if (stars === null || forks === null || !pushedAt || !updatedAt) {
    throw new Error(`Repository ${name} has invalid metadata`);
  }

  const topics = Array.isArray(raw.topics)
    ? raw.topics.filter((topic) => typeof topic === "string").slice(0, 20)
    : [];
  const homepageRaw = text(raw.homepage);
  const homepage = homepageRaw ? safeHttpsUrl(homepageRaw) : null;
  const license =
    raw.license && typeof raw.license === "object"
      ? text(raw.license.spdx_id)
      : null;

  return {
    name,
    description: text(raw.description) ?? "",
    language: text(raw.language) ?? "",
    stars,
    forks,
    updatedAt,
    pushedAt,
    url: htmlUrl,
    homepage,
    topics,
    isFork: raw.fork === true,
    isArchived: raw.archived === true,
    license,
  };
}

function validateSnapshot(snapshotAt, repositories) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(snapshotAt)) {
    throw new Error("Snapshot timestamp is not a UTC date");
  }
  if (repositories.length === 0) {
    throw new Error("No eligible repositories were returned");
  }
  const names = new Set();
  for (const repo of repositories) {
    if (!repo.name || names.has(repo.name)) {
      throw new Error(`Duplicate or empty repository name: ${repo.name}`);
    }
    names.add(repo.name);
    if (EXCLUDED_REPOSITORIES.has(repo.name.toLocaleLowerCase("en"))) {
      throw new Error(`Restricted repository present: ${repo.name}`);
    }
    if (safeHttpsUrl(repo.url) === null) {
      throw new Error(`Invalid repository URL for ${repo.name}`);
    }
    if (repo.homepage !== null && safeHttpsUrl(repo.homepage) === null) {
      throw new Error(`Invalid homepage URL for ${repo.name}`);
    }
    if (!Number.isInteger(repo.stars) || repo.stars < 0) {
      throw new Error(`Invalid star count for ${repo.name}`);
    }
    if (!Number.isInteger(repo.forks) || repo.forks < 0) {
      throw new Error(`Invalid fork count for ${repo.name}`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(repo.pushedAt)) {
      throw new Error(`Invalid pushedAt for ${repo.name}`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(repo.updatedAt)) {
      throw new Error(`Invalid updatedAt for ${repo.name}`);
    }
    if (!Array.isArray(repo.topics) || repo.topics.length > 20) {
      throw new Error(`Invalid topics for ${repo.name}`);
    }
    if (typeof repo.description !== "string" || typeof repo.language !== "string") {
      throw new Error(`Invalid text fields for ${repo.name}`);
    }
    if (typeof repo.isFork !== "boolean" || typeof repo.isArchived !== "boolean") {
      throw new Error(`Invalid classification for ${repo.name}`);
    }
    if (repo.license !== null && typeof repo.license !== "string") {
      throw new Error(`Invalid license for ${repo.name}`);
    }
  }
}

function renderFile(snapshotAt, repositories) {
  return `import type { GitHubRepository } from "./types";

/**
 * Public-only snapshot of ${LOGIN}'s repositories, refreshed ${snapshotAt}
 * from the GitHub API by scripts/refresh-github-fallback.mjs. Used only
 * when live data is unavailable. Private, empty, and restricted
 * repositories (FinSpace, QR Flow) are deliberately excluded. This data
 * must never be labelled live.
 */
export const githubFallbackSnapshotAt = ${JSON.stringify(snapshotAt)};

export const githubFallback: GitHubRepository[] = ${JSON.stringify(repositories, null, 2)};
`;
}

const profile = await fetchJson(`/users/${LOGIN}`);
if (profile?.login?.toLocaleLowerCase("en") !== LOGIN) {
  throw new Error(`Unexpected GitHub profile: ${String(profile?.login)}`);
}

const rawRepositories = [];
for (let page = 1; page <= MAX_PAGES; page += 1) {
  const batch = await fetchJson(
    `/users/${LOGIN}/repos?type=owner&sort=pushed&direction=desc&per_page=100&page=${page}`,
  );
  if (!Array.isArray(batch)) {
    throw new Error(`Unexpected repository payload on page ${page}`);
  }
  rawRepositories.push(...batch);
  if (batch.length < 100) break;
}

const repositories = rawRepositories
  .map(normalizeRepository)
  .filter((repo) => repo !== null)
  .sort(
    (a, b) =>
      b.pushedAt.localeCompare(a.pushedAt) ||
      b.updatedAt.localeCompare(a.updatedAt) ||
      a.name.localeCompare(b.name, "en"),
  );

const snapshotAt = new Date().toISOString().slice(0, 10);
validateSnapshot(snapshotAt, repositories);

const starTotal = repositories
  .filter((repo) => !repo.isFork)
  .reduce((total, repo) => total + repo.stars, 0);

console.log(
  JSON.stringify(
    {
      account: profile.login,
      snapshotAt,
      profilePublicRepos: profile.public_repos,
      eligibleRepositories: repositories.length,
      originalRepositories: repositories.filter((repo) => !repo.isFork).length,
      starsOnOriginals: starTotal,
      repositories: repositories.map((repo) => repo.name),
      dryRun,
    },
    null,
    2,
  ),
);

if (!dryRun) {
  fs.writeFileSync(OUT_FILE, renderFile(snapshotAt, repositories), "utf8");
  console.log(`Wrote ${path.relative(process.cwd(), OUT_FILE)}`);
}
