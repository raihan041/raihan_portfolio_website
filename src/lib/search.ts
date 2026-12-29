import "server-only";
import { experience } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { getArticles } from "./articles";
import { getNavigation, getProjects, isLive } from "./content";

export interface SearchItem {
  group: "Pages" | "Projects" | "Experience" | "Articles" | "Technologies";
  label: string;
  detail?: string;
  href: string;
}

export function buildSearchIndex(): SearchItem[] {
  const projects = getProjects();
  const technologies = new Map<string, SearchItem>();
  for (const project of projects) {
    for (const tech of project.technologies) {
      technologies.set(tech, {
        group: "Technologies",
        label: tech,
        detail: "Projects",
        href: `/projects?tech=${encodeURIComponent(tech)}`,
      });
    }
  }
  for (const area of expertise) {
    for (const tech of area.technologies) {
      if (technologies.has(tech)) continue;
      technologies.set(tech, {
        group: "Technologies",
        label: tech,
        detail: area.title,
        href: `/expertise#${area.slug}`,
      });
    }
  }
  return [
    { group: "Pages", label: "Home", href: "/" },
    ...getNavigation().map((item) => ({
      group: "Pages" as const,
      label: item.label,
      detail: item.description,
      href: item.href,
    })),
    ...projects.map((project) => ({
      group: "Projects" as const,
      label: project.title,
      detail: project.organization,
      href: `/projects/${project.slug}`,
    })),
    ...experience.map((job) => ({
      group: "Experience" as const,
      label: job.company,
      detail: job.title,
      href: `/experience#${job.slug}`,
    })),
    ...(isLive("articles") ? getArticles() : []).map((article) => ({
      group: "Articles" as const,
      label: article.title,
      href: `/articles/${article.slug}`,
    })),
    ...[...technologies.values()].sort((a, b) => a.label.localeCompare(b.label)),
  ];
}
