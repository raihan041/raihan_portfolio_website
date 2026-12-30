import type { Project } from "@/types/content";

export const cpi: Project = {
  slug: "cpi-payment-system",
  title: "CPI Payment System",
  shortDescription: "Payment platform for the cash recycler machines used in US retail shops.",
  visibility: "public",
  updated: "2026-12-29",
  featured: false,
  order: 110,
  category: ["E-commerce and Payments", "Enterprise Software"],
  technologies: [],
  motif: "cash",
  overview: [
    "Crane Payment Innovations (CPI) makes payment technology for retail, vending, gaming, banking and transport. Its products include machines that accept, count and reuse cash at the point of sale.",
    "The CPI Payment System is the software behind cash recycler machines in US retail shops. I worked on it at Relisource, building backend and frontend features and working on identity and access management.",
  ],
  organization: "Crane Payment Innovations, through Relisource Technology Ltd.",
  industry: "Retail payments",
  role: "Software Engineer",
  contributions: [
    "Developed backend and frontend features.",
    "Worked with identity and access management.",
  ],
  relatedProjects: ["payment-gateway-integration", "clinical-trial-applications"],
  businessProblem:
    "Counting cash by hand takes staff time and leads to mistakes. A cash recycler accepts notes and coins, stores them and pays them out again as change. The software has to keep an accurate record of that money and control who can access it.",
  features: ["Payment software for cash recycler machines", "Identity and access management"],
  coverCaption:
    "CPI's public website, captured December 2026. The software I worked on is not shown.",
  screenshots: [
    {
      src: "02-cash-recyclers.jpg",
      alt: "CPI page showing two teller cash recycler machines",
      caption: "Cash recycler machines on CPI's public website.",
    },
    {
      src: "01-retail.jpg",
      alt: "Retail page of the CPI website, showing a self-checkout machine",
      caption: "Retail products on CPI's public website.",
    },
    {
      src: "03-self-checkout.jpg",
      alt: "Self-checkout page of the CPI website",
      caption: "Self-checkout on CPI's public website.",
    },
  ],
  securityConsiderations: ["Identity and access management for the people who use the system."],
  links: [
    {
      label: "CPI website",
      url: "https://www.cranepi.com/en",
    },
  ],
};
