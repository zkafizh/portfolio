import { ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import { TechList } from "@/components/tech-list";
import { featuredProjects } from "@/content/projects";
import {
  categoryMeta,
  statusMeta,
  visibilityMeta,
} from "@/lib/projects";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 lg:py-28">
        <SectionHeading
          index="01"
          label="Selected work"
          title={
            <span id="work-title">
              Five projects, built to be inspected.
            </span>
          }
          lede="Games, AI tooling, web systems, and mobile. Each entry states what is public, what is private, and what still needs evidence."
        />

        <div className="mt-14 border-t border-line lg:mt-20">
          {featuredProjects.map((project, index) => {
            const status = statusMeta[project.status];
            const repository = project.links.find(
              (link) => link.kind === "repository",
            );
            const mediaFirst = index % 2 === 0;

            return (
              <article
                key={project.slug}
                className="project-row border-b border-line py-10 lg:py-16"
                aria-labelledby={`${project.slug}-title`}
              >
                <div className="grid gap-8 md:grid-cols-12 md:items-center md:gap-8 lg:gap-10">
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
                      {project.title}
                    </h3>
                    <p className="mt-4 max-w-[46ch] text-[16px] leading-[1.65] text-muted">
                      {project.summary}
                    </p>

                    <dl className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 border-t border-line pt-4">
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
                      <TechList items={project.stack} />
                    </div>

                    <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm leading-[1.55] text-muted">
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

                    <div className="mt-6">
                      {repository ? (
                        <a
                          href={repository.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
                        >
                          {repository.label}
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </a>
                      ) : (
                        <p className="max-w-[42ch] font-mono text-[11px] uppercase leading-[1.7] tracking-[0.1em] text-muted">
                          {project.note}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
