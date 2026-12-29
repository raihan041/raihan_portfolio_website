import Link from "next/link";
import { Tag } from "@/components/ui/tag";
import type { Article } from "@/lib/articles";
import { formatDay } from "@/lib/dates";

export function ArticleList({
  articles,
  headingLevel: Heading = "h2",
}: {
  articles: Article[];
  headingLevel?: "h2" | "h3";
}) {
  return (
    <ul className="border-t">
      {articles.map((article) => (
        <li
          key={article.slug}
          className="group relative grid gap-x-10 gap-y-2 border-b py-6 md:grid-cols-[11rem_1fr]"
        >
          <p className="text-[0.9375rem] text-muted-foreground">
            <time dateTime={article.date}>{formatDay(article.date)}</time>
            <span className="block">{article.readingMinutes} min read</span>
          </p>
          <div>
            <Heading className="text-xl font-semibold">
              <Link
                href={`/articles/${article.slug}`}
                className="group-hover:text-primary-text after:absolute after:inset-0"
              >
                {article.title}
              </Link>
            </Heading>
            <p className="mt-1.5 max-w-2xl text-muted-foreground">{article.description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {article.draft && <Tag className="text-danger-text">Draft</Tag>}
              {article.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
