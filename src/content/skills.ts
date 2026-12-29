import type { SkillGroup } from "@/types/content";

/** Shown on the homepage, the Skills page and the recruiter page. */
export const skills: SkillGroup[] = [
  {
    title: "Back end",
    items: ["C#", ".NET", "ASP.NET Core", "Node.js", "Java", "Spring Boot", "Python"],
  },
  { title: "Front end", items: ["React", "Next.js", "TypeScript", "JavaScript"] },
  {
    title: "Databases",
    items: [
      "PostgreSQL",
      "Oracle",
      "SQL Server",
      "MySQL",
      "MongoDB",
      "DynamoDB",
      "Cosmos DB",
      "Redis",
    ],
  },
  {
    title: "Cloud and DevOps",
    items: ["Azure", "AWS", "Docker", "Kubernetes", "Azure DevOps", "CircleCI", "Vercel", "Git"],
  },
  {
    title: "APIs and security",
    items: ["REST", "GraphQL", "SOAP", "OAuth 2.0", "JWT", "IdentityServer", "Role-based access"],
  },
  {
    title: "Architecture",
    items: [
      "Solution architecture",
      "Domain modelling",
      "Database design",
      "Caching",
      "Background processing",
    ],
  },
  {
    title: "Leadership and delivery",
    items: [
      "Team leadership",
      "Sprint planning",
      "Code review",
      "Mentoring",
      "Agile / Scrum",
      "Jira",
    ],
  },
  {
    title: "AI-assisted engineering",
    items: ["Claude Code", "ChatGPT", "OpenAI Codex", "Antigravity"],
  },
];
