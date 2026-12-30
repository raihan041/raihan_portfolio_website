export type Visibility = "public" | "draft";

/** A calendar month, e.g. "2024-10". */
export type YearMonth = `${number}-${number}`;

export interface LinkItem {
  label: string;
  url: string;
}

/* ---------- Profile ---------- */

export interface Profile {
  name: string;
  /** Initials shown until a photograph is added. */
  initials: string;
  title: string;
  headline: string;
  summary: string;
  /** Longer background, one string per paragraph. */
  about: string[];
  location: string;
  email: string;
  resumePath: string;
  linkedin?: string;
  github?: string;
  leetcode?: string;
  education: {
    degree: string;
    institution: string;
    shortInstitution: string;
    year: string;
    thesis?: string;
    /** Result or group, e.g. "GPA 5.00" or "Science". */
    note?: string;
  }[];
  /** Life outside work, shown on the About page. */
  interests: { title: string; detail: string }[];
  /** Short facts beside the homepage introduction. */
  glance: { label: string; value: string }[];
}

export interface SkillGroup {
  title: string;
  /** Items are shown in this order, strongest first. */
  items: string[];
}

/* ---------- Projects ---------- */

export type ProjectCategory =
  | "Enterprise Software"
  | "Government and FinTech"
  | "Booking and Reservation"
  | "SaaS"
  | "E-commerce and Payments"
  | "Mobile Applications"
  | "Websites"
  | "Cloud Infrastructure"
  | "Personal Projects"
  | "AI and Research";

/** Abstract cover drawing used while a project has no cover image. */
export type CoverMotif =
  | "slots"
  | "contact-sheet"
  | "venue"
  | "ledger"
  | "receipt"
  | "payslips"
  | "accrual"
  | "house"
  | "network"
  | "gateway"
  | "cash"
  | "form"
  | "floors";

export interface Screenshot {
  /** File name inside public/images/projects/[slug]/, or an absolute public path. */
  src: string;
  alt: string;
  caption?: string;
  /** Portrait frame for phone captures. Inferred when the file name starts with "mobile". */
  device?: "desktop" | "mobile";
}

export interface Project {
  slug: string;
  title: string;
  shortDescription: string;
  visibility: Visibility;
  /** Day the page text last changed in a way readers would notice, e.g. "2026-12-30". Used in the sitemap. */
  updated?: string;
  featured: boolean;
  /** Lower numbers are listed first. */
  order: number;
  category: ProjectCategory[];
  technologies: string[];
  motif: CoverMotif;

  /** One string per paragraph. */
  overview?: string[];
  organization?: string;
  industry?: string;
  role?: string;
  /** How the work was shared, so team delivery is never presented as solo work. */
  teamContext?: string;
  startDate?: YearMonth;
  endDate?: YearMonth;
  status?: "completed" | "ongoing" | "in production" | "archived";
  /** Overrides an auto-detected cover.* file. */
  coverImage?: string;
  /** Says what the cover shows, e.g. "The public portal, captured December 2026". */
  coverCaption?: string;
  /**
   * Figures the owner publishes about the whole system. They are shown with their
   * source, separately from your own outcomes.
   */
  systemFacts?: { source: LinkItem; items: { value: string; label: string }[] };
  /** Adds an interactive demonstration to the page. */
  demo?: "booking";

  businessProblem?: string;
  objectives?: string[];
  scope?: string;
  features?: string[];
  contributions?: string[];
  responsibilities?: string[];
  leadership?: string[];
  challenges?: { problem: string; solution: string }[];
  architecture?: {
    description?: string;
    /** Slug of a design in src/content/architecture. */
    design?: string;
  };
  securityConsiderations?: string[];
  scalabilityConsiderations?: string[];
  outcomes?: { description: string; metric?: string }[];
  screenshots?: Screenshot[];
  lessonsLearned?: string[];
  relatedProjects?: string[];
  links?: LinkItem[];
  /** Shows a note that some details are withheld. */
  confidential?: boolean;
}

/* ---------- Architecture ---------- */

export type NodeKind = "client" | "service" | "data" | "worker" | "external" | "security";

export interface DiagramNode {
  id: string;
  label: string;
  kind: NodeKind;
  description: string;
  /** Grid position. Narrow screens swap the axes, so the flow runs downwards. */
  col: number;
  row: number;
}

export interface DiagramEdge {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface ArchitectureDesign {
  slug: string;
  title: string;
  /** "actual" describes a delivered system. The other two are labelled as such on the site. */
  basis: "actual" | "illustrative" | "proposed";
  visibility: Visibility;
  order: number;
  summary: string;
  decisions: { title: string; detail: string }[];
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

/* ---------- Experience ---------- */

export interface Experience {
  slug: string;
  company: string;
  /** Path under public/, e.g. /images/companies/devizur.svg */
  logo?: string;
  /** Company or programme website. */
  url?: string;
  title: string;
  /** Titles held at the same company, newest first. Leave out if there was only one. */
  positions?: { title: string; startDate: YearMonth; endDate?: YearMonth; current?: boolean }[];
  /** Leave dates out when they are not verified and use durationLabel. */
  startDate?: YearMonth;
  endDate?: YearMonth;
  current?: boolean;
  durationLabel?: string;
  location?: string;
  employmentType?: string;
  summary: string;
  responsibilities?: string[];
  contributions?: string[];
  technologies: string[];
  projects: string[];
}

/* ---------- Expertise ---------- */

export interface ExpertiseArea {
  slug: string;
  title: string;
  description: string;
  capabilities: string[];
  technologies: string[];
  projects: string[];
}

export interface LeadershipPractice {
  title: string;
  detail: string;
  evidence?: { label: string; href: string };
}

/* ---------- Certifications and research ---------- */

export interface Certification {
  name: string;
  issuer: string;
  status: "earned" | "in-progress" | "planned";
  visibility: Visibility;
  awardDate?: YearMonth;
  expirationDate?: YearMonth;
  credentialId?: string;
  verificationUrl?: string;
  /** Path under public/, e.g. /images/certifications/az-204.png */
  badge?: string;
  /** Scan or PDF of the certificate, under public/ */
  certificateFile?: string;
  description?: string;
}

export interface ResearchEntry {
  slug: string;
  title: string;
  /** Shorter title for browser tabs and search results. */
  seoTitle?: string;
  visibility: Visibility;
  /** Day the page text last changed in a way readers would notice, e.g. "2026-12-30". Used in the sitemap. */
  updated?: string;
  area: string;
  /** e.g. "Undergraduate thesis", "Preprint", "Published". */
  publicationStatus: string;
  /** One or two sentences, used on the homepage. */
  summary?: string;
  abstract?: string;
  /** Longer explanation, shown as headed paragraphs. */
  sections?: { title: string; body: string }[];
  authors: string[];
  collaborators?: string[];
  institution?: string;
  date?: string;
  doi?: string;
  paperUrl?: string;
  repositoryUrl?: string;
  datasetUrl?: string;
  /** Path under public/, e.g. /papers/thesis.pdf */
  pdf?: string;
}
