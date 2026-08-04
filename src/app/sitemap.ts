import type { MetadataRoute } from "next";
import { siteConfig, portfolioCategories } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/portfolio", "/films", "/find-me", "/testimonials", "/contact"].map(
    (path) => ({
      url: `${siteConfig.url}${path}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const portfolioRoutes = portfolioCategories.map((cat) => ({
    url: `${siteConfig.url}/portfolio/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...portfolioRoutes];
}
