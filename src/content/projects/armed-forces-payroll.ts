import type { Project } from "@/types/content";

export const armedForces: Project = {
  slug: "armed-forces-payroll",
  title: "Armed Forces Payroll and Provident Fund",
  shortDescription:
    "Payroll for the Bangladesh Army, Navy and Air Force, and their provident fund (DSPF), within iBAS++.",
  visibility: "public",
  updated: "2026-12-30",
  featured: false,
  order: 55,
  category: ["Government and FinTech", "Enterprise Software"],
  technologies: ["C#", "ASP.NET Core", "jQuery"],
  motif: "payslips",
  overview: [
    "iBAS++ is not only for civilian government employees. It also handles pay for the Bangladesh Army, Navy and Air Force, and DSPF, the provident fund for the armed forces.",
    "I worked on the payroll systems for all three services and on DSPF, as part of the iBAS++ programme.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance and defence",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "Part of the iBAS++ programme team.",
  contributions: [
    "Developed payroll for the Bangladesh Army, Navy and Air Force.",
    "Developed DSPF, the provident fund for the armed forces.",
    "Implemented calculation and disbursement logic, consistent across interface, services and database.",
  ],
  relatedProjects: [
    "ibas-integrated-budget-accounting",
    "government-payroll-management",
    "provident-fund-pension-workflows",
  ],
  businessProblem:
    "Armed forces pay follows its own rules, separate from civilian pay. A provident fund balance also builds up over a whole career, so each figure has to be right from the start.",
  features: [
    "Bangladesh Army payroll",
    "Bangladesh Navy payroll",
    "Bangladesh Air Force payroll",
    "DSPF for the armed forces",
    "Salary disbursement",
  ],
  coverCaption: "An abstract drawing, not a screen from the system.",
  links: [{ label: "iBAS++ portal", url: "https://ibas.finance.gov.bd/" }],
};
