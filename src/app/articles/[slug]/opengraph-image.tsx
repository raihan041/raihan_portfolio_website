import { getArticle, getArticles } from "@/lib/articles";
import { isEnabled } from "@/lib/content";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Article";
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () =>
  isEnabled("articles") ? getArticles().map(({ slug }) => ({ slug })) : [];

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const article = getArticle((await params).slug)!;
  return renderOgImage(article.title, article.description);
}
