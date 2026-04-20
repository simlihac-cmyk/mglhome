import type { MetadataRoute } from "next";

import { getGalleryItems, getNewsSlugs, getResearchSlugs, getSiteConfig } from "@/content/loaders";
import { locales } from "@/lib/i18n";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [config, researchSlugs, newsSlugs, galleryItems] = await Promise.all([
    getSiteConfig(),
    getResearchSlugs(),
    getNewsSlugs(),
    getGalleryItems(),
  ]);

  const baseUrl = config.lab.siteUrl.replace(/\/$/, "");
  const staticRoutes = ["", "/research", "/publications", "/people", "/resources", "/contact"];
  const dynamicRoutes = [
    ...researchSlugs.map((slug) => `/research/${slug}`),
    ...newsSlugs.map((slug) => `/news/${slug}`),
    ...galleryItems.map((item) => `/resources/gallery/${item.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].flatMap((route) =>
    locales.map((locale) => ({
      url: `${baseUrl}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.7,
    })),
  );
}
