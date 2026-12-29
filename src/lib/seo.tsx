import "server-only";
import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { siteUrl } from "./env";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Keep thin pages, such as an empty article list, out of search engines. */
  noindex?: boolean;
  article?: { publishedTime: string; modifiedTime?: string; tags: string[] };
  /** Set when the route has its own opengraph-image file. */
  ownImage?: boolean;
}

export function pageMetadata(meta: PageMeta): Metadata {
  const { title, description, path, noindex, article, ownImage } = meta;
  const images = ownImage ? undefined : ["/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : undefined,
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(article ? { type: "article", ...article } : { type: "website" }),
      ...(images && { images }),
    },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}

export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: `${siteUrl}${item.path}`,
        })),
      }}
    />
  );
}
