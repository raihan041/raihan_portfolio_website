import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { TagList } from "@/components/ui/tag";
import { cn } from "@/lib/utils";
import type { Project } from "@/types/content";
import { ProjectCover } from "./project-cover";

export function ProjectCard({
  project,
  wide = false,
  compact = false,
  showFeatured = true,
  priority = false,
  headingLevel: Heading = "h3",
}: {
  project: Project;
  /** Lets the cover grow, for the large cells of the homepage grid. */
  wide?: boolean;
  /** Leaves out the role, technologies and link text, for the homepage. */
  compact?: boolean;
  showFeatured?: boolean;
  /** Loads the cover first. For the first card on a page only. */
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-surface transition-colors hover:border-border-strong">
      <ProjectCover
        project={project}
        priority={priority}
        sizes={
          wide
            ? "(min-width: 1024px) 55vw, 100vw"
            : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        }
        className={cn("border-b", wide ? "aspect-[16/10] lg:aspect-auto lg:h-80" : "aspect-[16/9]")}
      />
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="flex flex-wrap gap-x-3 text-sm text-muted-foreground">
          <span>{project.category[0]}</span>
          {showFeatured && project.featured && <span className="text-accent-text">Featured</span>}
        </p>
        <Heading className={cn("mt-2 leading-snug font-semibold", wide ? "text-2xl" : "text-xl")}>
          <Link
            href={`/projects/${project.slug}`}
            className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-ring"
          >
            {project.title}
          </Link>
        </Heading>
        <p className="mt-2 text-muted-foreground">{project.shortDescription}</p>
        {!compact && (
          <div className="mt-auto pt-5">
            <p className="text-sm">
              {[project.role, project.organization].filter(Boolean).join(", ")}
            </p>
            {project.technologies.length > 0 && (
              <div className="mt-3">
                <TagList items={project.technologies} label="Technologies" />
              </div>
            )}
            <p
              aria-hidden="true"
              className="mt-4 flex items-center gap-1.5 font-medium text-primary-text"
            >
              View case study
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
