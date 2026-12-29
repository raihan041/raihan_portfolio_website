import Image from "next/image";
import { getCoverImage } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";
import { CoverArt } from "./cover-art";

export function ProjectCover({
  project,
  sizes,
  priority = false,
  fit,
  className,
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  /** Applies to the drawn cover only. "contain" suits very wide frames. */
  fit?: "cover" | "contain";
  className?: string;
}) {
  const cover = getCoverImage(project);
  return (
    <div className={cn("relative overflow-hidden bg-background", className)}>
      {cover ? (
        <Image
          src={cover}
          alt={`${project.title} cover`}
          fill
          sizes={sizes}
          preload={priority}
          className="object-cover object-left-top"
        />
      ) : (
        <CoverArt motif={project.motif} fit={fit} className="size-full" />
      )}
    </div>
  );
}
