import type { Project } from "@/types/content";

export const clinical: Project = {
  slug: "clinical-trial-applications",
  title: "Clinical Trial Management-related Applications",
  shortDescription:
    "Features and fixes for MedAvante's clinical-trial software on web and Windows.",
  visibility: "public",
  updated: "2026-12-29",
  featured: false,
  order: 120,
  category: ["Enterprise Software"],
  technologies: [],
  motif: "form",
  overview: [
    "MedAvante built software for clinical trials, with a focus on electronic clinical outcome assessment (eCOA). That means recording how patients respond to a treatment on a device instead of on paper. The business has since changed hands and has been part of Clario since 2025.",
    "I worked on MedAvante's web and Windows applications at Relisource, delivering new features and fixing defects.",
  ],
  organization: "MedAvante, through Relisource Technology Ltd.",
  industry: "Healthcare research",
  role: "Software Engineer",
  contributions: ["Delivered features and defect fixes across the web and Windows applications."],
  relatedProjects: ["cpi-payment-system"],
  businessProblem:
    "Trial results are only as good as the data behind them. The software has to record assessments completely and consistently, so changes and fixes need care.",
  coverCaption:
    "The public website of Clario, which now owns this business, captured December 2026. The software I worked on is not shown.",
  links: [
    {
      label: "Clario website",
      url: "https://clario.com/",
    },
  ],
  screenshots: [
    {
      src: "01-neuroscience.jpg",
      alt: "eCOA Neuroscience page of the Clario website",
      caption: "Neuroscience trials on Clario's public website.",
    },
    {
      src: "02-home.jpg",
      alt: "Home page of the Clario website",
      caption: "Clario's public website.",
    },
  ],
};
