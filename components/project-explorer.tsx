"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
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
  }

  return (
    <section aria-labelledby="explorer-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 md:px-8 lg:pb-28">
        <h2 id="explorer-title" className="sr-only">
          Project explorer
        </h2>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <label
              htmlFor="project-search"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              Search
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, summary, or stack"
                autoComplete="off"
                className="min-h-12 w-full border border-line bg-surface pl-11 pr-12 text-[15px] text-paper placeholder:text-muted focus-visible:border-accent"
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
                htmlFor="project-sort"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                Sort
              </label>
              <select
                id="project-sort"
                value={sort}
                onChange={(event) => setSort(event.target.value as ProjectSort)}
                className="mt-2 block min-h-12 border border-line bg-surface px-3 text-sm text-paper focus-visible:border-accent"
              >
                {projectSorts.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Showing
              </p>
              <p
                role="status"
                aria-live="polite"
                aria-atomic="true"
                className="mt-2 flex min-h-12 items-center border-b border-line pb-1 font-mono text-[11px] uppercase tracking-[0.12em] text-paper"
              >
                {resultLabel}
              </p>
            </div>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter projects by discipline"
          className="mt-6 flex flex-wrap gap-2"
        >
          {projectFilters.map((option) => {
            const active = filter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.value)}
                className={`inline-flex min-h-11 items-center border px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-paper"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {results.length > 0 ? (
          <ol className="mt-10 border-t border-line">
            {results.map((project, index) => {
              const status = statusMeta[project.status];
              const repository = project.links.find(
                (link) => link.kind === "repository",
              );

              return (
                <li key={project.slug} className="border-b border-line">
                  <article className="project-row py-8 lg:py-10">
                    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
                      <div className="md:col-span-7 lg:col-span-8">
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                            {project.year}
                          </span>
                          <StatusBadge label={status.label} tone={status.tone} />
                        </div>

                        <h3 className="mt-4 font-serif text-[clamp(1.9rem,3vw,2.9rem)] leading-[1] tracking-[-0.025em]">
                          <Link
                            href={`/projects/${project.slug}`}
                            className="transition-colors duration-200 hover:text-accent"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.65] text-muted">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-4 border-t border-line pt-4">
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                              Stack
                            </p>
                            <div className="mt-1">
                              <TechList items={project.stack} />
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                              Visibility
                            </p>
                            <p className="mt-1 text-sm text-paper">
                              {visibilityMeta[project.visibility]}
                            </p>
                          </div>
                        </div>

                        <dl className="mt-4 grid gap-x-6 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
                          <div>
                            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                              Disciplines
                            </dt>
                            <dd className="mt-1 text-sm leading-[1.5] text-paper">
                              {project.categories
                                .map((category) => categoryMeta[category])
                                .join(" · ")}
                            </dd>
                          </div>
                          <div>
                            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                              Role
                            </dt>
                            <dd className="mt-1 text-sm leading-[1.5] text-paper">
                              {project.role} · {project.attribution}
                            </dd>
                          </div>
                        </dl>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {repository ? (
                            <a
                              href={repository.href}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                            >
                              {repository.label}
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            </a>
                          ) : null}
                          <Link
                            href={`/projects/${project.slug}`}
                            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                          >
                            View case study
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>

                      {project.media && !("poster" in project.media) ? (
                        <figure className="md:col-span-5 lg:col-span-4 md:order-last">
                          <div
                            className="project-media relative overflow-hidden border border-line bg-surface"
                            style={{ aspectRatio: "4 / 3" }}
                          >
                            <Image
                              src={project.media.src}
                              alt={project.media.alt}
                              fill
                              loading="lazy"
                              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
                              className="object-cover"
                              style={{
                                objectPosition: project.media.objectPosition,
                              }}
                            />
                          </div>
                        </figure>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        ) : (
          <div className="mt-10 max-w-[52ch] border-y border-line py-12">
            <p className="font-serif text-[2rem] leading-tight tracking-[-0.02em]">
              No projects match.
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-muted">
              Try a broader search, another discipline, or reset the explorer.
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
