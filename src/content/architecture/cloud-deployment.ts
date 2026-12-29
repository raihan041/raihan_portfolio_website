import type { ArchitectureDesign } from "@/types/content";

export const cloudDeployment: ArchitectureDesign = {
  slug: "cloud-deployment",
  title: "Cloud Deployment",
  basis: "illustrative",
  visibility: "public",
  order: 40,
  summary:
    "One build moves from commit to production on Azure and Vercel, with a check before customers see it.",
  decisions: [
    {
      title: "Build once, promote the same build",
      detail:
        "The version tested in staging is the version released. Only configuration changes between environments.",
    },
    {
      title: "Database changes come first",
      detail:
        "Migrations stay compatible with the running version, so the application can be rolled back on its own.",
    },
  ],
  nodes: [
    {
      id: "repo",
      label: "Git repository",
      kind: "client",
      col: 0,
      row: 1,
      description: "Reviewed changes merge here and start the pipeline.",
    },
    {
      id: "ci",
      label: "CI/CD pipeline",
      kind: "service",
      col: 1,
      row: 1,
      description: "Builds, tests and packages one version, then promotes it through environments.",
    },
    {
      id: "vercel",
      label: "Web on Vercel",
      kind: "service",
      col: 2,
      row: 0,
      description: "Hosts the front end and gives each change a preview address.",
    },
    {
      id: "staging",
      label: "Staging slot",
      kind: "service",
      col: 2,
      row: 1,
      description: "Runs the new API version against checks before it takes traffic.",
    },
    {
      id: "secrets",
      label: "Secret store",
      kind: "security",
      col: 2,
      row: 2,
      description:
        "Supplies configuration at runtime. Secrets are kept out of the repository and the build.",
    },
    {
      id: "prod",
      label: "Azure App Service",
      kind: "service",
      col: 3,
      row: 1,
      description:
        "Serves production traffic. A slot swap releases a version, and swapping back undoes it.",
    },
    {
      id: "db",
      label: "Managed PostgreSQL",
      kind: "data",
      col: 4,
      row: 0,
      description: "Managed database with automated backups.",
    },
    {
      id: "monitor",
      label: "Monitoring",
      kind: "external",
      col: 4,
      row: 2,
      description: "Collects logs, errors and health checks to show whether a release is healthy.",
    },
  ],
  edges: [
    { from: "repo", to: "ci" },
    { from: "ci", to: "vercel" },
    { from: "ci", to: "staging" },
    { from: "secrets", to: "prod", dashed: true },
    { from: "staging", to: "prod", label: "swap" },
    { from: "prod", to: "db" },
    { from: "prod", to: "monitor", dashed: true },
  ],
};
