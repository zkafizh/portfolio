import { ArrowUpRight } from "lucide-react";
import { currentlyBuilding } from "@/content/currently";
import type { GitHubDataset } from "@/content/github-types";
import { profile } from "@/content/profile";
import { featuredProjects } from "@/content/projects";

const count = (value: number) => String(value).padStart(2, "0");

export function IdentityStrip({ dataset }: { dataset: GitHubDataset }) {
  return (
    <section aria-labelledby="identity-title" className="border-b border-line">
      <h2 id="identity-title" className="sr-only">
        Technical identity
      </h2>
      <div className="mx-auto grid max-w-[1320px] grid-cols-2 divide-x divide-y divide-line border-line px-0 sm:grid-cols-2 lg:grid-cols-4 lg:divide-y-0">
        <div className="p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Selected projects
          </p>
          <p className="mt-4 font-serif text-[3.25rem] leading-none tracking-[-0.03em]">
            {count(featuredProjects.length)}
          </p>
          <p className="mt-3 max-w-[22ch] text-sm leading-[1.5] text-muted">
            Software, AI, and creative technology.
          </p>
        </div>

        <div className="p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Public repos with source
          </p>
          <p className="mt-4 font-serif text-[3.25rem] leading-none tracking-[-0.03em]">
            {count(dataset.statistics.displayedRepos)}
          </p>
          <p className="mt-3 max-w-[24ch] text-sm leading-[1.5] text-muted">
            {dataset.status.source === "fallback"
              ? `Snapshot · ${dataset.status.snapshotAt ?? "—"}`
              : "GitHub API · hourly refresh"}
          </p>
        </div>

        <div className="p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Active builds
          </p>
          <p className="mt-4 font-serif text-[3.25rem] leading-none tracking-[-0.03em]">
            {count(currentlyBuilding.length)}
          </p>
          <a
            href="#currently"
            className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm text-muted transition-colors duration-200 hover:text-accent"
          >
            See what is moving
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="p-5 md:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            GitHub
          </p>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 inline-flex min-h-11 items-center gap-2 font-serif text-[2rem] leading-none tracking-[-0.02em] transition-colors duration-200 hover:text-accent"
          >
            zkafizh
            <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
          </a>
          <p className="mt-3 max-w-[24ch] text-sm leading-[1.5] text-muted">
            Public repositories and work in progress.
          </p>
        </div>
      </div>
    </section>
  );
}
