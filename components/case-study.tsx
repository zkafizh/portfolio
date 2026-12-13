import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Project, ProjectCaseStudy } from "@/content/types";
import { ProjectMedia } from "@/components/project-media";
import { StatusBadge } from "@/components/status-badge";
import { TechList } from "@/components/tech-list";
import {
  categoryMeta,
  statusMeta,
  visibilityMeta,
} from "@/lib/projects";

function CaseSection({
  id,
  index,
  label,
  children,
}: {
  id: string;
  index: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8 first:border-t-0 first:pt-0">
      <h2
        id={id}
        className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
      >
        {index} / {label}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function MetadataRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-3 border-b border-line py-3">
      <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
        {label}
      </dt>
      <dd className="text-sm leading-[1.5] text-paper">{children}</dd>
    </div>
  );
}

export function CaseStudy({
  project,
  caseStudy,
  previous,
  next,
  related,
}: {
  project: Project;
  caseStudy: ProjectCaseStudy;
  previous: Project;
  next: Project;
  related: Project[];
}) {
  const status = statusMeta[project.status];

  return (
    <>
      <section aria-labelledby="case-title" className="border-b border-line">
        <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-8 md:px-8 lg:pb-16 lg:pt-10">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              All projects
            </Link>
          </nav>

          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {project.year}
                </span>
                <StatusBadge label={status.label} tone={status.tone} />
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  {project.categories.map((category) => categoryMeta[category]).join(" · ")}
                </span>
              </div>

              <h1
                id="case-title"
                className="mt-5 max-w-[16ch] font-serif text-[clamp(2.8rem,5.5vw,5.5rem)] leading-[0.96] tracking-[-0.03em] text-balance"
              >
                {project.title}
              </h1>

              <p className="mt-6 max-w-[58ch] text-[17px] leading-[1.65] text-muted">
                {caseStudy.lede}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ))}
                {project.links.length === 0 ? (
                  <p className="inline-flex min-h-11 items-center border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    No public link
                  </p>
                ) : null}
                {caseStudy.gallery?.length ? (
                  <a
                    href="#case-evidence"
                    className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors duration-200 hover:border-accent active:translate-y-px"
                  >
                    View gallery
                  </a>
                ) : null}
              </div>
            </div>

            <div className="lg:col-span-5">
              {project.media ? (
                <ProjectMedia
                  media={project.media}
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                />
              ) : (
                <div className="flex min-h-56 items-end border border-line bg-surface p-5">
                  <p className="max-w-[34ch] font-mono text-[11px] uppercase leading-[1.7] tracking-[0.1em] text-muted">
                    No publishable screenshot is available for this build.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-10 lg:col-span-8">
            <CaseSection id="case-objectives" index="01" label="Objectives">
              <ol className="space-y-4">
                {caseStudy.objectives.map((objective, index) => (
                  <li key={objective} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="max-w-[62ch] text-[16px] leading-[1.65] text-paper">
                      {objective}
                    </span>
                  </li>
                ))}
              </ol>
            </CaseSection>

            <CaseSection id="case-features" index="02" label="Implemented">
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {caseStudy.features.map((feature) => (
                  <li key={feature} className="flex gap-3 border-t border-line pt-3 text-[15px] leading-[1.6] text-muted first:border-t-0 first:pt-0 sm:[&:nth-child(2)]:border-t-0 sm:[&:nth-child(2)]:pt-0">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CaseSection>

            <CaseSection id="case-architecture" index="03" label="Architecture">
              <p className="max-w-[64ch] text-[16px] leading-[1.65] text-muted">
                {caseStudy.architecture.summary}
              </p>
              <ol className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-3">
                {caseStudy.architecture.steps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3">
                    <span className="border border-line bg-surface px-3 py-2 font-mono text-[11px] uppercase tracking-[0.1em] text-paper">
                      {step}
                    </span>
                    {index < caseStudy.architecture.steps.length - 1 ? (
                      <span className="font-mono text-[12px] text-muted" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                  </li>
                ))}
              </ol>
              {caseStudy.architecture.notes?.length ? (
                <ul className="mt-6 space-y-3 border-t border-line pt-4">
                  {caseStudy.architecture.notes.map((note) => (
                    <li key={note} className="flex gap-3 text-sm leading-[1.6] text-muted">
                      <span className="mt-[0.65em] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                      {note}
                    </li>
                  ))}
                </ul>
              ) : null}
            </CaseSection>

            <CaseSection id="case-challenges" index="04" label="Challenges">
              <ol className="space-y-8">
                {caseStudy.challenges.map((challenge, index) => (
                  <li key={challenge.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-serif text-[1.45rem] leading-tight tracking-[-0.015em]">
                        {challenge.title}
                      </h3>
                      <p className="mt-3 max-w-[62ch] text-[15px] leading-[1.65] text-muted">
                        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                          Problem
                        </span>
                        {challenge.problem}
                      </p>
                      <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.65] text-muted">
                        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                          Resolution
                        </span>
                        {challenge.resolution}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </CaseSection>

            <CaseSection id="case-testing" index="05" label="Verification">
              <dl className="border-t border-line">
                {caseStudy.testing.map((test) => (
                  <div
                    key={test.label}
                    className="grid gap-2 border-b border-line py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-6"
                  >
                    <dt className="font-mono text-[11px] uppercase leading-[1.6] tracking-[0.1em] text-muted">
                      {test.label}
                    </dt>
                    <dd className="text-sm leading-[1.6] text-paper">{test.result}</dd>
                  </div>
                ))}
              </dl>
            </CaseSection>

            <CaseSection id="case-evidence" index="06" label="Evidence">
              {caseStudy.gallery?.length ? (
                <div className="grid gap-6 sm:grid-cols-2">
                  {caseStudy.gallery.map((media) => {
                    const landscapeVideo =
                      media.kind === "video" && media.width > media.height;
                    return (
                      <ProjectMedia
                        key={media.src}
                        media={media}
                        className={landscapeVideo ? "sm:col-span-2" : undefined}
                        sizes={
                          landscapeVideo
                            ? "(min-width: 1320px) 1232px, 94vw"
                            : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        }
                      />
                    );
                  })}
                </div>
              ) : (
                <p className="max-w-[62ch] text-[15px] leading-[1.65] text-muted">
                  No additional publishable screenshot is available. The evidence
                  above is limited to the source, test output, and any media already
                  shown.
                </p>
              )}
            </CaseSection>

            <CaseSection id="case-limitations" index="07" label="Limitations">
              <ul className="space-y-3">
                {caseStudy.limitations.map((limitation) => (
                  <li key={limitation} className="flex gap-3 border-t border-line pt-3 text-[15px] leading-[1.65] text-muted">
                    <span className="mt-[0.7em] h-px w-3 shrink-0 bg-line-strong" aria-hidden="true" />
                    {limitation}
                  </li>
                ))}
              </ul>
            </CaseSection>
          </div>

          <aside className="order-first lg:order-none lg:col-span-4" aria-label="Project metadata">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+24px)]">
              <p className="border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Project record
              </p>
              <dl>
                <MetadataRow label="Year">{project.year}</MetadataRow>
                <MetadataRow label="Status">
                  <StatusBadge label={status.label} tone={status.tone} />
                </MetadataRow>
                <MetadataRow label="Role">{project.role}</MetadataRow>
                <MetadataRow label="Attribution">{project.attribution}</MetadataRow>
                <MetadataRow label="Visibility">
                  {visibilityMeta[project.visibility]}
                </MetadataRow>
                <MetadataRow label="Stack">
                  <TechList items={project.stack} />
                </MetadataRow>
              </dl>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  Links
                </p>
                {project.links.length ? (
                  <ul className="mt-3 space-y-2">
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-11 items-center gap-2 text-sm text-paper transition-colors duration-200 hover:text-accent"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-sm leading-[1.6] text-muted">
                    Private, local, or unpublished build. No public link is
                    available.
                  </p>
                )}
              </div>

              <p className="mt-6 border-t border-line pt-4 text-sm leading-[1.6] text-muted">
                {project.note}
              </p>
            </div>
          </aside>
        </div>
      </div>

      {related.length ? (
        <section aria-labelledby="related-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <h2
              id="related-title"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
            >
              08 / Related
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group border border-line p-5 transition-colors duration-200 hover:border-accent"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {item.year} · {item.categories.map((category) => categoryMeta[category]).join(" · ")}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.02em] group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 max-w-[52ch] text-sm leading-[1.6] text-muted">
                    {item.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <nav
        aria-label="Project pagination"
        className="mx-auto grid max-w-[1320px] gap-px border-t border-line bg-line px-0 sm:grid-cols-2"
      >
        <Link
          href={`/projects/${previous.slug}`}
          className="group flex min-h-28 flex-col justify-center bg-ink px-5 py-6 transition-colors duration-200 hover:bg-surface md:px-8"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            ← Previous
          </span>
          <span className="mt-2 font-serif text-xl leading-tight group-hover:text-accent">
            {previous.title}
          </span>
        </Link>
        <Link
          href={`/projects/${next.slug}`}
          className="group flex min-h-28 flex-col items-start justify-center bg-ink px-5 py-6 text-left transition-colors duration-200 hover:bg-surface sm:items-end md:px-8"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Next →
          </span>
          <span className="mt-2 font-serif text-xl leading-tight group-hover:text-accent">
            {next.title}
          </span>
        </Link>
      </nav>
    </>
  );
}
