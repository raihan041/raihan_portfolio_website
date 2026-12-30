import "server-only";
import type { Metadata } from "next";
import { siteConfig } from "@/content/site";
import { isIndexable, siteUrl } from "./env";
import { ogSize } from "./og";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  /** Keep thin pages, such as an empty article list, out of search engines. */
  noindex?: boolean;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    authors: string[];
    tags: string[];
  };
  /** Set when the route has its own opengraph-image file. */
  ownImage?: boolean;
}

/** Search engines may show long snippets and large image previews. */
const indexed: Metadata["robots"] = {
  index: true,
  follow: true,
  "max-snippet": -1,
  "max-image-preview": "large",
};

export function pageMetadata(meta: PageMeta): Metadata {
  const { title, description, path, noindex, article, ownImage } = meta;
  const shareTitle = title.includes(siteConfig.name)
    ? title
    : siteConfig.titleTemplate.replace("%s", title);
  const images = ownImage
    ? undefined
    : [{ url: "/opengraph-image", ...ogSize, alt: siteConfig.defaultTitle, type: "image/png" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex || !isIndexable ? { index: false, follow: true } : indexed,
    openGraph: {
      title: shareTitle,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      ...(article ? { type: "article", ...article } : { type: "website" }),
      ...(images && { images }),
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      ...(images && { images }),
    },
  };
}

/** Adds sentences in order while the description stays within what search results show. */
export function fitDescription(sentences: (string | undefined)[], limit = 160): string {
  return sentences.reduce<string>((text, sentence) => {
    if (!sentence) return text;
    const longer = text ? `${text} ${sentence}` : sentence;
    return !text || longer.length <= limit ? longer : text;
  }, "");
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
