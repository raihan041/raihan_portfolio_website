import type { ArchitectureDesign } from "@/types/content";

export const authDesign: ArchitectureDesign = {
  slug: "authentication-authorization",
  title: "Authentication and Authorisation",
  basis: "illustrative",
  visibility: "public",
  order: 50,
  summary:
    "OAuth 2.0 sign-in with short-lived tokens, and permission checks made next to the data they protect.",
  decisions: [
    {
      title: "Identity and permission are separate",
      detail:
        "The token says who is calling. The API decides what they may do, so a role change does not wait for a new token.",
    },
    {
      title: "Short access, revocable refresh",
      detail:
        "Access tokens expire quickly. Refresh tokens rotate and can be revoked from the server.",
    },
  ],
  nodes: [
    {
      id: "client",
      label: "Web or mobile app",
      kind: "client",
      col: 0,
      row: 1,
      description:
        "Starts sign-in with the authorization code flow and PKCE. It never handles the password.",
    },
    {
      id: "idp",
      label: "Identity server",
      kind: "security",
      col: 1,
      row: 0,
      description:
        "Signs the user in and issues short-lived access tokens and rotating refresh tokens.",
    },
    {
      id: "api",
      label: "API",
      kind: "service",
      col: 1,
      row: 1,
      description: "Validates the token's signature, issuer, audience and expiry on each request.",
    },
    {
      id: "policy",
      label: "Permission policy",
      kind: "security",
      col: 2,
      row: 1,
      description: "Checks the caller's role and their relationship to the specific record.",
    },
    {
      id: "users",
      label: "Users and sessions",
      kind: "data",
      col: 2,
      row: 0,
      description: "Holds accounts and refresh-token state, so a session can be ended centrally.",
    },
    {
      id: "data",
      label: "Protected data",
      kind: "data",
      col: 3,
      row: 1,
      description: "Read or changed only after the policy allows it.",
    },
    {
      id: "audit",
      label: "Audit log",
      kind: "data",
      col: 3,
      row: 2,
      description: "Records sensitive actions and refusals with the caller and time.",
    },
  ],
  edges: [
    { from: "client", to: "idp", label: "sign in" },
    { from: "client", to: "api", label: "token" },
    { from: "idp", to: "users" },
    { from: "api", to: "policy" },
    { from: "policy", to: "data" },
    { from: "policy", to: "audit", dashed: true },
  ],
};
