import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GitHubExplorer } from "@/components/github-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StatusBadge } from "@/components/status-badge";
import {
  FEATURED_REPOSITORY_NAMES,
  freshnessLabel,
  languageDistribution,
} from "@/lib/github/display";
import { getGitHubDataset } from "@/lib/github/server";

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
        <section aria-labelledby="github-title">
          <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 md:px-8 lg:pb-16 lg:pt-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              07 / GitHub
            </p>
            <h1
              id="github-title"
              className="mt-5 max-w-[16ch] font-serif text-[clamp(3.2rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-balance"
            >
              Building in public.
            </h1>
            <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.65] text-muted">
              A growing collection of software, experiments, developer tools,
              and open-source projects.
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:grid-cols-5">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Profile
                </dt>
                <dd className="mt-2">
                  <a
                    href={profile.htmlUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-11 items-center gap-2 font-serif text-xl leading-tight text-paper transition-colors duration-200 hover:text-accent"
                  >
                    @{profile.login}
                    <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Public repositories
                </dt>
                <dd className="mt-2 font-serif text-[2rem] leading-none">
                  {statistics.publicRepos}
                </dd>
                <dd className="mt-1 text-xs text-muted">
                  {statistics.displayedRepos} eligible shown here
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Originals
                </dt>
                <dd className="mt-2 font-serif text-[2rem] leading-none">
                  {statistics.originalRepos}
                </dd>
                <dd className="mt-1 text-xs text-muted">
                  {statistics.forkRepos} fork{statistics.forkRepos === 1 ? "" : "s"}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Stars on originals
                </dt>
                <dd className="mt-2 font-serif text-[2rem] leading-none">
                  {statistics.totalStarsOriginals}
                </dd>
                <dd className="mt-1 text-xs text-muted">
                  {statistics.totalForksOriginals} fork
                  {statistics.totalForksOriginals === 1 ? "" : "s"} received
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  Followers
                </dt>
                <dd className="mt-2 font-serif text-[2rem] leading-none">
                  {profile.followers ?? "—"}
                </dd>
                <dd className="mt-1 text-xs text-muted">
                  {status.source === "fallback"
                    ? "Snapshot value"
                    : "From GitHub profile"}
                </dd>
              </div>
            </dl>

            <div
              role="status"
              className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border border-line bg-surface px-4 py-3"
            >
              <StatusBadge
                label={freshness.label}
                tone={status.source === "live" ? "success" : "warning"}
              />
              <p className="text-sm text-muted">
                {freshness.detail}
                {status.message ? ` · ${status.message}` : ""}
              </p>
            </div>
          </div>
        </section>

        {featured.length > 0 ? (
          <section aria-labelledby="featured-repos-title" className="border-t border-line">
            <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
              <h2
                id="featured-repos-title"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
              >
                Featured repositories
              </h2>
              <ul className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
                {featured.map((repo) => (
                  <li key={repo.id || repo.name} className="bg-ink p-5">
                    <a
                      href={repo.htmlUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="font-mono text-sm font-medium text-paper transition-colors duration-200 hover:text-accent"
                    >
                      {repo.name}
                    </a>
                    {repo.description ? (
                      <p className="mt-3 text-sm leading-[1.65] text-muted">
                        {repo.description}
                      </p>
                    ) : null}
                    <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      <div className="flex gap-2">
                        <dt>Stars</dt>
                        <dd className="text-paper normal-case tracking-normal">{repo.stars}</dd>
                      </div>
                      <div className="flex gap-2">
                        <dt>Language</dt>
                        <dd className="text-paper normal-case tracking-normal">
                          {repo.primaryLanguage ?? "Unknown"}
                        </dd>
                      </div>
                    </dl>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={repo.htmlUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                      >
                        GitHub
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <Link
                        href={`/projects/${repo.name}`}
                        className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                      >
                        Case study
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        <GitHubExplorer repositories={repositories} />

        <section aria-labelledby="github-languages-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <h2
              id="github-languages-title"
              className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent"
            >
              Primary languages by repository
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-[1.6] text-muted">
              Counts of displayed repositories by primary language. This is not
              source-code composition or programming proficiency.
            </p>
            {languages.length > 0 ? (
              <ul className="mt-6 max-w-2xl space-y-3">
                {languages.map((slice) => (
                  <li key={slice.language}>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-sm text-paper">{slice.language}</span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {slice.count} · {slice.percent}%
                      </span>
                    </div>
                    <div
                      role="img"
                      aria-label={`${slice.language}: ${slice.count} repositories, ${slice.percent} percent`}
                      className="mt-1.5 h-2 border border-line bg-surface"
                    >
                      <div
                        className="h-full bg-accent"
                        style={{ width: `${Math.max(slice.percent, 4)}%` }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-sm text-muted">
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
