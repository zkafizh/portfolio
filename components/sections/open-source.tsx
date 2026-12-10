import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { StatusBadge } from "@/components/status-badge";
import {
  FEATURED_REPOSITORY_NAMES,
  caseStudySlugFor,
} from "@/lib/github/display";
import type { GitHubDataset } from "@/content/github-types";

export function OpenSource({ dataset }: { dataset: GitHubDataset }) {
  const { statistics, status } = dataset;
  const featured = dataset.repositories.filter(
    (repo) => FEATURED_REPOSITORY_NAMES[repo.name],
  );
  const languageCount = statistics.languageDistribution.length;
  const freshness =
    status.source === "live"
      ? "GitHub API · hourly refresh"
      : status.source === "cache"
        ? "Cached GitHub data · hourly refresh"
        : "Snapshot · GitHub unavailable";

  return (
    <section id="open-source" aria-labelledby="open-source-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:py-24">
        <SectionHeading
          index="06"
          label="Open Source"
          title={<span id="open-source-title">Building in public.</span>}
          lede="From personal experiments to tools built for other developers."
        />

        <dl className="mt-10 grid grid-cols-3 gap-x-6 gap-y-6 border-t border-line pt-6 lg:mt-14">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Public repositories
            </dt>
            <dd className="mt-2 font-serif text-[2rem] leading-none">
              {statistics.displayedRepos}
            </dd>
            <dd className="mt-1 text-xs text-muted">
              of {statistics.publicRepos} public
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
              {statistics.originalRepos} original
              {statistics.originalRepos === 1 ? "" : "s"}
            </dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Languages
            </dt>
            <dd className="mt-2 font-serif text-[2rem] leading-none">
              {languageCount}
            </dd>
            <dd className="mt-1 text-xs text-muted">Primary languages</dd>
          </div>
        </dl>

        {featured.length > 0 ? (
          <ul className="mt-10 grid gap-px border border-line bg-line md:grid-cols-2">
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
                  <p className="mt-3 line-clamp-3 text-sm leading-[1.65] text-muted">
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
                  {repo.license ? (
                    <div className="flex gap-2">
                      <dt>License</dt>
                      <dd className="text-paper normal-case tracking-normal">{repo.license}</dd>
                    </div>
                  ) : null}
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
                  {caseStudySlugFor(repo.name) ? (
                    <Link
                      href={`/projects/${caseStudySlugFor(repo.name)}`}
                      className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                    >
                      Case study
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-10 border border-line bg-surface px-5 py-6 text-sm leading-[1.65] text-muted">
            Featured repositories are unavailable right now. The full
            repository list is on the GitHub page.
          </p>
        )}

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
            <StatusBadge
              label={freshness}
              tone={status.source === "fallback" ? "warning" : "success"}
            />
            <span>
              {status.source === "fallback"
                ? `Verified snapshot ${status.snapshotAt ?? ""}`
                : "Hourly refresh"}
            </span>
          </p>
          <Link
            href="/github"
            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
          >
            Explore all repositories
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
