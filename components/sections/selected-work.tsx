import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { TechList } from "@/components/tech-list";
import { featuredProjects, projects as allProjects } from "@/content/projects";
import {
  categoryMeta,
  statusMeta,
  visibilityMeta,
} from "@/lib/projects";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t-0 border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:py-24">
        <SectionHeading
          index="01"
          label="Projects"
          title={<span id="work-title">Selected work.</span>}
          lede="Real-world ideas, built into software. A collection of projects across software engineering, AI automation, and creative technology."
        />

        <div className="mt-10 border-t border-line lg:mt-14">
          {featuredProjects.map((project, index) => {
            const status = statusMeta[project.status];
            const repository = project.links.find(
              (link) => link.kind === "repository",
            );
            const mediaFirst = index % 2 === 0;

            return (
              <article
                key={project.slug}
                className="project-row border-b border-line py-8 lg:py-14"
                aria-labelledby={`${project.slug}-title`}
              >
                <div className="grid gap-6 md:grid-cols-12 md:items-start md:gap-8 lg:gap-10">
                  <div
                    className={
                      mediaFirst
                        ? "md:col-span-6 lg:col-span-7"
                        : "md:order-2 md:col-span-6 lg:col-span-7"
                    }
                  >
                    {project.media ? (
                      <ProjectMedia
                        media={project.media}
                        sizes="(min-width: 1024px) 56vw, (min-width: 768px) 50vw, 100vw"
                      />
                    ) : null}
                  </div>

                  <div
                    className={
                      mediaFirst
                        ? "md:col-span-6 lg:col-span-5"
                        : "md:order-1 md:col-span-6 lg:col-span-5"
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {project.categories
                          .map((category) => categoryMeta[category])
                          .join(" · ")}
                      </p>
                      <StatusBadge label={status.label} tone={status.tone} />
                    </div>

                    <h3
                      id={`${project.slug}-title`}
                      className="mt-5 font-serif text-[clamp(2.1rem,3.6vw,3.5rem)] leading-[0.98] tracking-[-0.025em]"
                    >
                      <Link
                        href={`/projects/${project.slug}`}
                        className="transition-colors duration-200 hover:text-accent"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-muted">
                      {project.summary}
                    </p>

                    <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line pt-4">
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                          Year
                        </dt>
                        <dd className="mt-1 text-sm text-paper">{project.year}</dd>
                      </div>
                      <div>
                        <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                          Visibility
                        </dt>
                        <dd className="mt-1 text-sm text-paper">
                          {visibilityMeta[project.visibility]}
                        </dd>
                      </div>
                      <div className="col-span-2">
                        <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                          Role
                        </dt>
                        <dd className="mt-1 text-sm text-paper">
                          {project.role} · {project.attribution}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-5">
                      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                        Stack
                      </p>
                      <TechList items={project.stack} />
                    </div>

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

                    <details className="case-study mt-5 border-t border-line pt-4">
                      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-paper">
                        <span>Evidence & notes</span>
                        <Plus
                          className="case-study-icon h-3.5 w-3.5 transition-transform duration-200"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="mt-4 space-y-4">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                            Evidence
                          </p>
                          <ul className="mt-2 space-y-2 text-sm leading-[1.55] text-muted">
                            {project.evidence.map((item) => (
                              <li key={item} className="flex gap-3">
                                <span
                                  className="mt-[0.65em] h-px w-3 shrink-0 bg-line-strong"
                                  aria-hidden="true"
                                />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        {project.note ? (
                          <div>
                            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                              Publication note
                            </p>
                            <p className="mt-2 max-w-[46ch] text-sm leading-[1.55] text-muted">
                              {project.note}
                            </p>
                          </div>
                        ) : null}
                      </div>
                    </details>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 border-b border-line pb-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-sm leading-[1.55] text-muted">
            {allProjects.length} projects in the archive, including private,
            local, and academic builds.
          </p>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
          >
            Browse all projects
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
