import type { Project } from "@/types/content";

export const pension: Project = {
  slug: "provident-fund-pension-workflows",
  title: "Government Provident Fund and Pension Workflows",
  shortDescription: "GPF, DSPF and pension calculation and disbursement within iBAS++.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 70,
  category: ["Government and FinTech", "Enterprise Software"],
  technologies: ["C#", "ASP.NET Core", "jQuery"],
  motif: "accrual",
  overview: [
    "The General Provident Fund (GPF) is a savings scheme for government employees: they contribute from their salary and draw on the balance later. The armed forces have their own fund, DSPF. Pensions then provide income after retirement. Both are handled in iBAS++, and pensioners receive their monthly payment by electronic transfer.",
    "I developed the GPF, DSPF and pension modules, along with the calculation and disbursement workflows behind them.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "Part of the iBAS++ programme team.",
  contributions: [
    "Developed GPF and pension modules for government employees.",
    "Developed DSPF, the provident fund for the armed forces.",
    "Built the calculation and disbursement workflows behind them.",
  ],
  relatedProjects: [
    "armed-forces-payroll",
    "ibas-integrated-budget-accounting",
    "government-payroll-management",
  ],
  businessProblem:
    "These balances build up over a whole career. An early mistake carries forward, so the calculation has to stay correct over many years of records.",
  features: [
    "GPF for government employees",
    "DSPF for the armed forces",
    "Pension calculation",
    "Disbursement workflows",
  ],
  coverCaption: "An abstract drawing, not a screen from the system.",
  screenshots: [
    {
      src: "/images/projects/ibas-integrated-budget-accounting/03-modules.jpg",
      alt: "Grid of iBAS++ modules, including budget, pension, payroll and HR management",
      caption: "iBAS++ modules, from the public portal.",
    },
    {
      src: "/images/projects/government-payroll-management/cover.jpg",
      alt: "Published overview of electronic payments, with recipients and the pay bill procedure",
      caption: "Overview of electronic payments, from the public iBAS++ portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/01-e-services.jpg",
      alt: "e-Services page of the iBAS++ portal, with cards for house loans, pensions, pay bills and other services",
      caption: "e-Services on the public iBAS++ portal.",
    },
  ],
  links: [
    {
      label: "Pension and GPF website",
      url: "https://www.cafopfm.gov.bd/",
    },
    {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
  ],
};
