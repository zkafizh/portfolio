"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import type { StageProject } from "@/lib/portfolio-data";
import { useEffect, useMemo, useRef, useState } from "react";

const two = (value: number) => String(value).padStart(2, "0");
const isSvg = (src: string) => /\.svg($|\?)/i.test(src);

export function ProjectStage({ projects }: { projects: StageProject[] }) {
  const [activeSlug, setActiveSlug] = useState(projects[0]?.slug ?? "");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const filtered = useMemo(() => {
    const tokens = query
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);
    if (tokens.length === 0) return projects;
    return projects.filter((project) => {
      const haystack = [
        project.title,
        project.summary,
        project.year,
        project.statusLabel,
        project.visibility,
        ...project.categories,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    });
  }, [projects, query]);

  const shown =
    filtered.find((project) => project.slug === activeSlug) ??
    filtered[0] ??
    null;
  const shownNumber = shown
    ? projects.findIndex((project) => project.slug === shown.slug) + 1
    : 0;

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (
        event.key !== "/" ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      searchRef.current?.focus();
      searchRef.current?.select();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  function maybeRevealPanel() {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 760px)").matches) return;
    const panel = panelRef.current;
    if (!panel) return;
    const rect = panel.getBoundingClientRect();
    if (rect.top > window.innerHeight - 180) {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      panel.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "start",
      });
    }
  }

  function selectProject(slug: string, reveal = false) {
    setActiveSlug(slug);
    if (reveal) maybeRevealPanel();
  }

  function handleTabKeys(event: React.KeyboardEvent<HTMLDivElement>) {
    const keys = [
      "ArrowDown",
      "ArrowUp",
      "ArrowLeft",
      "ArrowRight",
      "Home",
      "End",
    ];
    if (!keys.includes(event.key) || filtered.length === 0) return;
    event.preventDefault();
    const current = filtered.findIndex(
      (project) => project.slug === shown?.slug,
    );
    let next = current < 0 ? 0 : current;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (current + 1) % filtered.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (current - 1 + filtered.length) % filtered.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = filtered.length - 1;
    }
    const nextProject = filtered[next];
    if (!nextProject) return;
    setActiveSlug(nextProject.slug);
    window.requestAnimationFrame(() => {
      tabRefs.current[nextProject.slug]?.focus();
    });
  }

  function resetFilter() {
    setQuery("");
    window.requestAnimationFrame(() => searchRef.current?.focus());
  }

  return (
    <div className="ph-stage">
      <div className="ph-stage-index">
        <div className="ph-search-wrap">
          <label htmlFor="ph-stage-search" className="sr-only">
            Search projects
          </label>
          <Search className="ph-search-icon" aria-hidden="true" />
          <input
            ref={searchRef}
            id="ph-stage-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                setQuery("");
              }
            }}
            placeholder="Search builds"
            autoComplete="off"
            spellCheck={false}
            aria-describedby="ph-stage-count"
            className="ph-search-input"
          />
          {query ? (
            <button
              type="button"
              className="ph-search-clear"
              aria-label="Clear search"
              onClick={resetFilter}
            >
              <X aria-hidden="true" />
            </button>
          ) : (
            <kbd className="ph-kbd ph-search-kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </div>

        <div className="ph-index-meta">
          <p className="ph-label">Project index</p>
          <p
            id="ph-stage-count"
            className="ph-index-count"
            aria-live="polite"
          >
            {filtered.length} of {projects.length} builds
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Projects"
          aria-orientation="vertical"
          className="ph-tabs"
          onKeyDown={handleTabKeys}
        >
          {filtered.map((project) => {
            const fullIndex = projects.findIndex(
              (item) => item.slug === project.slug,
            );
            const selected = shown?.slug === project.slug;
            return (
              <button
                key={project.slug}
                ref={(node) => {
                  tabRefs.current[project.slug] = node;
                }}
                id={`ph-tab-${project.slug}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="ph-stage-panel"
                tabIndex={selected ? 0 : -1}
                className={`ph-tab${selected ? " is-selected" : ""}`}
                onClick={() => selectProject(project.slug, true)}
              >
                <span className="ph-tab-num">{two(fullIndex + 1)}</span>
                <span className="ph-tab-body">
                  <span className="ph-tab-title">{project.title}</span>
                  <span className="ph-tab-meta">
                    {project.categories[0]} · {project.year}
                  </span>
                </span>
                <span
                  className={`ph-tab-dot ph-tone-${project.statusTone}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        <div className="ph-index-foot">
          <p className="ph-index-hint">
            <kbd className="ph-kbd">↑</kbd>
            <kbd className="ph-kbd">↓</kbd> browse <span>·</span>{" "}
            <kbd className="ph-kbd">/</kbd> search
          </p>
          <Link href="/projects" className="ph-index-all">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div
        ref={panelRef}
        id="ph-stage-panel"
        role="tabpanel"
        aria-labelledby={shown ? `ph-tab-${shown.slug}` : undefined}
        tabIndex={0}
        className="ph-plate"
      >
        {shown ? (
          <div key={shown.slug} className="ph-plate-inner">
            <div className="ph-plate-meta">
              <span className="ph-plate-index">
                {two(shownNumber)} <span aria-hidden="true">/</span>{" "}
                {two(projects.length)}
              </span>
              <span>{shown.categories.join(" · ")}</span>
              <span className={`ph-badge ph-badge--${shown.statusTone}`}>
                <i aria-hidden="true" />
                {shown.statusLabel}
              </span>
              <span className="ph-plate-year">
                {shown.year} · {shown.visibility}
              </span>
            </div>

            <h3 className="ph-plate-title">{shown.title}</h3>
            <p className="ph-plate-deck">{shown.summary}</p>

            <div className="ph-plate-grid">
              <figure
                className={`ph-figure${shown.portrait ? " is-portrait" : ""}`}
              >
                {shown.media ? (
                  <>
                    <div
                      className="ph-figure-frame"
                      style={{ aspectRatio: shown.media.aspect }}
                    >
                      {shown.media.kind === "video" ? (
                        <video
                          controls
                          preload="none"
                          playsInline
                          poster={shown.media.poster}
                          width={shown.media.width}
                          height={shown.media.height}
                          aria-label={shown.media.alt}
                          className="ph-figure-img"
                        >
                          <source src={shown.media.src} type="video/mp4" />
                        </video>
                      ) : isSvg(shown.media.src) ? (
                        // SVG diagrams pass through untouched; raster captures
                        // use the Next image optimizer with responsive sizes.
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          key={`${shown.slug}-media`}
                          src={shown.media.src}
                          alt={shown.media.alt}
                          width={shown.media.width}
                          height={shown.media.height}
                          loading={shownNumber === 1 ? "eager" : "lazy"}
                          decoding="async"
                          draggable={false}
                          style={{
                            objectPosition: shown.media.objectPosition,
                          }}
                        />
                      ) : (
                        <Image
                          key={`${shown.slug}-media`}
                          src={shown.media.src}
                          alt={shown.media.alt}
                          fill
                          sizes={
                            shown.portrait
                              ? "(min-width: 1024px) 330px, 70vw"
                              : "(min-width: 1024px) 520px, 94vw"
                          }
                          loading={shownNumber === 1 ? "eager" : "lazy"}
                          decoding="async"
                          draggable={false}
                          style={{
                            objectPosition: shown.media.objectPosition,
                          }}
                        />
                      )}
                    </div>
                    <figcaption className="ph-figure-caption">
                      <span>Fig. {two(shownNumber)}</span>
                      <span>{shown.media.caption}</span>
                    </figcaption>
                  </>
                ) : (
                  <div className="ph-nomedia">
                    <p className="ph-nomedia-num" aria-hidden="true">
                      {two(shownNumber)}
                    </p>
                    <p className="ph-label">No public screenshot</p>
                    <p>
                      No publishable capture is available for this build. The
                      case study states the simulation boundary plainly.
                    </p>
                  </div>
                )}
              </figure>

              <div className="ph-plate-detail">
                <div className="ph-metric">
                  <p className="ph-metric-value">{shown.metricValue}</p>
                  <div>
                    <p className="ph-metric-label">{shown.metricLabel}</p>
                    <p className="ph-metric-detail">{shown.metricDetail}</p>
                  </div>
                </div>

                <div className="ph-evidence">
                  <p className="ph-label">Evidence</p>
                  <ul>
                    {shown.evidence.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <p className="ph-stack">
                  <span className="ph-label">Stack</span>
                  <span>{shown.stack.join(" / ")}</span>
                </p>

                <div className="ph-plate-actions">
                  <Link
                    href={`/projects/${shown.slug}`}
                    className="ph-btn ph-btn-primary ph-btn-sm"
                  >
                    Read case study
                    <ArrowRight aria-hidden="true" />
                  </Link>
                  {shown.repository ? (
                    <a
                      href={shown.repository.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="ph-btn ph-btn-secondary ph-btn-sm"
                    >
                      {shown.repository.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                  {shown.release ? (
                    <a
                      href={shown.release.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="ph-plate-textlink"
                    >
                      {shown.release.label}
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  ) : null}
                </div>

                <p className="ph-plate-note">
                  {shown.role} · {shown.attribution}.
                  {shown.note ? ` ${shown.note}` : ""}
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="ph-plate-empty">
            <p className="ph-plate-empty-title">
              No build matches “{query}”.
            </p>
            <p>
              Try a discipline such as game, mobile, or AI, or clear the search
              to browse all {projects.length} builds.
            </p>
            <button
              type="button"
              className="ph-btn ph-btn-secondary ph-btn-sm"
              onClick={resetFilter}
            >
              <RotateCcw aria-hidden="true" />
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
