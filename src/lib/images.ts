import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Project, Screenshot } from "@/types/content";

const publicDir = path.join(process.cwd(), "public");
const imagePattern = /\.(png|jpe?g|webp|avif)$/i;

function listImages(folder: string): string[] {
  const directory = path.join(publicDir, folder);
  if (!fs.existsSync(directory)) return [];
  return fs
    .readdirSync(directory)
    .filter((file) => imagePattern.test(file))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
}

export function getProfilePhoto(): string | undefined {
  const file = listImages("images/profile").find((name) => /^profile\./i.test(name));
  return file && `/images/profile/${file}`;
}

export function getCoverImage(project: Project): string | undefined {
  if (project.coverImage) return project.coverImage;
  const folder = `images/projects/${project.slug}`;
  const file = listImages(folder).find((name) => /^cover\./i.test(name));
  return file && `/${folder}/${file}`;
}

/** Uses the description of the same picture in the gallery, then the caption. */
export function getCoverAlt(project: Project, cover: string): string {
  const shot = getScreenshots(project).find(({ src }) => src === cover);
  return shot?.alt ?? `${project.title}: ${project.coverCaption ?? "website screenshot"}`;
}

/** The thesis poster or other lead image: public/images/research/[slug]/poster.* */
export function getPoster(slug: string): string | undefined {
  const folder = `images/research/${slug}`;
  const file = listImages(folder).find((name) => /^poster\./i.test(name));
  return file && `/${folder}/${file}`;
}

/** "02-booking-calendar.png" becomes "Booking calendar". */
function describe(file: string): string {
  const words = file
    .replace(imagePattern, "")
    .replace(/^\d+[-_ ]*/, "")
    .replace(/[-_]+/g, " ")
    .trim();
  return words ? words.charAt(0).toUpperCase() + words.slice(1) : "Screenshot";
}

/** Entries listed in the project file come first, then any other image in its folder. */
export function getScreenshots(project: Project): Screenshot[] {
  const folder = `/images/projects/${project.slug}`;
  const listed = (project.screenshots ?? []).map((shot) => ({
    ...shot,
    src: shot.src.startsWith("/") ? shot.src : `${folder}/${shot.src}`,
  }));
  const known = new Set(listed.map((shot) => shot.src));
  const found = listImages(folder)
    .filter((file) => !/^cover\./i.test(file))
    .map((file) => ({ src: `${folder}/${file}`, alt: `${project.title}: ${describe(file)}` }))
    .filter((shot) => !known.has(shot.src));
  return [...listed, ...found].map((shot: Screenshot) => ({
    ...shot,
    device: shot.device ?? (/\/(\d+[-_ ]*)?mobile[^/]*$/i.test(shot.src) ? "mobile" : "desktop"),
  }));
}
