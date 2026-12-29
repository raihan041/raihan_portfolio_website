import type { MetadataRoute } from "next";
import { showDrafts, siteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", ...(showDrafts ? { disallow: "/" } : { allow: "/" }) },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
