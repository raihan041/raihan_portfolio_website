import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/env";

/**
 * Crawling is allowed everywhere. Previews are kept out of search by a noindex
 * header instead, because a crawler has to load a page to see that.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${siteUrl}/sitemap.xml` };
}
