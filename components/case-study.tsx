import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import type { Project, ProjectCaseStudy } from "@/content/types";
import { ProjectMedia } from "@/components/project-media";
import { StatusBadge } from "@/components/status-badge";
import { TechList } from "@/components/tech-list";
import { categoryMeta, statusMeta, visibilityMeta } from "@/lib/projects";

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
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="cs-section"
    >
      <div className="cs-section-head">
        <span className="cs-section-index">{index}</span>
        <h2 id={`${id}-title`} className="cs-section-title">
          {label}
        </h2>
      </div>
      <div className="cs-section-body">{children}</div>
    </section>
  );
}

function MetadataRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="cs-record-row">
      <dt>{label}</dt>
      <dd>{children}</dd>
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
  const heroPortrait = project.media
    ? project.media.width < project.media.height
    : false;
  const galleryMedia = (caseStudy.gallery ?? []).filter(
    (media) => !(project.media && media.src === project.media.src),
  );

  const sectionBlocks: Array<{
    id: string;
    label: string;
    content: ReactNode;
  }> = [];

  if (caseStudy.sections?.length) {
    sectionBlocks.push({
      id: "case-overview",
      label: "Overview",
      content: (
        <div className="cs-overview">
          {caseStudy.sections.map((section) => (
            <div key={section.title}>
              <h3 className="cs-subtitle">{section.title}</h3>
              <div className="cs-prose-stack">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="cs-prose">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      ),
    });
  }

  sectionBlocks.push({
    id: "case-objectives",
    label: "Objectives",
    content: (
      <ol className="cs-numbered">
        {caseStudy.objectives.map((objective, index) => (
          <li key={objective}>
            <span className="cs-number">{String(index + 1).padStart(2, "0")}</span>
            <p className="cs-prose">{objective}</p>
          </li>
        ))}
      </ol>
    ),
  });

  sectionBlocks.push({
    id: "case-features",
    label: "Implemented",
    content: (
      <ul className="cs-feature-grid">
        {caseStudy.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
    ),
  });

  sectionBlocks.push({
    id: "case-architecture",
    label: "Architecture",
    content: (
      <>
        <p className="cs-prose">{caseStudy.architecture.summary}</p>
        <ol className="cs-arch-steps">
          {caseStudy.architecture.steps.map((step, index) => (
            <li key={step}>
              <span className="cs-arch-step">{step}</span>
              {index < caseStudy.architecture.steps.length - 1 ? (
                <ArrowRight className="cs-arch-arrow" aria-hidden="true" />
              ) : null}
            </li>
          ))}
        </ol>
        {caseStudy.architecture.notes?.length ? (
          <ul className="cs-notes">
            {caseStudy.architecture.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        ) : null}
      </>
    ),
  });

  sectionBlocks.push({
    id: "case-challenges",
    label: "Technical decisions",
    content: (
      <ol className="cs-challenges">
        {caseStudy.challenges.map((challenge, index) => (
          <li key={challenge.title}>
            <span className="cs-number">{String(index + 1).padStart(2, "0")}</span>
            <div className="cs-challenge-body">
              <h3 className="cs-challenge-title">{challenge.title}</h3>
              <p className="cs-prose">
                <span className="cs-challenge-label">Problem</span>
                {challenge.problem}
              </p>
              <p className="cs-prose">
                <span className="cs-challenge-label">Resolution</span>
                {challenge.resolution}
              </p>
            </div>
          </li>
        ))}
      </ol>
    ),
  });

  sectionBlocks.push({
    id: "case-testing",
    label: "Verification",
    content: (
      <dl className="cs-testing">
        {caseStudy.testing.map((test) => (
          <div key={test.label} className="cs-testing-row">
            <dt>{test.label}</dt>
            <dd>{test.result}</dd>
          </div>
        ))}
      </dl>
    ),
  });

  if (galleryMedia.length) {
    sectionBlocks.push({
      id: "case-evidence",
      label: "Evidence",
      content: (
        <div className="cs-gallery">
          {galleryMedia.map((media, index) => {
            const portrait = media.height > media.width;
            const square = media.height === media.width;
            const landscape = media.width > media.height;
            const lastOdd =
              index === galleryMedia.length - 1 &&
              galleryMedia.length % 2 === 1;
            const wide =
              ((portrait || square) && lastOdd) ||
              (landscape && galleryMedia.length <= 2);
            const classes = [
              "cs-gallery-item",
              wide ? "is-wide" : "",
              portrait ? "is-portrait" : "",
              square ? "is-square" : "",
            ]
              .filter(Boolean)
              .join(" ");
            const sizes = portrait
              ? "(min-width: 640px) 300px, 80vw"
              : square
                ? "(min-width: 640px) 460px, 90vw"
                : wide
                  ? "(min-width: 1240px) 780px, (min-width: 1024px) 58vw, 94vw"
                  : "(min-width: 1024px) 35vw, (min-width: 640px) 44vw, 100vw";

            return (
              <ProjectMedia
                key={media.src}
                media={media}
                intrinsicAspect
                sizes={sizes}
                className={classes}
              />
            );
          })}
        </div>
      ),
    });
  }

  sectionBlocks.push({
    id: "case-limitations",
    label: "Limitations",
    content: (
      <ul className="cs-limitations">
        {caseStudy.limitations.map((limitation) => (
          <li key={limitation}>{limitation}</li>
        ))}
      </ul>
    ),
  });

  const relatedIndex = String(sectionBlocks.length + 1).padStart(2, "0");

  return (
    <>
      <section aria-labelledby="case-title" className="cs-hero">
        <div className="page-wrap">
          <nav aria-label="Breadcrumb" className="cs-crumbs-wrap">
            <ol className="cs-crumbs">
              <li>
                <Link href="/" className="ph-link-quiet">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="cs-crumb-sep">
                /
              </li>
              <li>
                <Link href="/projects" className="ph-link-quiet">
                  All projects
                </Link>
              </li>
              <li aria-hidden="true" className="cs-crumb-sep">
                /
              </li>
              <li aria-current="page" className="cs-crumb-current">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="cs-hero-grid">
            <div className="cs-hero-main">
              <div className="cs-hero-meta">
                <span className="cs-year">{project.year}</span>
                <StatusBadge label={status.label} tone={status.tone} />
                <span className="cs-cats">
                  {project.categories
                    .map((category) => categoryMeta[category])
                    .join(" · ")}
                </span>
              </div>

              <h1 id="case-title" className="cs-title">
                {project.title}
              </h1>

              <p className="cs-lede">{caseStudy.lede}</p>

              <div className="cs-hero-actions">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ph-btn ph-btn-secondary ph-btn-sm"
                  >
                    {link.label}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                ))}
                {project.links.length === 0 ? (
                  <span className="cs-nolink">No public link</span>
                ) : null}
                {galleryMedia.length ? (
                  <a href="#case-evidence" className="ph-link-quiet">
                    View gallery <span aria-hidden="true">↓</span>
                  </a>
                ) : null}
              </div>
            </div>

            <div className="cs-hero-media">
              {project.media ? (
                <div
                  className={
                    heroPortrait ? "cs-media-frame is-portrait" : "cs-media-frame"
                  }
                >
                  <ProjectMedia
                    media={project.media}
                    preload
                    intrinsicAspect
                    sizes={
                      heroPortrait
                        ? "(min-width: 640px) 280px, 75vw"
                        : "(min-width: 1024px) 38vw, 100vw"
                    }
                  />
                </div>
              ) : (
                <div className="media-empty">
                  <p>
                    No publishable screenshot is available for this build. The
                    case study states the simulation boundary plainly.
                  </p>
                </div>
              )}
            </div>
          </div>

          {caseStudy.metrics?.length ? (
            <dl className="cs-metrics">
              {caseStudy.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </section>

      <div className="page-wrap cs-layout-wrap">
        <div className="cs-layout">
          <aside className="cs-aside" aria-labelledby="case-record-title">
            <div className="cs-record">
              <h2 id="case-record-title" className="ph-label cs-record-heading">
                Project record
              </h2>
              <dl className="cs-record-list">
                <MetadataRow label="Year">{project.year}</MetadataRow>
                <MetadataRow label="Status">
                  <StatusBadge label={status.label} tone={status.tone} />
                </MetadataRow>
                <MetadataRow label="Role">{project.role}</MetadataRow>
                <MetadataRow label="Attribution">
                  {project.attribution}
                </MetadataRow>
                <MetadataRow label="Visibility">
                  {visibilityMeta[project.visibility]}
                </MetadataRow>
                <MetadataRow label="Disciplines">
                  {project.categories
                    .map((category) => categoryMeta[category])
                    .join(" · ")}
                </MetadataRow>
                <MetadataRow label="Stack">
                  <TechList items={project.stack} />
                </MetadataRow>
              </dl>

              <div className="cs-record-links">
                <h3 className="ph-label">Links</h3>
                {project.links.length ? (
                  <ul>
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="ph-link-quiet"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="cs-record-empty">
                    Private, local, or unpublished build. No public link is
                    available.
                  </p>
                )}
              </div>

              {project.note ? (
                <p className="ph-plate-note cs-record-note">{project.note}</p>
              ) : null}
            </div>
          </aside>

          <div className="cs-main">
            {sectionBlocks.map((section, index) => (
              <CaseSection
                key={section.id}
                id={section.id}
                index={String(index + 1).padStart(2, "0")}
                label={section.label}
              >
                {section.content}
              </CaseSection>
            ))}
          </div>
        </div>
      </div>

      {related.length ? (
        <section aria-labelledby="related-title" className="page-section cs-related">
          <div className="page-wrap">
            <header className="cs-section-head">
              <span className="cs-section-index">{relatedIndex}</span>
              <h2 id="related-title" className="cs-section-title">
                Related projects
              </h2>
            </header>
            <div className="cs-related-grid">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="cs-related-card"
                >
                  <p className="cs-related-meta">
                    {item.year} ·{" "}
                    {item.categories
                      .map((category) => categoryMeta[category])
                      .join(" · ")}
                  </p>
                  <h3>{item.title}</h3>
                  <p className="cs-related-summary">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <nav aria-label="Project pagination" className="page-wrap cs-pager-wrap">
        <div className="cs-pager">
          <Link href={`/projects/${previous.slug}`} className="cs-pager-link">
            <span className="cs-pager-label">
              <ArrowLeft aria-hidden="true" />
              Previous
            </span>
            <span className="cs-pager-title">{previous.title}</span>
          </Link>
          <Link
            href={`/projects/${next.slug}`}
            className="cs-pager-link is-next"
          >
            <span className="cs-pager-label">
              Next
              <ArrowRight aria-hidden="true" />
            </span>
            <span className="cs-pager-title">{next.title}</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
