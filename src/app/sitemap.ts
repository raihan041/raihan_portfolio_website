import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { getNavigation, getProjects, isLive } from "@/lib/content";
import { siteUrl } from "@/lib/env";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    ...getNavigation().map(({ href }) => ({ url: `${siteUrl}${href}` })),
    ...getProjects().map(({ slug }) => ({ url: `${siteUrl}/projects/${slug}` })),
    ...(isLive("articles") ? getArticles() : []).map(({ slug, date, updated }) => ({
      url: `${siteUrl}/articles/${slug}`,
      lastModified: updated ?? date,
    })),
  ];
}
