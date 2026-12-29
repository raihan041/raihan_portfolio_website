import type { ArchitectureDesign } from "@/types/content";

export const multiTenantSaas: ArchitectureDesign = {
  slug: "multi-tenant-saas",
  title: "Multi-tenant SaaS",
  basis: "proposed",
  visibility: "public",
  order: 30,
  summary:
    "Many customers share one deployment, with tenant isolation enforced below the application code.",
  decisions: [
    {
      title: "The tenant is resolved once",
      detail:
        "It is set at the edge of the request and carried in context. No use case accepts a tenant ID as input.",
    },
    {
      title: "Isolation is enforced twice",
      detail:
        "Application queries are scoped to the tenant, and database row policies catch any query that is not.",
    },
  ],
  nodes: [
    {
      id: "users",
      label: "Tenant users",
      kind: "client",
      col: 0,
      row: 1,
      description:
        "People from different customer organisations, signing in to the same application.",
    },
    {
      id: "resolver",
      label: "Tenant resolver",
      kind: "security",
      col: 1,
      row: 1,
      description:
        "Finds the tenant from the domain and the signed-in user, and rejects a mismatch.",
    },
    {
      id: "app",
      label: "Application services",
      kind: "service",
      col: 2,
      row: 1,
      description: "Runs the business use cases inside the resolved tenant context.",
    },
    {
      id: "config",
      label: "Plans and settings",
      kind: "service",
      col: 2,
      row: 0,
      description: "Per-tenant features, limits and branding.",
    },
    {
      id: "worker",
      label: "Tenant-aware jobs",
      kind: "worker",
      col: 2,
      row: 2,
      description:
        "Background work carries its tenant and is limited per tenant, so one customer cannot starve the rest.",
    },
    {
      id: "db",
      label: "Shared database",
      kind: "data",
      col: 3,
      row: 1,
      description: "Every row belongs to a tenant. Row-level policies block access across tenants.",
    },
    {
      id: "files",
      label: "Partitioned storage",
      kind: "data",
      col: 3,
      row: 2,
      description: "Files are separated by tenant and reached only through short-lived links.",
    },
  ],
  edges: [
    { from: "users", to: "resolver" },
    { from: "resolver", to: "app", label: "context" },
    { from: "resolver", to: "config" },
    { from: "app", to: "worker", dashed: true },
    { from: "app", to: "db" },
    { from: "worker", to: "files" },
  ],
};
