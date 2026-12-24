import { JsonLd } from "@/components/json-ld";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/case-study";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/content/case-studies";
import { projects } from "@/content/projects";
import { defaultOgImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type ProjectRouteProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProjectRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const caseStudy = caseStudies[slug];

  if (!project || !caseStudy) return {};

  const rasterMedia =
    project.media &&
    !("poster" in project.media) &&
    /\.(png|jpe?g|webp|avif)$/i.test(project.media.src)
      ? project.media
      : null;

  return {
    title: project.title,
    description: caseStudy.lede,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} — Azka Hafizh`,
      description: caseStudy.lede,
      url: `/projects/${project.slug}`,
      images: rasterMedia
        ? [
            {
              url: rasterMedia.src,
              width: rasterMedia.width,
              height: rasterMedia.height,
              alt: rasterMedia.alt,
            },
          ]
        : [defaultOgImage],
    },
    twitter: {
      card: rasterMedia ? "summary_large_image" : "summary",
      title: `${project.title} — Azka Hafizh`,
      description: caseStudy.lede,
      images: rasterMedia ? [rasterMedia.src] : [defaultOgImage.url],
    },
  };
}

export default async function ProjectPage({ params }: ProjectRouteProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  const caseStudy = caseStudies[slug];

  if (!project || !caseStudy) notFound();

  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const orderIndex = ordered.findIndex((item) => item.slug === project.slug);
  const previous = ordered[(orderIndex - 1 + ordered.length) % ordered.length];
  const next = ordered[(orderIndex + 1) % ordered.length];

  const categories = new Set<string>(project.categories);
  const related = projects
    .filter(
      (item) =>
        item.slug !== project.slug &&
        item.categories.some((category) => categories.has(category)),
    )
    .sort((a, b) => a.order - b.order)
    .slice(0, 2);

  if (related.length < 2) {
    for (const item of ordered) {
      if (related.length >= 2) break;
      if (
        item.slug !== project.slug &&
        !related.some((entry) => entry.slug === item.slug)
      ) {
        related.push(item);
      }
    }
  }

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: caseStudy.lede,
    url: `https://zkafizh-portfolio.vercel.app/projects/${project.slug}`,
    author: { "@type": "Person", name: "Muhammad Azka Hafizh" },
    ...(project.media && !("poster" in project.media)
      ? { image: `https://zkafizh-portfolio.vercel.app${project.media.src}` }
      : {}),
  };

  return (
    <>
      <JsonLd data={creativeWorkJsonLd} />
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <CaseStudy
          project={project}
          caseStudy={caseStudy}
          previous={previous}
          next={next}
          related={related}
        />
      </main>
      <SiteFooter />
    </>
  );
}
