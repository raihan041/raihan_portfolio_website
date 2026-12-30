import type { MetadataRoute } from "next";
import { getArticles } from "@/lib/articles";
import { getNavigation, getProjects, getResearch, isLive } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { getCoverImage, getProfilePhoto, getScreenshots } from "@/lib/images";

const latest = (dates: (string | undefined)[]) => dates.filter(Boolean).sort().at(-1);

/** Lists public pages only. `lastModified` is left out where no date is recorded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const projects = getProjects();
  const articles = isLive("articles") ? getArticles() : [];
  const photo = getProfilePhoto();

  const listDates: Record<string, string | undefined> = {
    "/projects": latest(projects.map(({ updated }) => updated)),
    "/articles": latest(articles.map(({ updated, date }) => updated ?? date)),
    "/research": latest(getResearch().map(({ updated }) => updated)),
  };
  const page = (path: string, lastModified?: string, images: string[] = []) => ({
    url: `${siteUrl}${path}`,
    ...(lastModified && { lastModified }),
    ...(images.length > 0 && { images: images.map((image) => `${siteUrl}${image}`) }),
  });

  return [
    page("", undefined, photo ? [photo] : []),
    ...getNavigation().map(({ href }) => page(href, listDates[href])),
    ...projects.map((project) => {
      const images = [getCoverImage(project), ...getScreenshots(project).map(({ src }) => src)];
      const unique = [...new Set(images)].filter((image) => image !== undefined);
      return page(`/projects/${project.slug}`, project.updated, unique);
    }),
    ...articles.map(({ slug, date, updated }) => page(`/articles/${slug}`, updated ?? date)),
  ];
}
