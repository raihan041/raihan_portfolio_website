import type { Project } from "@/types/content";

export const payroll: Project = {
  slug: "government-payroll-management",
  title: "Government Payroll Management",
  shortDescription: "Salary calculation and disbursement for government employees within iBAS++.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 60,
  category: ["Government and FinTech", "Enterprise Software"],
  technologies: ["C#", "ASP.NET Core", "jQuery"],
  motif: "payslips",
  overview: [
    "Government employees in Bangladesh are paid through iBAS++. Officers submit their pay bills online, the accounts office approves them, and salaries are sent by electronic transfer. The pay bill also produces provident fund, loan and income tax statements.",
    "I developed payroll modules, including the logic that calculates and disburses pay. I also worked on payroll for the Army, Navy and Air Force, which has its own page.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "Part of the iBAS++ programme team.",
  contributions: [
    "Developed payroll modules for government employees.",
    "Implemented calculation and disbursement logic, consistent across interface, services and database.",
  ],
  relatedProjects: [
    "armed-forces-payroll",
    "ibas-integrated-budget-accounting",
    "provident-fund-pension-workflows",
  ],
  businessProblem:
    "Pay is built from many parts, such as basic salary, allowances and deductions, and the rules differ between services. The armed forces needed their own payroll.",
  features: ["Pay calculation", "Online pay bills", "Salary disbursement"],
  challenges: [
    {
      problem:
        "The same salary figure appears on screen, in the database and in the payment itself.",
      solution:
        "The calculation logic was kept consistent across the interface, services and database, so the figures agree.",
    },
  ],
  systemFacts: {
    source: {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
    items: [
      {
        value: "280,000+",
        label: "gazetted officers submit pay bills through iBAS++",
      },
      {
        value: "1 million+",
        label: "non-gazetted staff receive salaries by electronic transfer",
      },
    ],
  },
  coverCaption:
    "Published overview of electronic salary payments on the public iBAS++ portal, captured December 2026.",
  screenshots: [
    {
      src: "/images/projects/ibas-integrated-budget-accounting/03-modules.jpg",
      alt: "Grid of iBAS++ modules, including budget, pension, payroll and HR management",
      caption: "iBAS++ modules, from the public portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/01-e-services.jpg",
      alt: "e-Services page of the iBAS++ portal, with cards for house loans, pensions, pay bills and other services",
      caption: "e-Services on the public iBAS++ portal.",
    },
  ],
  links: [
    {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
  ],
};
