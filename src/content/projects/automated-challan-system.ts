import type { Project } from "@/types/content";

export const acs: Project = {
  slug: "automated-challan-system",
  title: "Automated Challan System (ACS)",
  shortDescription:
    "Government payments for taxes, passport fees and other charges. I delivered the mobile app end to end.",
  visibility: "public",
  updated: "2026-12-30",
  featured: true,
  order: 40,
  category: ["Government and FinTech", "Mobile Applications", "E-commerce and Payments"],
  technologies: ["C#", "ASP.NET Core", "Angular", "Bootstrap"],
  motif: "receipt",
  overview: [
    "A challan is the deposit slip used to pay money to the government in Bangladesh. The Automated Challan System, known as A-Challan, replaces the manual version with an online one. The Finance Division introduced it in the 2019-20 fiscal year.",
    "People can pay taxes, passport fees and other government charges at bank counters or through internet banking, mobile wallets and cards. The money reaches the treasury in real time, and anyone can check online that a challan is genuine.",
    "I built the mobile app end to end and contributed to the web version.",
  ],
  organization: "Ministry of Finance, Bangladesh",
  industry: "Public finance",
  role: "Senior Software Engineer (IT Consultant)",
  teamContext: "I implemented the mobile app. The web version was a wider team effort.",
  features: [
    "Tax payments to the National Board of Revenue",
    "Passport fee payments",
    "Deposits to any government account code",
    "Payment by bank, internet banking, mobile wallet or card",
    "Online challan verification",
  ],
  contributions: ["Implemented the mobile app end to end.", "Contributed to the web version."],
  relatedProjects: ["ibas-integrated-budget-accounting", "payment-gateway-integration"],
  businessProblem:
    "With manual challans, records at the bank, the accounts office and the receiving agency had to be matched after the payment. A-Challan reconciles them automatically, so each agency can see its deposits straight away.",
  systemFacts: {
    source: {
      label: "iBAS++ portal",
      url: "https://ibas.finance.gov.bd/",
    },
    items: [
      {
        value: "Tk 2.2 trillion+",
        label: "revenue collected through A-Challan in FY 2023-24",
      },
    ],
  },
  coverCaption:
    "The public A-Challan website, captured December 2026. The mobile app is not shown.",
  screenshots: [
    {
      src: "01-passport-fee.jpg",
      alt: "Passport fee form with fields for application type, delivery type, amount and VAT",
      caption: "Passport fee payment on the public website.",
    },
    {
      src: "02-all-codes.jpg",
      alt: "General deposit form for choosing an office, an economic code and an amount",
      caption: "Deposit to any government account code.",
    },
    {
      src: "03-about.jpg",
      alt: "Page in Bangla explaining how A-Challan works and which banks accept it",
      caption: "How A-Challan works, from the public website.",
    },
  ],
  links: [
    {
      label: "A-Challan website",
      url: "https://achallan.gov.bd/acs/v2/general/home",
    },
  ],
};
