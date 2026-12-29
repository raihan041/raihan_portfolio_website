/** Site-wide configuration. Content lives in the other files in this folder. */
export const siteConfig = {
  name: "Soud Al Raihan",
  titleTemplate: "%s | Soud Al Raihan",
  defaultTitle: "Soud Al Raihan | Senior Software Engineer & Technical Lead",
  description:
    "Senior software engineer and technical lead with 10+ years of experience, including 5+ years on government finance systems in Bangladesh.",
  locale: "en_US",
  /** "system" follows the visitor's device; "dark" or "light" sets a fixed starting theme. */
  defaultTheme: "system" as "system" | "dark" | "light",
  /** Set to true to show the search button and turn on its Ctrl+K shortcut. */
  search: false as boolean,
  /**
   * Turn whole sections off here. A disabled section returns 404 and leaves the
   * navigation, homepage, search and sitemap.
   */
  sections: {
    architecture: true,
    articles: true,
    research: true,
    certifications: true,
    recruiter: true,
  },
};

export type OptionalSection = keyof typeof siteConfig.sections;
