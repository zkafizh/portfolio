"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { StatusBadge } from "@/components/status-badge";
import { TechList } from "@/components/tech-list";
import type { Project } from "@/content/types";
import {
  filterAndSortProjects,
  projectFilters,
  projectSorts,
  type ProjectFilter,
  type ProjectSort,
} from "@/lib/project-index";
import { categoryMeta, statusMeta, visibilityMeta } from "@/lib/projects";

export function ProjectExplorer({ projects }: { projects: readonly Project[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const [sort, setSort] = useState<ProjectSort>("featured");
  const searchRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => filterAndSortProjects(projects, query, filter, sort),
    [projects, query, filter, sort],
  );

  const resultLabel = `${results.length} of ${projects.length} project${
    projects.length === 1 ? "" : "s"
  }`;

  function reset() {
    setQuery("");
    setFilter("all");
    setSort("featured");
    searchRef.current?.focus();
  }

  return (
    <section aria-labelledby="explorer-title" className="page-section page-section-tight">
      <div className="page-wrap">
        <h2 id="explorer-title" className="sr-only">
          Project explorer
        </h2>

        <div className="toolbar">
          <div className="toolbar-grid toolbar-grid-projects">
            <div className="field">
              <label htmlFor="project-search" className="field-label">
                Search projects
              </label>
              <div className="search-wrap">
                <Search className="search-icon" aria-hidden="true" />
                <input
                  ref={searchRef}
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Title, summary, or stack"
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
              <label htmlFor="project-sort" className="field-label">
                Sort
              </label>
              <div className="select-wrap">
                <select
                  id="project-sort"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as ProjectSort)}
                  className="input select-input"
                >
                  {projectSorts.map((option) => (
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
            <span id="discipline-label" className="filter-label">
              Discipline
            </span>
            <div
              role="group"
              aria-labelledby="discipline-label"
              className="filter-chips"
            >
              {projectFilters.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(option.value)}
                    className="chip"
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {results.length > 0 ? (
          <ol className="pl-list">
            {results.map((project, index) => {
              const status = statusMeta[project.status];
              const repository = project.links.find(
                (link) => link.kind === "repository",
              );
              const mediaPortrait = project.media
                ? project.media.width < project.media.height
                : false;

              return (
                <li key={project.slug} className="pl-item">
                  <article className="pl-row">
                    <div className="pl-main">
                      <div className="pl-meta">
                        <span className="pl-num">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="pl-year">{project.year}</span>
                        <StatusBadge label={status.label} tone={status.tone} />
                        <span className="pl-cats">
                          {project.categories
                            .map((category) => categoryMeta[category])
                            .join(" · ")}
                        </span>
                      </div>

                      <h3 className="pl-title">
                        <Link href={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>
                      <p className="pl-summary">{project.summary}</p>

                      <dl className="pl-facts">
                        <div>
                          <dt>Disciplines</dt>
                          <dd>
                            {project.categories
                              .map((category) => categoryMeta[category])
                              .join(" · ")}
                          </dd>
                        </div>
                        <div>
                          <dt>Role</dt>
                          <dd>{project.role}</dd>
                          <dd className="pl-subfact">{project.attribution}</dd>
                        </div>
                        <div>
                          <dt>Visibility</dt>
                          <dd>{visibilityMeta[project.visibility]}</dd>
                        </div>
                      </dl>

                      <div className="pl-stack">
                        <span className="ph-label">Stack</span>
                        <TechList items={project.stack} />
                      </div>

                      <div className="pl-actions">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="ph-btn ph-btn-primary ph-btn-sm"
                        >
                          Read case study
                          <ArrowRight aria-hidden="true" />
                        </Link>
                        {repository ? (
                          <a
                            href={repository.href}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="ph-btn ph-btn-secondary ph-btn-sm"
                          >
                            {repository.label}
                            <ArrowUpRight aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    <div className="pl-media">
                      {project.media ? (
                        <div
                          className={
                            mediaPortrait ? "pl-media-frame is-portrait" : "pl-media-frame"
                          }
                        >
                          <ProjectMedia
                            media={project.media}
                            sizes={
                              mediaPortrait
                                ? "(min-width: 1024px) 260px, 70vw"
                                : "(min-width: 1024px) 34vw, (min-width: 768px) 38vw, 100vw"
                            }
                            showCaption={false}
                          />
                        </div>
                      ) : (
                        <div className="media-empty">
                          <p>
                            No publishable screenshot is available for this
                            build. The case study states the simulation boundary
                            plainly.
                          </p>
                        </div>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="empty-state">
            <p className="empty-title">No projects match.</p>
            <p className="empty-copy">
              Try a broader search, another discipline, or reset the explorer.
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
