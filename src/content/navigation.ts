import type { OptionalSection } from "./site";

export interface NavItem {
  label: string;
  href: string;
  description: string;
  /** Shown in the desktop header; every item appears in the mobile menu and footer. */
  primary?: boolean;
  /** Hides the item when the section is disabled or has no public content. */
  section?: OptionalSection;
}

export const navigation: NavItem[] = [
  { label: "Projects", href: "/projects", description: "Case studies", primary: true },
  { label: "Experience", href: "/experience", description: "Career history", primary: true },
  {
    label: "Skills",
    href: "/expertise",
    description: "Technical skills and expertise",
    primary: true,
  },
  {
    label: "Architecture",
    href: "/architecture",
    description: "Interactive system designs",
    primary: true,
    section: "architecture",
  },
  { label: "About", href: "/about", description: "Professional background", primary: true },
  { label: "Articles", href: "/articles", description: "Technical writing", section: "articles" },
  {
    label: "Thesis",
    href: "/research",
    description: "Iris recognition research at BUET",
    primary: true,
    section: "research",
  },
  {
    label: "Certifications",
    href: "/certifications",
    description: "Professional credentials",
    section: "certifications",
  },
  { label: "Contact", href: "/contact", description: "Email and profiles", primary: true },
  {
    label: "Recruiter view",
    href: "/recruiter",
    description: "One-page overview, printable",
    section: "recruiter",
  },
];
