/** Site-wide configuration. Content lives in the other files in this folder. */
export const siteConfig = {
  /** The one public address, without a trailing slash. Must match the main domain in Vercel. */
  url: "https://soudalraihan.com",
  name: "Soud Al Raihan",
  titleTemplate: "%s | Soud Al Raihan",
  defaultTitle: "Soud Al Raihan | Senior Software Engineer & Technical Lead",
  description:
    "Portfolio of Soud Al Raihan, senior full-stack software engineer and technical lead, BUET graduate. 10+ years, working in .NET, React, Next.js and Azure.",
  /** Main technologies named in the structured data. */
  keyTechnologies: [".NET", "React", "Next.js", "PostgreSQL", "Azure"],
  locale: "en_GB",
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
