import { notFound } from "next/navigation";
import { ArticleList } from "@/components/articles/article-card";
import { ArrowLink, EmptyState, PageHeader } from "@/components/ui/section";
import { getArticles } from "@/lib/articles";
import { isEnabled, isLive } from "@/lib/content";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Articles on software engineering",
  description:
    "Technical articles by Soud Al Raihan on databases, payments, booking systems and software architecture.",
  path: "/articles",
  noindex: !isLive("articles"),
});

export default function ArticlesPage() {
  if (!isEnabled("articles")) notFound();
  const articles = getArticles();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Articles", path: "/articles" }]} />
      <PageHeader title="Articles" />
      <div className="container-page">
        {articles.length > 0 ? (
          <ArticleList articles={articles} />
        ) : (
          <EmptyState
            title="No articles published yet"
            action={<ArrowLink href="/projects">Browse projects</ArrowLink>}
          >
            The project case studies cover the systems I have worked on.
          </EmptyState>
        )}
      </div>
    </>
  );
}
