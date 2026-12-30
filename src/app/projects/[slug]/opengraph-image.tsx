import { profile } from "@/content/profile";
import { getProject, getProjects } from "@/lib/content";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = `Project case study by ${profile.name}`;
export const size = ogSize;
export const contentType = "image/png";
export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)!;
  return renderOgImage(project.title, project.shortDescription);
}
