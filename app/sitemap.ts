import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { isProductionDeployment } from "./robots";

const SITE_URL = "https://zkafizh-portfolio.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isProductionDeployment()) return [];
  const staticRoutes = [
    "",
    "/projects",
    "/credentials",
    "/github",
    "/resume",
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...projectRoutes];
}
