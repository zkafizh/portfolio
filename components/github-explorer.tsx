"use client";

import Link from "next/link";
import { ChevronDown, Search, X } from "lucide-react";
import { useMemo, useRef, useState } from "react";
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
  const searchRef = useRef<HTMLInputElement>(null);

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
    searchRef.current?.focus();
  }

  return (
    <section aria-labelledby="github-explorer-title" className="page-section page-section-tight">
      <div className="page-wrap">
        <h2 id="github-explorer-title" className="sr-only">
          Repository explorer
        </h2>

        <div className="toolbar">
          <div className="toolbar-grid toolbar-grid-repos">
            <div className="field">
              <label htmlFor="repo-search" className="field-label">
                Search repositories
              </label>
              <div className="search-wrap">
                <Search className="search-icon" aria-hidden="true" />
                <input
                  ref={searchRef}
                  id="repo-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Name, description, language, or topic"
                  autoComplete="off"
                  className="input search-input"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="search-clear"
                  >
                    <X aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="field">
              <label htmlFor="repo-language" className="field-label">
                Language
              </label>
              <div className="select-wrap">
                <select
                  id="repo-language"
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="input select-input"
                >
                  <option value="all">All languages</option>
                  {languages.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown className="select-icon" aria-hidden="true" />
              </div>
            </div>

            <div className="field">
              <label htmlFor="repo-sort" className="field-label">
                Sort
              </label>
              <div className="select-wrap">
                <select
                  id="repo-sort"
                  value={sort}
                  onChange={(event) =>
                    setSort(event.target.value as RepoSort)
                  }
                  className="input select-input"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="select-icon" aria-hidden="true" />
              </div>
            </div>

            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="result-count toolbar-result"
            >
              {resultLabel}
            </p>
          </div>

          <div className="filter-row">
            <span id="repo-kind-label" className="filter-label">
              Kind
            </span>
            <div
              role="group"
              aria-labelledby="repo-kind-label"
              className="filter-chips"
            >
              {kindOptions.map((option) => {
                const active = kind === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setKind(option.value)}
                    className="chip"
                  >
                    {option.label}
                    <span className="chip-count">{counts[option.value]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {results.length > 0 ? (
          <ul className="gh-list">
            {results.map((repo) => {
              const caseSlug = caseStudySlugFor(repo.name);
              return (
                <li key={repo.id || repo.name} className="gh-item">
                  <article className="gh-row">
                    <div className="gh-row-head">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="gh-name"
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
                      <span className="gh-lang">
                        {repo.primaryLanguage ?? "Unknown language"}
                      </span>
                      <span className="gh-pushed">
                        {repo.pushedAt ? "Pushed" : "Updated"}{" "}
                        {formatRepoDate(repo)}
                      </span>
                    </div>

                    {repo.description ? (
                      <p className="gh-desc">{repo.description}</p>
                    ) : (
                      <p className="gh-desc is-empty">
                        No description provided.
                      </p>
                    )}

                    <dl className="gh-facts">
                      <div>
                        <dt>Stars</dt>
                        <dd>{repo.stars}</dd>
                      </div>
                      <div>
                        <dt>Forks</dt>
                        <dd>{repo.forks}</dd>
                      </div>
                      {repo.license ? (
                        <div>
                          <dt>License</dt>
                          <dd>{repo.license}</dd>
                        </div>
                      ) : null}
                      {repo.topics.length > 0 ? (
                        <div>
                          <dt>Topics</dt>
                          <dd className="gh-topics">
                            {repo.topics.join(", ")}
                          </dd>
                        </div>
                      ) : null}
                    </dl>

                    <div className="gh-links">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="ph-link-quiet"
                      >
                        GitHub <span aria-hidden="true">↗</span>
                      </a>
                      {repo.homepage ? (
                        <a
                          href={repo.homepage}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="ph-link-quiet"
                        >
                          Demo <span aria-hidden="true">↗</span>
                        </a>
                      ) : null}
                      {caseSlug ? (
                        <Link
                          href={`/projects/${caseSlug}`}
                          className="ph-link-strong"
                        >
                          Case study <span aria-hidden="true">→</span>
                        </Link>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="empty-state">
            <p className="empty-title">No repositories match.</p>
            <p className="empty-copy">
              Try a broader search, another language, or reset the explorer.
            </p>
            <button
              type="button"
              onClick={reset}
              className="ph-btn ph-btn-secondary ph-btn-sm"
            >
              Reset search and filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
