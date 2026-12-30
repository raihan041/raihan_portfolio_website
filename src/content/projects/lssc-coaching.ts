import type { Project } from "@/types/content";

export const lssc: Project = {
  slug: "lssc-coaching",
  title: "LSSC Coaching Website",
  shortDescription:
    "A four-page website for a Melbourne strength and conditioning coach, built to turn visitors into enquiries.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 95,
  category: ["Websites"],
  technologies: ["Next.js", "React", "Tailwind CSS", "Vercel", "Claude", "ChatGPT"],
  motif: "form",
  overview: [
    "LSSC Coaching is a strength and conditioning business in Melbourne. Devizur designed and built its website: a home page, an about page, services and client results.",
    "Each page leads to a consultation enquiry. Visitors can compare coaching options side by side, filter reviews and explore before-and-after results.",
    "My focus was agentic coding: I worked with Claude and ChatGPT as coding agents to build the site.",
  ],
  organization: "Devizur",
  industry: "Health and fitness",
  teamContext: "Delivered by the Devizur team.",
  status: "in production",
  contributions: ["Used agentic coding with Claude and ChatGPT to build the website."],
  features: [
    "Full-screen video introduction",
    "Side-by-side comparison of services",
    "Enquiry form",
    "Before-and-after comparison slider",
    "Reviews filtered by category",
  ],
  coverCaption: "The home page, from Devizur's case study.",
  screenshots: [
    {
      src: "01-services.jpg",
      alt: "Services page headed Three ways to train with LSSC",
      caption: "Coaching options.",
    },
    {
      src: "02-results.jpg",
      alt: "Results page headed Real clients, real results",
      caption: "Client results.",
    },
  ],
  relatedProjects: ["werribee-auto-electrician", "photography-management-platform"],
  links: [
    {
      label: "Live website",
      url: "https://www.lssccoaching.com.au/",
    },
    {
      label: "Devizur case study",
      url: "https://www.devizur.com/our-work/lssc-coaching",
    },
  ],
};
