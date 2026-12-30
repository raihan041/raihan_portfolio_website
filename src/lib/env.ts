import "server-only";
import { siteConfig } from "@/content/site";

/** Always the production address, so no other deployment can claim to be the original. */
export const siteUrl = siteConfig.url;

const deployment = process.env.VERCEL_ENV;

/** Drafts can be previewed locally or on preview deployments, never in Vercel production. */
export const showDrafts = process.env.SHOW_DRAFTS === "true" && deployment !== "production";

/** False on Vercel previews and draft builds, which must stay out of search results. */
export const isIndexable = !showDrafts && (!deployment || deployment === "production");
