import type { Project } from "@/types/content";

export const ibas: Project = {
  slug: "ibas-integrated-budget-accounting",
  title: "iBAS++: Integrated Budget and Accounting System",
  shortDescription:
    "The Government of Bangladesh's budget and accounting system. I built payroll, pension, provident fund and loan modules, including for the armed forces.",
  visibility: "public",
  updated: "2026-12-30",
  featured: true,
  order: 30,
  category: ["Government and FinTech", "Enterprise Software"],
  technologies: ["C#", "ASP.NET Core", "REST APIs", "OAuth 2.0", "SignalR", "jQuery"],
  motif: "ledger",
  overview: [
    "iBAS++ is the Government of Bangladesh's integrated financial management system, run by the Ministry of Finance. It covers the full cycle of public money: preparing the budget, releasing funds, submitting and approving bills, paying them, and accounting for the result.",
    "It is also where government employees and the Bangladesh Army, Navy and Air Force are paid. The system connects to the employee and pensioner databases, prepares pay bills, and runs provident funds, pensions, loans and advances. Payments go out by electronic transfer through the central bank.",
    "I worked on it for more than five years as a consultant under SPFMS, a World Bank-supported programme.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "Part of the iBAS++ programme team.",
  scope:
    "My work covered calculation and disbursement workflows for government payroll, Army, Navy and Air Force payroll, provident funds (GPF, and DSPF for the armed forces), pensions, house loans and car loans.",
  contributions: [
    "Developed core modules for government payroll, pension, house loan and car loan.",
    "Developed payroll for the Bangladesh Army, Navy and Air Force.",
    "Developed provident fund modules: GPF, and DSPF for the armed forces.",
    "Implemented accuracy-critical calculation and disbursement logic.",
    "Contributed to the iBAS++ Web API with OAuth 2.0 authentication and authorisation.",
  ],
  challenges: [
    {
      problem:
        "Pay, pension and loan figures have to agree wherever they are shown, stored or disbursed.",
      solution:
        "Calculation and disbursement logic was kept consistent across the interface, services and database.",
    },
  ],
  securityConsiderations: ["OAuth 2.0 authentication and authorisation on the Web API."],
  relatedProjects: [
    "armed-forces-payroll",
    "government-payroll-management",
    "provident-fund-pension-workflows",
    "government-house-loan-services",
    "automated-challan-system",
  ],
  businessProblem:
    "Pay, pensions and loans follow detailed government rules, and they affect people's income directly. A wrong figure can mean an incorrect payment, so each calculation has to be right and has to match everywhere it appears.",
  features: [
    "Budget preparation, distribution and fund checks",
    "Online bill submission and approval",
    "Payroll for government employees",
    "Payroll for the Army, Navy and Air Force",
    "Provident funds (GPF and DSPF) and pensions",
    "House and car loans",
    "Payment by electronic funds transfer",
  ],
  systemFacts: {
    source: {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
    items: [
      {
        value: "314,544",
        label: "users",
      },
      {
        value: "31,396",
        label: "offices",
      },
      {
        value: "1,775",
        label: "pay points",
      },
      {
        value: "4.5 million",
        label: "recipients",
      },
    ],
  },
  coverCaption: "The public iBAS++ portal, captured December 2026.",
  screenshots: [
    {
      src: "/images/projects/ibas-integrated-budget-accounting/01-e-services.jpg",
      alt: "e-Services page of the iBAS++ portal, with cards for house loans, pensions, pay bills and other services",
      caption: "e-Services on the public iBAS++ portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/02-integration.jpg",
      alt: "Diagram of iBAS++ connected to banks, tax systems, procurement and employee databases",
      caption: "The systems iBAS++ connects to, from the public portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/03-modules.jpg",
      alt: "Grid of iBAS++ modules, including budget, pension, payroll and HR management",
      caption: "iBAS++ modules, from the public portal.",
    },
    {
      src: "/images/projects/ibas-integrated-budget-accounting/04-spfms.jpg",
      alt: "Page about iBAS++ on the SPFMS programme website",
      caption: "iBAS++ on the SPFMS programme website.",
    },
  ],
  links: [
    {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
    {
      label: "About iBAS++ (SPFMS)",
      url: "https://spfms.gov.bd/home/ibas",
    },
  ],
};
