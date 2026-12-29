import "server-only";
import fs from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import matter from "gray-matter";
import { cache } from "react";
import { showDrafts } from "./env";

const directory = path.join(process.cwd(), "src/content/articles");

export interface Article {
  slug: string;
  title: string;
  description: string;
  /** ISO date, e.g. "2026-12-29". */
  date: string;
  updated?: string;
  tags: string[];
  author?: string;
  draft: boolean;
  readingMinutes: number;
  headings: { id: string; text: string; depth: number }[];
  body: string;
}

function required(data: Record<string, unknown>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value) {
    throw new Error(`${file}: frontmatter "${key}" must be a non-empty string (quote dates).`);
  }
  return value;
}

function parse(file: string): Article {
  const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
  const prose = content.replace(/^```[\s\S]*?^```/gm, "");
  const slugger = new GithubSlugger();
  const headings = [...prose.matchAll(/^(#{2,3})\s+(.+?)\s*$/gm)].map((match) => {
    const text = match[2]!.replace(/[`*_]/g, "");
    return { id: slugger.slug(text), text, depth: match[1]!.length };
  });
  return {
    slug: file.replace(/\.mdx$/, ""),
    title: required(data, "title", file),
    description: required(data, "description", file),
    date: required(data, "date", file),
    updated: data.updated,
    tags: data.tags ?? [],
    author: data.author,
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(content.split(/\s+/).length / 220)),
    headings,
    body: content,
  };
}

export const getArticles = cache((): Article[] =>
  fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".mdx"))
    .map(parse)
    .filter((article) => showDrafts || !article.draft)
    .sort((a, b) => b.date.localeCompare(a.date)),
);

export const getArticle = (slug: string) => getArticles().find((a) => a.slug === slug);

/** Other articles, those sharing the most tags first. */
export function getRelatedArticles(article: Article, limit = 2): Article[] {
  const shared = (other: Article) => other.tags.filter((t) => article.tags.includes(t)).length;
  return getArticles()
    .filter((other) => other.slug !== article.slug && shared(other) > 0)
    .sort((a, b) => shared(b) - shared(a))
    .slice(0, limit);
}
