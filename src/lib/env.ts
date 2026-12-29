import "server-only";

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Drafts can be previewed locally or on preview deployments, never in Vercel production. */
export const showDrafts =
  process.env.SHOW_DRAFTS === "true" && process.env.VERCEL_ENV !== "production";
