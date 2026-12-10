import type { MetadataRoute } from "next";

const SITE_URL = "https://zkafizh-portfolio.vercel.app";

/** Production (Vercel_ENV=production) is indexable; previews/local are not. */
export function isProductionDeployment(): boolean {
  return process.env.VERCEL_ENV === "production";
}

export default function robots(): MetadataRoute.Robots {
  if (!isProductionDeployment()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
