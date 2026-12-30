import { evaluate } from "@mdx-js/mdx";
import { GeistMono } from "geist/font/mono";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import * as runtime from "react/jsx-runtime";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { ArchitectureDiagram } from "@/components/architecture/architecture-diagram";
import { ArticleList } from "@/components/articles/article-card";
import { Tag } from "@/components/ui/tag";
import { profile } from "@/content/profile";
import { getArticle, getArticles, getRelatedArticles } from "@/lib/articles";
import { getDesign, isEnabled } from "@/lib/content";
import { formatDay } from "@/lib/dates";
import { siteUrl } from "@/lib/env";
import { BreadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";
import { author } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () =>
  isEnabled("articles") ? getArticles().map(({ slug }) => ({ slug })) : [];

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${article.slug}`,
    article: {
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: [siteUrl],
      tags: article.tags,
    },
    ownImage: true,
  });
}

function Diagram({ design: slug }: { design: string }) {
  const design = getDesign(slug);
  if (!design) throw new Error(`No architecture design named "${slug}".`);
  return <ArchitectureDiagram design={design} />;
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();

  const { default: Body } = await evaluate(article.body, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [
        rehypePrettyCode,
        {
          theme: { light: "github-light-high-contrast", dark: "github-dark-default" },
          keepBackground: false,
        },
      ],
    ],
  });
  const byline = article.author ?? profile.name;
  const related = getRelatedArticles(article);

  return (
    <article className={`${GeistMono.variable} container-page pt-8 sm:pt-12`}>
      <BreadcrumbJsonLd
        items={[
          { name: "Articles", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@type": "TechArticle",
          headline: article.title,
          description: article.description,
          datePublished: article.date,
          dateModified: article.updated ?? article.date,
          author: byline === profile.name ? author : { "@type": "Person", name: byline },
          publisher: author,
          image: `${siteUrl}/articles/${article.slug}/opengraph-image`,
          keywords: article.tags.join(", "),
          inLanguage: "en",
          mainEntityOfPage: `${siteUrl}/articles/${article.slug}`,
        }}
      />
      <header className="max-w-4xl">
        <Link
          href="/articles"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-link"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All articles
        </Link>
        <h1 className="mt-4 text-title leading-[1.05] font-semibold">{article.title}</h1>
        <p className="mt-5 text-lg text-muted-foreground sm:text-xl">{article.description}</p>
        <p className="mt-6 text-muted-foreground">
          {byline}, <time dateTime={article.date}>{formatDay(article.date)}</time>.{" "}
          {article.readingMinutes} min read
          {article.updated && <>. Updated {formatDay(article.updated)}</>}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {article.draft && <Tag className="text-danger-text">Draft</Tag>}
          {article.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
      </header>

      <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,46rem)_1fr]">
        {article.headings.length > 1 && (
          <nav aria-labelledby="toc" className="lg:sticky lg:top-24 lg:order-2 lg:self-start">
            <h2 id="toc" className="font-semibold">
              On this page
            </h2>
            <ul className="mt-2">
              {article.headings.map((heading) => (
                <li key={heading.id} className={heading.depth === 3 ? "pl-4" : undefined}>
                  <a
                    href={`#${heading.id}`}
                    className="flex min-h-10 items-center text-muted-foreground hover:text-foreground"
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="prose-article min-w-0 lg:order-1">
          <Body components={{ Diagram }} />
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="pt-20">
          <h2 id="related" className="mb-6 text-heading font-semibold">
            Related articles
          </h2>
          <ArticleList articles={related} headingLevel="h3" />
        </section>
      )}
    </article>
  );
}
