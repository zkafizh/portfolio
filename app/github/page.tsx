import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubExplorer } from "@/components/github-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatusBadge } from "@/components/status-badge";
import {
  FEATURED_REPOSITORY_NAMES,
  caseStudySlugFor,
  freshnessLabel,
  languageDistribution,
} from "@/lib/github/display";
import { getGitHubDataset } from "@/lib/github/server";
import { defaultOgImage } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "GitHub",
  description:
    "Public repositories by zkafizh with live counts, language distribution, and freshness disclosure.",
  alternates: { canonical: "/github" },
  openGraph: {
    type: "website",
    title: "GitHub — Azka Hafizh",
    description:
      "A growing collection of software, experiments, developer tools, and open-source projects.",
    url: "/github",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary",
    title: "GitHub — Azka Hafizh",
    description:
      "A growing collection of software, experiments, developer tools, and open-source projects.",
    images: [defaultOgImage.url],
  },
};

export default async function GitHubPage() {
  const dataset = await getGitHubDataset();
  const { profile, repositories, statistics, status } = dataset;
  const freshness = freshnessLabel(status);
  const featured = repositories.filter(
    (repo) => FEATURED_REPOSITORY_NAMES[repo.name],
  );
  const languages = languageDistribution(repositories);

  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="github-title" className="page-hero">
          <div className="page-wrap">
            <p className="ph-folio">
              04 <span aria-hidden="true">/</span> GitHub
            </p>
            <h1 id="github-title" className="page-title">
              Building <em>in public.</em>
            </h1>
            <p className="page-lede">
              A growing collection of software, experiments, developer tools,
              and open-source projects.
            </p>

            <dl className="gh-stats">
              <div>
                <dt>Profile</dt>
                <dd>
                  <a
                    href={profile.htmlUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="gh-profile-link"
                  >
                    @{profile.login}
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt>Public repositories</dt>
                <dd>{statistics.publicRepos}</dd>
                <dd className="gh-stat-sub">
                  {statistics.displayedRepos === statistics.publicRepos
                    ? "All eligible shown here"
                    : `${statistics.displayedRepos} eligible shown here`}
                </dd>
              </div>
              <div>
                <dt>Originals</dt>
                <dd>{statistics.originalRepos}</dd>
                <dd className="gh-stat-sub">
                  {statistics.forkRepos} fork
                  {statistics.forkRepos === 1 ? "" : "s"}
                </dd>
              </div>
              <div>
                <dt>Stars on originals</dt>
                <dd>{statistics.totalStarsOriginals}</dd>
                <dd className="gh-stat-sub">
                  {statistics.totalForksOriginals} fork
                  {statistics.totalForksOriginals === 1 ? "" : "s"} received
                </dd>
              </div>
              <div>
                <dt>Followers</dt>
                <dd>{profile.followers ?? "—"}</dd>
                <dd className="gh-stat-sub">
                  {status.source === "fallback"
                    ? "Snapshot value"
                    : "From GitHub profile"}
                </dd>
              </div>
            </dl>

            <div role="status" className="gh-freshness">
              <StatusBadge
                label={freshness.label}
                tone={status.source === "live" ? "success" : "warning"}
              />
              <p>
                {freshness.detail}
                {status.message ? ` · ${status.message}` : ""}
              </p>
            </div>
          </div>
        </section>

        {featured.length > 0 ? (
          <section aria-labelledby="featured-repos-title" className="page-section">
            <div className="page-wrap">
              <header className="ph-sec-head ph-sec-head-row">
                <div>
                  <p className="ph-folio">
                    Featured <span aria-hidden="true">/</span> Repositories
                  </p>
                  <h2 id="featured-repos-title" className="ph-sec-title">
                    Selected from the <em>public account.</em>
                  </h2>
                </div>
                <p className="ph-sec-lede">
                  A short list of representative builds with live metadata and
                  case-study links where documented.
                </p>
              </header>
              <ul className="gh-featured-grid">
                {featured.map((repo) => {
                  const caseSlug = caseStudySlugFor(repo.name);
                  return (
                  <li key={repo.id || repo.name} className="gh-featured-item">
                    <article>
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="gh-featured-name"
                      >
                        {repo.name}
                        <ArrowUpRight aria-hidden="true" />
                      </a>
                      {repo.description ? (
                        <p className="gh-desc">{repo.description}</p>
                      ) : null}
                      <dl className="gh-facts">
                        <div>
                          <dt>Stars</dt>
                          <dd>{repo.stars}</dd>
                        </div>
                        <div>
                          <dt>Language</dt>
                          <dd>{repo.primaryLanguage ?? "Unknown"}</dd>
                        </div>
                        {repo.license ? (
                          <div>
                            <dt>License</dt>
                            <dd>{repo.license}</dd>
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
            </div>
          </section>
        ) : null}

        <GitHubExplorer repositories={repositories} />

        <section aria-labelledby="github-languages-title" className="page-section">
          <div className="page-wrap">
            <header className="ph-sec-head ph-sec-head-row">
              <div>
                <p className="ph-folio">
                  Distribution <span aria-hidden="true">/</span> Languages
                </p>
                <h2 id="github-languages-title" className="ph-sec-title">
                  Primary languages <em>by repository.</em>
                </h2>
              </div>
              <p className="ph-sec-lede">
                Counts of displayed repositories by primary language. This is
                not source-code composition or programming proficiency.
              </p>
            </header>
            {languages.length > 0 ? (
              <ul className="gh-bars">
                {languages.map((slice) => (
                  <li key={slice.language}>
                    <div className="gh-bar-head">
                      <span>{slice.language}</span>
                      <span className="gh-bar-count">
                        {slice.count} · {slice.percent}%
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label={`${slice.language}: ${slice.count} repositories, ${slice.percent} percent`}
                      className="gh-bar-track"
                    >
                      <div
                        className="gh-bar-fill"
                        style={{ width: `${Math.max(slice.percent, 4)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="cs-prose">
                No eligible repositories are available right now.
              </p>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
