import "server-only";
import { architectureDesigns } from "@/content/architecture";
import { certifications } from "@/content/certifications";
import { navigation, type NavItem } from "@/content/navigation";
import { projects } from "@/content/projects";
import { research } from "@/content/research";
import { siteConfig, type OptionalSection } from "@/content/site";
import type { Visibility } from "@/types/content";
import { getArticles } from "./articles";
import { showDrafts } from "./env";

function published<T extends { visibility: Visibility }>(items: T[]): T[] {
  return showDrafts ? items : items.filter((item) => item.visibility === "public");
}

export const getProjects = () => published(projects).sort((a, b) => a.order - b.order);
export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);
export const getFeaturedProjects = () => getProjects().filter((p) => p.featured);

/** Resolves slugs to visible projects, dropping drafts and unknown slugs. */
export const resolveProjects = (slugs: string[] = []) =>
  slugs.flatMap((slug) => getProject(slug) ?? []);

export const getDesigns = () => published(architectureDesigns).sort((a, b) => a.order - b.order);
export const getDesign = (slug?: string) => getDesigns().find((d) => d.slug === slug);
export const getResearch = () => published(research);
export const getCertifications = () => published(certifications);

export const isEnabled = (section: OptionalSection) => siteConfig.sections[section];

/** Enabled, and has something to show. Drives navigation, homepage and sitemap. */
export function isLive(section: OptionalSection): boolean {
  if (!isEnabled(section)) return false;
  switch (section) {
    case "articles":
      return getArticles().length > 0;
    case "certifications":
      return getCertifications().length > 0;
    case "research":
      return getResearch().length > 0;
    case "architecture":
      return getDesigns().length > 0;
    case "recruiter":
      return true;
  }
}

export const getNavigation = (): NavItem[] =>
  navigation.filter((item) => !item.section || isLive(item.section));
