import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/project-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "All projects",
  description:
    "Verified software, AI, game, mobile, and creative-technology projects by Muhammad Azka Hafizh, with search and discipline filters.",
  alternates: { canonical: "/projects" },
  openGraph: {
    type: "website",
    title: "All projects — Azka Hafizh",
    description:
      "Verified software, AI, game, mobile, and creative-technology projects with search and discipline filters.",
    url: "/projects",
  },
  twitter: {
    card: "summary",
    title: "All projects — Azka Hafizh",
    description:
      "Verified software, AI, game, mobile, and creative-technology projects with search and discipline filters.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="all-projects-title">
          <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 md:px-8 lg:pb-16 lg:pt-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              02 / Archive
            </p>
            <h1
              id="all-projects-title"
              className="mt-5 max-w-[16ch] font-serif text-[clamp(3.2rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-balance"
            >
              All projects.
            </h1>
            <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.65] text-muted">
              {projects.length} projects across software, AI automation, games,
              and creative technology. Search the archive or filter by
              discipline; private and local builds stay clearly labelled.
            </p>
          </div>
        </section>

        <ProjectExplorer projects={projects} />
      </main>
      <SiteFooter />
    </>
  );
}
