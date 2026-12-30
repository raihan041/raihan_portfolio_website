import { Suspense } from "react";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectExplorer, type ExplorerItem } from "@/components/projects/project-explorer";
import { PageHeader } from "@/components/ui/section";
import { getProjects } from "@/lib/content";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Projects: .NET, React and Azure case studies",
  description:
    "Software case studies by Soud Al Raihan in booking, point of sale, public finance and payments. Filter them by category or technology.",
  path: "/projects",
});

export default function ProjectsPage() {
  const projects = getProjects();
  const items: ExplorerItem[] = projects.map((project, index) => ({
    slug: project.slug,
    featured: project.featured,
    categories: project.category,
    technologies: project.technologies,
    searchText: [
      project.title,
      project.shortDescription,
      ...(project.overview ?? []),
      project.organization,
      project.industry,
      project.role,
      ...project.category,
      ...project.technologies,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase(),
    card: <ProjectCard project={project} priority={index === 0} />,
  }));

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Projects", path: "/projects" }]} />
      <PageHeader
        title="Projects"
        intro="Most of this work was delivered in teams. Each case study says what I contributed."
      />
      <div className="container-page">
        {/* The fallback is the full list, so it is in the static HTML. */}
        <Suspense
          fallback={
            <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {projects.map((project, index) => (
                <li key={project.slug}>
                  <ProjectCard project={project} headingLevel="h2" priority={index === 0} />
                </li>
              ))}
            </ul>
          }
        >
          <ProjectExplorer items={items} />
        </Suspense>
      </div>
    </>
  );
}
