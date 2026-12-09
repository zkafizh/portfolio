"use client";

import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { RepositorySummary } from "@/content/github-types";
import { StatusBadge } from "@/components/status-badge";
import {
  caseStudySlugFor,
  filterRepositories,
  formatRepoDate,
  languageOptions,
  sortRepositories,
  type RepoKindFilter,
  type RepoSort,
} from "@/lib/github/display";

const kindOptions: Array<{ value: RepoKindFilter; label: string }> = [
  { value: "all", label: "All" },
  { value: "originals", label: "Originals" },
  { value: "forks", label: "Forks" },
];

const sortOptions: Array<{ value: RepoSort; label: string }> = [
  { value: "recent", label: "Recent activity" },
  { value: "stars", label: "Stars" },
  { value: "name", label: "Name A–Z" },
];

function classification(repo: RepositorySummary): string {
  if (repo.isArchived) return "Archived";
  if (repo.isFork) return "Fork";
  return "Original";
}

export function GitHubExplorer({
  repositories,
}: {
  repositories: readonly RepositorySummary[];
}) {
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("all");
  const [kind, setKind] = useState<RepoKindFilter>("all");
  const [sort, setSort] = useState<RepoSort>("recent");

  const languages = useMemo(
    () => languageOptions(repositories),
    [repositories],
  );

  const results = useMemo(
    () =>
      sortRepositories(
        filterRepositories(repositories, query, language, kind),
        sort,
      ),
    [repositories, query, language, kind, sort],
  );

  const counts = useMemo(() => {
    let originals = 0;
    let forks = 0;
    for (const repo of repositories) {
      if (repo.isFork) forks += 1;
      else originals += 1;
    }
    return { all: repositories.length, originals, forks };
  }, [repositories]);

  const resultLabel = `${results.length} of ${repositories.length} repositories`;

  function reset() {
    setQuery("");
    setLanguage("all");
    setKind("all");
    setSort("recent");
  }

  return (
    <section aria-labelledby="github-explorer-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 md:px-8 lg:pb-28">
        <h2 id="github-explorer-title" className="sr-only">
          Repository explorer
        </h2>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <label
              htmlFor="repo-search"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              Search repositories
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="repo-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Name, description, language, or topic"
                autoComplete="off"
                className="min-h-12 w-full border border-line bg-surface pl-11 pr-12 text-[15px] text-paper placeholder:text-muted/80 focus-visible:border-accent"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-1 top-1 inline-flex h-10 w-10 items-center justify-center text-muted transition-colors duration-200 hover:text-paper"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <div>
              <label
                htmlFor="repo-language"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                Language
              </label>
              <select
                id="repo-language"
                value={language}
                onChange={(event) => setLanguage(event.target.value)}
                className="mt-2 block min-h-12 border border-line bg-surface px-3 text-sm text-paper focus-visible:border-accent"
              >
                <option value="all">All languages</option>
                {languages.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="repo-sort"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                Sort
              </label>
              <select
                id="repo-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as RepoSort)}
                className="mt-2 block min-h-12 border border-line bg-surface px-3 text-sm text-paper focus-visible:border-accent"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="flex min-h-12 items-end border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
            >
              {resultLabel}
            </p>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter repositories by origin"
          className="mt-6 flex flex-wrap gap-2"
        >
          {kindOptions.map((option) => {
            const active = kind === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setKind(option.value)}
                className={`inline-flex min-h-11 items-center gap-2 border px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-paper"
                }`}
              >
                {option.label}
                <span aria-hidden="true" className="text-muted">
                  {counts[option.value]}
                </span>
              </button>
            );
          })}
        </div>

        {results.length > 0 ? (
          <ul className="mt-10 border-t border-line">
            {results.map((repo) => {
              const caseSlug = caseStudySlugFor(repo.name);
              return (
                <li key={repo.id || repo.name} className="border-b border-line">
                  <article className="py-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-mono text-[13px] font-medium text-paper transition-colors duration-200 hover:text-accent"
                      >
                        {repo.name}
                      </a>
                      <StatusBadge
                        label={classification(repo)}
                        tone={
                          repo.isArchived
                            ? "muted"
                            : repo.isFork
                              ? "accent"
                              : "success"
                        }
                      />
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {repo.primaryLanguage ?? "Unknown language"}
                      </span>
                      <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {repo.pushedAt ? "Pushed" : "Updated"}{" "}
                        {formatRepoDate(repo)}
                      </span>
                    </div>

                    {repo.description ? (
                      <p className="mt-3 max-w-[72ch] text-[15px] leading-[1.65] text-muted">
                        {repo.description}
                      </p>
                    ) : (
                      <p className="mt-3 text-sm italic text-muted">
                        No description provided.
                      </p>
                    )}

                    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      <div className="flex gap-2">
                        <dt>Stars</dt>
                        <dd className="text-paper normal-case tracking-normal">{repo.stars}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt>Forks</dt>
                        <dd className="text-paper normal-case tracking-normal">{repo.forks}</dd>
                      </div>
                      {repo.license ? (
                        <div className="flex gap-2">
                          <dt>License</dt>
                          <dd className="text-paper normal-case tracking-normal">{repo.license}</dd>
                        </div>
                      ) : null}
                      {repo.topics.length > 0 ? (
                        <div className="flex gap-2">
                          <dt>Topics</dt>
                          <dd className="normal-case tracking-normal text-muted">
                            {repo.topics.join(", ")}
                          </dd>
                        </div>
                      ) : null}
                    </dl>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      {repo.homepage ? (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                        >
                          Demo
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {caseSlug ? (
                        <Link
                          href={`/projects/${caseSlug}`}
                          className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                        >
                          Case study
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-10 max-w-[52ch] border-y border-line py-12">
            <p className="font-serif text-[2rem] leading-tight tracking-[-0.02em]">
              No repositories match.
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-muted">
              Try a broader search, another language, or reset the explorer.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-11 items-center border border-line px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Reset search and filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
