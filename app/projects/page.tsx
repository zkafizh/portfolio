import type { Metadata } from "next";
import { ProjectExplorer } from "@/components/project-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { projects } from "@/content/projects";
import { defaultOgImage } from "@/lib/seo";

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
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary",
    title: "All projects — Azka Hafizh",
    description:
      "Verified software, AI, game, mobile, and creative-technology projects with search and discipline filters.",
    images: [defaultOgImage.url],
  },
};

export default function ProjectsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="all-projects-title" className="page-hero">
          <div className="page-wrap">
            <p className="ph-folio">
              02 <span aria-hidden="true">/</span> Archive
            </p>
            <h1 id="all-projects-title" className="page-title">
              All projects, <em>on the record.</em>
            </h1>
            <p className="page-lede">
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
