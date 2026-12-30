import type { Project } from "@/types/content";

export const gateway: Project = {
  slug: "payment-gateway-integration",
  title: "Third-party Payment Gateway Integration",
  shortDescription:
    "EWAY payments for Job Machine, an Australian job platform, over REST and SOAP.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 100,
  category: ["E-commerce and Payments"],
  technologies: ["EWAY", "REST APIs", "SOAP"],
  motif: "gateway",
  overview: [
    "Job Machine is an Australian job platform that needed to take online payments. I worked on its website at Astha IT and integrated EWAY, a payment gateway used by Australian businesses.",
    "The work used both of EWAY's interfaces: the newer REST API and the older SOAP service.",
  ],
  organization: "Job Machine, through Astha IT Research & Consultancy Ltd.",
  role: "Junior Software Engineer",
  industry: "Recruitment",
  contributions: [
    "Worked on the Job Machine website at Astha IT.",
    "Integrated EWAY using both its REST and SOAP interfaces.",
  ],
  relatedProjects: ["strata-management-system", "cpi-payment-system", "automated-challan-system"],
  businessProblem:
    "A payment passes through a system you do not control. The application has to handle approved, declined and unanswered requests without charging a customer twice or losing an order.",
  features: ["Online payments through EWAY", "REST and SOAP integration"],
  coverCaption: "EWAY's public website, captured December 2026.",
  links: [
    {
      label: "EWAY website",
      url: "https://www.eway.com.au/",
    },
  ],
};
