import type { ExpertiseArea, LeadershipPractice } from "@/types/content";

export const expertise: ExpertiseArea[] = [
  {
    slug: "backend",
    title: "Backend Engineering",
    description:
      "Services and domain logic for payroll, bookings and payments, where a wrong result costs someone money.",
    capabilities: [
      "Domain modelling",
      "REST and GraphQL APIs",
      "Background processing",
      "Payment gateway integration",
    ],
    technologies: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Node.js",
      "Java",
      "Python",
      "GraphQL",
      "REST APIs",
    ],
    projects: [
      "ibas-integrated-budget-accounting",
      "pos-booking-management-system",
      "strata-management-system",
    ],
  },
  {
    slug: "frontend",
    title: "Frontend Engineering",
    description:
      "Business interfaces and customer-facing products, built alongside the APIs they depend on.",
    capabilities: [
      "Full-stack feature delivery",
      "Data-heavy business screens",
      "Customer-facing interfaces",
    ],
    technologies: ["React", "Next.js", "TypeScript", "JavaScript"],
    projects: ["designer-collaboration-platform", "photography-management-platform"],
  },
  {
    slug: "database",
    title: "Database Engineering",
    description:
      "Schema design that carries the business rules, including booking rules and financial calculations.",
    capabilities: [
      "Relational design",
      "Concurrency-safe operations",
      "NoSQL data stores",
      "Caching",
    ],
    technologies: [
      "PostgreSQL",
      "Oracle",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "DynamoDB",
      "Cosmos DB",
      "Redis",
    ],
    projects: ["funlab-booking-platform", "ibas-integrated-budget-accounting"],
  },
  {
    slug: "architecture",
    title: "Software Architecture",
    description:
      "Designs that run from domain model to production, with the reasoning written down.",
    capabilities: [
      "Solution architecture",
      "System analysis",
      "Domain modelling",
      "Technical documentation",
    ],
    technologies: ["REST APIs", "GraphQL", "Redis"],
    projects: ["pos-booking-management-system", "photography-management-platform"],
  },
  {
    slug: "cloud-devops",
    title: "Cloud and DevOps",
    description: "Release pipelines and cloud hosting, run as part of the same job as the code.",
    capabilities: [
      "CI/CD pipelines",
      "Cloud releases",
      "Containerised delivery",
      "Managed databases and storage",
    ],
    technologies: [
      "Azure",
      "Azure App Service",
      "Azure Blob Storage",
      "Azure Database for PostgreSQL",
      "AWS",
      "Docker",
      "Kubernetes",
      "Azure DevOps",
      "CircleCI",
      "Vercel",
    ],
    projects: [
      "designer-collaboration-platform",
      "funlab-booking-platform",
      "pos-booking-management-system",
    ],
  },
  {
    slug: "security",
    title: "Application Security",
    description:
      "Authentication and permissions for government, payment and multi-user business systems.",
    capabilities: [
      "Authentication and authorisation",
      "Role-based access",
      "Multi-level permissions",
      "Secure file storage",
    ],
    technologies: ["OAuth 2.0", "JWT", "IdentityServer"],
    projects: [
      "ibas-integrated-budget-accounting",
      "strata-management-system",
      "cpi-payment-system",
    ],
  },
  {
    slug: "performance",
    title: "Performance and Scalability",
    description:
      "Keeping requests quick by caching reads and moving slow work into the background.",
    capabilities: ["Caching", "Background jobs", "Large-file handling", "Concurrency control"],
    technologies: ["Redis", "Azure Blob Storage"],
    projects: ["photography-management-platform", "pos-booking-management-system"],
  },
  {
    slug: "leadership",
    title: "Technical Leadership",
    description: "Leading a remote team while staying hands-on with design and code.",
    capabilities: [
      "Team leadership",
      "Sprint planning",
      "Code review",
      "Mentoring",
      "Stakeholder communication",
    ],
    technologies: ["Jira", "Azure DevOps", "Trello"],
    projects: ["pos-booking-management-system", "photography-management-platform"],
  },
  {
    slug: "ai-assisted",
    title: "AI-assisted Software Engineering",
    description: "Agentic workflows used for implementation, review and documentation at Devizur.",
    capabilities: [
      "Subagents and reusable skills",
      "Assisted code review",
      "Assisted documentation",
    ],
    technologies: ["Claude Code", "OpenAI Codex", "Antigravity"],
    projects: ["pos-booking-management-system", "photography-management-platform"],
  },
  {
    slug: "practices",
    title: "Testing and Engineering Practices",
    description:
      "Code review, planned sprints and automated pipelines that keep releases reliable.",
    capabilities: [
      "Agile and Scrum",
      "Code review",
      "Defect analysis and fixes",
      "Technical documentation",
    ],
    technologies: ["Git", "Azure DevOps", "CircleCI", "Jira"],
    projects: ["clinical-trial-applications", "funlab-booking-platform"],
  },
];

/** Each claim points at the role or project that supports it. */
export const leadership: LeadershipPractice[] = [
  {
    title: "Architecture and design",
    detail: "Own design from domain model to production for two products at Devizur.",
    evidence: { label: "POS and booking system", href: "/projects/pos-booking-management-system" },
  },
  {
    title: "Technical decision-making",
    detail:
      "Designed resource-based availability with concurrency-safe booking for the POS platform.",
    evidence: {
      label: "The double-booking problem",
      href: "/projects/pos-booking-management-system",
    },
  },
  {
    title: "Code review and mentoring",
    detail: "Review the team's code and coach its developers.",
    evidence: { label: "Role at Devizur", href: "/experience#devizur" },
  },
  {
    title: "Engineering standards",
    detail: "Kept calculation logic consistent across interface, services and database on iBAS++.",
    evidence: { label: "iBAS++ case study", href: "/projects/ibas-integrated-budget-accounting" },
  },
  {
    title: "Project planning",
    detail: "Break down work and plan sprints in Jira and Azure DevOps.",
    evidence: { label: "Role at Devizur", href: "/experience#devizur" },
  },
  {
    title: "Cross-functional collaboration",
    detail: "Worked with cross-functional developers on reliable releases for Funlab.",
    evidence: { label: "Funlab case study", href: "/projects/funlab-booking-platform" },
  },
  {
    title: "Reliability and CI/CD",
    detail: "Manage pipelines and cloud releases on Azure and Vercel.",
    evidence: { label: "Cloud and DevOps", href: "/expertise#cloud-devops" },
  },
  {
    title: "AI-assisted workflows",
    detail:
      "Introduced Claude Code subagents and skills, OpenAI Codex and Antigravity to the team.",
    evidence: { label: "How I use them", href: "/expertise#ai-assisted" },
  },
];
