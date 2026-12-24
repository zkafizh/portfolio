import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, FileText } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { IdentityTerminal } from "@/components/identity-terminal";
import { ProjectStage } from "@/components/project-stage";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { confirmedAcademic } from "@/content/resume";
import {
  credentialCategoryMeta,
  credentialDateLabel,
  credentialTypeMeta,
} from "@/lib/credentials";
import { caseStudySlugFor } from "@/lib/github/display";
import { getGitHubDataset } from "@/lib/github/server";
import {
  buildStageProjects,
  caseStudies,
  counts,
  credentials as allCredentials,
  currentlyBuilding,
  featuredCredentials,
  featuredRepositories,
  githubFreshness,
  orderedProjects,
  systemsCaseStudy,
} from "@/lib/portfolio-data";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Azka Hafizh — Software, AI, and creative technology" },
  description:
    "Portfolio of Muhammad Azka Hafizh, a computing student at President University building software across AI automation, game development, and creative technology.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Azka Hafizh — Software, AI, and creative technology",
    description:
      "Computing student at President University. Software, AI automation, game development, and creative technology.",
    url: "/",
  },
  twitter: {
    card: "summary",
    title: "Azka Hafizh — Software, AI, and creative technology",
    description:
      "Computing student at President University. Software, AI automation, game development, and creative technology.",
  },
};

const two = (value: number) => String(value).padStart(2, "0");

export default async function Home() {
  const github = await getGitHubDataset();
  const { statistics, status } = github;
  const freshness = githubFreshness(github);
  const featuredRepos = featuredRepositories(github);
  const statusLabel = status.source === "live" ? "Live" : "Snapshot";

  const systemsStudy = systemsCaseStudy
    ? caseStudies[systemsCaseStudy.slug]
    : undefined;
  const systemsDiagram = systemsStudy?.gallery?.[0];

  const slugByTitle = Object.fromEntries(
    orderedProjects.map((project) => [project.title, project.slug]),
  );

  const stageProjects = buildStageProjects();

  return (
    <>
      <SiteHeader />

      <main id="main" tabIndex={-1}>
        <section className="ph-hero" aria-labelledby="ph-hero-title">
          <div className="ph-wrap">
            <div className="ph-hero-top">
              <p className="ph-kicker">
                Muhammad Azka Hafizh <span aria-hidden="true">·</span>{" "}
                Software builder <span aria-hidden="true">·</span> Informatics,
                President University
              </p>
              <p className="ph-kicker ph-hero-loc">
                Bekasi, Indonesia · UTC+7
              </p>
            </div>

            <div className="ph-hero-grid">
              <h1 id="ph-hero-title" className="ph-hero-title">
                <span className="ph-h1-line">Building software.</span>
                <span className="ph-h1-line">
                  Exploring <em>intelligence.</em>
                </span>
              </h1>

              <aside className="ph-hero-side" aria-label="Portrait">
                <div className="ph-portrait-wrap">
                  <span className="ph-portrait-shape" aria-hidden="true" />
                  <figure className="ph-portrait">
                    <Image
                      src="/images/portrait.webp"
                      alt="Muhammad Azka Hafizh"
                      fill
                      preload
                      sizes="(min-width: 1024px) 232px, (min-width: 640px) 200px, 116px"
                      className="ph-portrait-img"
                    />
                  </figure>
                </div>
                <p className="ph-caption">
                  <span>Portrait</span>
                  <span>Azka Hafizh · Bekasi, 2026</span>
                </p>
              </aside>

              <p className="ph-hero-lede">{profile.intro}</p>

              <div className="ph-hero-actions">
                <a href="#work" className="ph-btn ph-btn-primary">
                  Explore selected work
                  <ArrowDown aria-hidden="true" />
                </a>
                <Link href="/resume" prefetch={false} className="ph-btn ph-btn-secondary">
                  <FileText aria-hidden="true" />
                  Web resume
                </Link>
                <a
                  href="/cv/Muhammad-Azka-Hafizh-CV-Public.pdf"
                  download
                  className="ph-link-quiet"
                >
                  Public CV · PDF
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ph-link-quiet"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>

              <p className="ph-status-line">
                <span className="ph-dot" aria-hidden="true" />
                <span>{profile.availability}</span>
                <span className="ph-sep" aria-hidden="true">
                  ·
                </span>
                <span>{profile.focus.join(" · ")}</span>
              </p>
            </div>

            <dl className="ph-facts" aria-label="Portfolio at a glance">
              <div>
                <dt>Case studies</dt>
                <dd>{two(counts.projects)}</dd>
              </div>
              <div>
                <dt>Featured builds</dt>
                <dd>{two(counts.featured)}</dd>
              </div>
              <div>
                <dt>Credential records</dt>
                <dd>{two(counts.credentials)}</dd>
              </div>
              <div>
                <dt>
                  Public repos with source
                  <span className="ph-fact-note">{statusLabel}</span>
                </dt>
                <dd>{two(statistics.displayedRepos)}</dd>
              </div>
            </dl>
          </div>
        </section>

        <section
          id="work"
          className="ph-work"
          aria-labelledby="ph-work-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-work-head">
              <div>
                <p className="ph-folio">
                  01 <span aria-hidden="true">/</span> Selected work
                </p>
                <h2 id="ph-work-title" className="ph-sec-title">
                  Nine builds, <em>shown with their evidence.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                Pick a project to inspect its screenshot, one verified metric,
                evidence, and stack. Filter by name, discipline, or tool, or{" "}
                <span className="ph-nowrap">
                  press <kbd className="ph-kbd">/</kbd>.
                </span>
              </p>
            </header>

            <ProjectStage projects={stageProjects} />

            <div className="ph-work-foot">
              <p>
                Every build opens into a full case study with context,
                decisions, testing, and limits.
              </p>
              <Link href="/projects" className="ph-link-strong">
                Browse all projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section
          id="currently"
          className="ph-section ph-now"
          aria-labelledby="ph-now-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio">
                  02 <span aria-hidden="true">/</span> Currently
                </p>
                <h2 id="ph-now-title" className="ph-sec-title">
                  What I&apos;m <em>building now.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                A few projects in motion, with the next real milestone for
                each.
              </p>
            </header>

            <div className="ph-now-grid">
              <div className="ph-now-list">
                {currentlyBuilding.map((entry, index) => {
                  const slug = slugByTitle[entry.project];
                  const tone =
                    entry.tone === "muted" ? "muted" : entry.tone;
                  return (
                    <article key={entry.project} className="ph-now-entry">
                      <div className="ph-now-top">
                        <span className="ph-num">{two(index + 1)}</span>
                        <h3>
                          {slug ? (
                            <Link href={`/projects/${slug}`}>
                              {entry.project}
                            </Link>
                          ) : (
                            entry.project
                          )}
                        </h3>
                        <span className={`ph-badge ph-badge--${tone}`}>
                          <i aria-hidden="true" />
                          {entry.status}
                        </span>
                      </div>
                      <p className="ph-now-detail">{entry.detail}</p>
                      <p className="ph-now-next">
                        <span className="ph-label">Next</span>
                        {entry.next}
                      </p>
                      <p className="ph-now-date">
                        Last touched · {entry.lastTouched}
                      </p>
                    </article>
                  );
                })}
              </div>

              <aside className="ph-console" aria-labelledby="ph-console-title">
                <p className="ph-label ph-console-kicker">
                  Field console · identity.sh
                </p>
                <h3 id="ph-console-title" className="ph-console-title">
                  Run identity.sh.
                </h3>
                <p className="ph-console-lede">
                  The real interactive terminal, with the same commands as
                  identity.sh: whoami, study, focus, status, contact, github,
                  help, and clear.
                </p>
                <IdentityTerminal />
              </aside>
            </div>
          </div>
        </section>

        <section
          id="systems"
          className="ph-band"
          aria-labelledby="ph-systems-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio ph-folio-band">
                  03 <span aria-hidden="true">/</span> Systems
                </p>
                <h2 id="ph-systems-title" className="ph-sec-title">
                  The workspace <em>behind the work.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                {systemsStudy?.lede ??
                  "A shared, reviewable layer for agent runtimes, skills, tools, and session handover."}
              </p>
            </header>

            <div className="ph-band-grid">
              <div className="ph-band-chapters">
                {systemsStudy?.sections?.map((section, index) => (
                  <section key={section.title} className="ph-band-chapter">
                    <p className="ph-band-num">{two(index + 1)}</p>
                    <h3>{section.title}</h3>
                    {section.body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </section>
                ))}
                <p className="ph-band-note">{systemsCaseStudy?.note}</p>
              </div>

              <aside className="ph-band-rail">
                {systemsDiagram ? (
                  <figure className="ph-band-figure">
                    <div className="ph-band-frame">
                      <Image
                        src={systemsDiagram.src}
                        alt={systemsDiagram.alt}
                        fill
                        sizes="(min-width: 1024px) 34vw, 100vw"
                        className="object-contain"
                      />
                    </div>
                    <figcaption className="ph-caption ph-caption-band">
                      <span>Fig. 02</span>
                      <span>{systemsDiagram.caption}</span>
                    </figcaption>
                  </figure>
                ) : null}

                <dl className="ph-band-metrics">
                  {systemsStudy?.metrics?.map((metric) => (
                    <div key={metric.label}>
                      <dt>{metric.label}</dt>
                      <dd>{metric.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="ph-band-small">
                  Sanitized view. No private paths, credentials, or transcripts.
                  Counts are a checked snapshot dated 2026-12-08.
                </p>
                <Link
                  href="/projects/ai-agent-workspace"
                  className="ph-link-strong ph-link-band"
                >
                  Read the systems case study{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="ph-section ph-about"
          aria-labelledby="ph-about-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio">
                  04 <span aria-hidden="true">/</span> About
                </p>
                <h2 id="ph-about-title" className="ph-sec-title">
                  A builder with an <em>editor&apos;s eye.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                I care about software that is readable, testable, and honest
                about its limits.
              </p>
            </header>

            <div className="ph-about-grid">
              <div className="ph-about-main">
                <p className="ph-about-lead">{profile.about[0]}</p>
                <p className="ph-about-body">{profile.about[1]}</p>

                <dl className="ph-skills">
                  {profile.skills.map((group) => (
                    <div key={group.label} className="ph-skill-row">
                      <dt>{group.label}</dt>
                      <dd>{group.items.join(" · ")}</dd>
                    </div>
                  ))}
                </dl>

                <div className="ph-academic">
                  <p className="ph-label">Academic record</p>
                  <dl>
                    <div>
                      <dt>Degree</dt>
                      <dd>Informatics (S.Kom. candidate) · Sep 2025 – Present</dd>
                    </div>
                    <div>
                      <dt>GPA</dt>
                      <dd>{confirmedAcademic.gpa}</dd>
                    </div>
                    <div>
                      <dt>Scholarship</dt>
                      <dd>{confirmedAcademic.scholarship} · Aug 2025 – Present</dd>
                    </div>
                    <div>
                      <dt>English</dt>
                      <dd>TOEFL Prediction Test · 583</dd>
                    </div>
                  </dl>
                </div>
              </div>

              <aside className="ph-about-rail" aria-label="Background">
                <section aria-labelledby="ph-education-title">
                  <h3 id="ph-education-title" className="ph-label">
                    Education
                  </h3>
                  <ol className="ph-timeline">
                    {profile.education.map((entry) => (
                      <li key={entry.institution}>
                        <p className="ph-timeline-title">
                          {entry.institution}
                        </p>
                        <p className="ph-timeline-sub">{entry.program}</p>
                        <p className="ph-timeline-meta">
                          <time>{entry.period}</time> · {entry.location}
                        </p>
                        {entry.detail ? (
                          <p className="ph-timeline-detail">{entry.detail}</p>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </section>

                <section aria-labelledby="ph-experience-title">
                  <h3 id="ph-experience-title" className="ph-label">
                    Experience
                  </h3>
                  <ol className="ph-timeline">
                    {profile.experience.map((entry) => (
                      <li key={entry.organization}>
                        <p className="ph-timeline-title">{entry.role}</p>
                        <p className="ph-timeline-sub">
                          {entry.organization}
                        </p>
                        <p className="ph-timeline-meta">
                          <time>{entry.period}</time> · {entry.location}
                        </p>
                        <p className="ph-timeline-detail">{entry.detail}</p>
                      </li>
                    ))}
                  </ol>
                </section>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="credentials"
          className="ph-section ph-credentials"
          aria-labelledby="ph-credentials-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio">
                  05 <span aria-hidden="true">/</span> Credentials &amp;
                  experience
                </p>
                <h2 id="ph-credentials-title" className="ph-sec-title">
                  Credentials, <em>with records attached.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                Selected courses, labs, and training with documented records.
                Six featured here; twelve in the full index.
              </p>
            </header>

            <div className="ph-cred-grid">
              <ol className="ph-cred-list">
                {featuredCredentials.map((credential, index) => (
                  <li key={credential.id} className="ph-cred-row">
                    <span className="ph-cred-num">{two(index + 1)}</span>
                    <div className="ph-cred-body">
                      <h3>
                        <Link href="/credentials">{credential.title}</Link>
                      </h3>
                      <p>
                        {credential.issuer} ·{" "}
                        {credentialTypeMeta[credential.credentialType]}
                      </p>
                    </div>
                    <div className="ph-cred-side">
                      <time>{credentialDateLabel(credential)}</time>
                      {credential.verificationUrl ? (
                        <a
                          href={credential.verificationUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="ph-link-strong ph-cred-verify"
                        >
                          Verify <span aria-hidden="true">↗</span>
                        </a>
                      ) : (
                        <span className="ph-cred-record">Issuer record</span>
                      )}
                    </div>
                  </li>
                ))}
              </ol>

              <aside className="ph-cred-aside">
                <p className="ph-cred-big">
                  <span>{two(counts.credentials)}</span>
                  documented records
                </p>
                <ul className="ph-cred-cats">
                  {(
                    Object.entries(credentialCategoryMeta) as Array<
                      [keyof typeof credentialCategoryMeta, string]
                    >
                  ).map(([key, label]) => (
                    <li key={key}>
                      <span>{label}</span>
                      <span>
                        {
                          allCredentials.filter(
                            (credential) => credential.category === key,
                          ).length
                        }
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="ph-cred-plates">
                  {featuredCredentials
                    .filter((credential) => Boolean(credential.thumbnail))
                    .slice(0, 3)
                    .map((credential) => (
                      <figure key={credential.id} className="ph-cred-plate">
                        <div className="ph-cred-plate-frame">
                          <Image
                            src={credential.thumbnail as string}
                            alt={`${credential.title} certificate thumbnail`}
                            fill
                            sizes="(min-width: 1024px) 9vw, 28vw"
                            className="object-cover"
                          />
                        </div>
                        <figcaption>{credential.issuer}</figcaption>
                      </figure>
                    ))}
                </div>
                <Link href="/credentials" className="ph-link-strong">
                  Open the credentials index{" "}
                  <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>

        <section
          id="open-source"
          className="ph-section ph-oss"
          aria-labelledby="ph-oss-title"
        >
          <div className="ph-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio">
                  06 <span aria-hidden="true">/</span> Open source
                </p>
                <h2 id="ph-oss-title" className="ph-sec-title">
                  Building <em>in public.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                From personal experiments to tools built for other developers.
              </p>
            </header>

            <div className="ph-oss-grid">
              <dl className="ph-oss-stats">
                <div>
                  <dt>Public repositories</dt>
                  <dd>{statistics.displayedRepos}</dd>
                  <dd className="ph-oss-sub">
                    {statistics.displayedRepos === statistics.publicRepos
                      ? "All public repositories"
                      : `of ${statistics.publicRepos} public`}
                  </dd>
                </div>
                <div>
                  <dt>Stars on originals</dt>
                  <dd>{statistics.totalStarsOriginals}</dd>
                  <dd className="ph-oss-sub">
                    {statistics.originalRepos} original
                    {statistics.originalRepos === 1 ? "" : "s"}
                  </dd>
                </div>
                <div>
                  <dt>Primary languages</dt>
                  <dd>{statistics.languageDistribution.length}</dd>
                  <dd className="ph-oss-sub">
                    {statistics.languageDistribution
                      .slice(0, 3)
                      .map((slice) => slice.language)
                      .join(" · ")}
                  </dd>
                </div>
                <div>
                  <dt>Feed</dt>
                  <dd className="ph-oss-feed">{statusLabel}</dd>
                  <dd className="ph-oss-sub">{freshness.detail}</dd>
                </div>
              </dl>

              <div className="ph-oss-repos">
                {featuredRepos.length > 0 ? (
                  featuredRepos.map((repo) => {
                    const caseSlug = caseStudySlugFor(repo.name);
                    return (
                      <article key={repo.id || repo.name} className="ph-repo">
                        <div className="ph-repo-top">
                          <h3>{repo.name}</h3>
                          <p className="ph-repo-meta">
                            <span>{repo.primaryLanguage ?? "Unknown"}</span>
                            <span>Stars {repo.stars}</span>
                            {repo.license ? (
                              <span>{repo.license}</span>
                            ) : null}
                          </p>
                        </div>
                        {repo.description ? (
                          <p className="ph-repo-desc">{repo.description}</p>
                        ) : null}
                        <div className="ph-repo-links">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="ph-link-quiet"
                          >
                            GitHub <span aria-hidden="true">↗</span>
                          </a>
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
                    );
                  })
                ) : (
                  <p className="ph-repo-empty">
                    Featured repositories are unavailable right now. The full
                    repository list is on the GitHub page.
                  </p>
                )}
              </div>
            </div>

            <div className="ph-oss-foot">
              <p>
                <span
                  className={`ph-badge ph-badge--${status.source === "fallback" ? "warning" : "success"}`}
                >
                  <i aria-hidden="true" />
                  {freshness.label}
                </span>
                <span>{freshness.detail}</span>
              </p>
              <Link href="/github" className="ph-btn ph-btn-secondary ph-btn-sm">
                Explore all repositories
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="ph-contact"
          aria-labelledby="ph-contact-title"
        >
          <div className="ph-wrap">
            <p className="ph-folio">
              07 <span aria-hidden="true">/</span> Contact
            </p>
            <h2 id="ph-contact-title" className="ph-contact-title">
              Start with a <em>real problem.</em>
            </h2>
            <div className="ph-contact-grid">
              <div className="ph-contact-main">
                <a href={`mailto:${profile.email}`} className="ph-email">
                  {profile.email}
                </a>
                <div className="ph-contact-actions">
                  <CopyEmail
                    email={profile.email}
                    className="ph-btn"
                    label="Copy email"
                  />
                  <Link href="/resume" prefetch={false} className="ph-btn">
                    Web resume
                  </Link>
                  <a
                    href="/cv/Muhammad-Azka-Hafizh-CV-Public.pdf"
                    download
                    className="ph-link-quiet"
                  >
                    Public CV · PDF
                  </a>
                </div>
                <p className="ph-contact-note">
                  I&apos;m open to internships and freelance work across
                  software, AI tooling, games, and creative technology. Email
                  is the best way to reach me.
                </p>
                <p className="ph-contact-loc">
                  {profile.location} · UTC+7
                </p>
              </div>

              <ul className="ph-contact-links">
                <li>
                  <a
                    href={profile.links.github}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    GitHub <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    LinkedIn <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <a
                    href={profile.links.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    Instagram <span aria-hidden="true">↗</span>
                  </a>
                </li>
                <li>
                  <Link href="/projects">
                    Projects <span aria-hidden="true">→</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
