import type { Project } from "@/types/content";

export const houseLoan: Project = {
  slug: "government-house-loan-services",
  title: "Government House Loan Services",
  shortDescription: "A government platform for house loans.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 80,
  category: ["Government and FinTech"],
  technologies: ["C#", "ASP.NET MVC", "jQuery", "Bootstrap"],
  motif: "house",
  overview: [
    "Government employees in Bangladesh can take subsidised loans to buy or build a home. The house loan service works out repayments and the government's share of the interest.",
    "I built the government house loan platform, and also developed the house loan and car loan modules inside iBAS++.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "Delivered within the SPFMS / iBAS++ programme.",
  contributions: [
    "Built the government house loan platform.",
    "Built employee loan calculation and disbursement workflows in iBAS++.",
  ],
  relatedProjects: ["ibas-integrated-budget-accounting"],
  businessProblem:
    "A subsidised loan has two payers, the employee and the government. Both amounts have to be calculated for every repayment and must add up.",
  features: ["Loan repayment calculation", "Subsidy calculation", "Loan disbursement"],
  coverCaption: "The public login page of the house loan platform, captured December 2026.",
  screenshots: [
    {
      src: "/images/projects/ibas-integrated-budget-accounting/01-e-services.jpg",
      alt: "e-Services page of the iBAS++ portal, with cards for house loans, pensions, pay bills and other services",
      caption: "e-Services on the public iBAS++ portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/03-modules.jpg",
      alt: "Grid of iBAS++ modules, including budget, pension, payroll and HR management",
      caption: "iBAS++ modules, from the public portal.",
    },
  ],
  links: [
    {
      label: "House loan platform",
      url: "https://houseloan.finance.gov.bd/",
    },
    {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
  ],
};
