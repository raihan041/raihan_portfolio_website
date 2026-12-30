import Link from "next/link";
import { ContactCta } from "@/components/sections/contact-cta";
import { SkillMatrix } from "@/components/sections/skill-matrix";
import { TagList } from "@/components/ui/tag";
import { PageHeader, SectionHeading } from "@/components/ui/section";
import { expertise } from "@/content/expertise";
import { resolveProjects } from "@/lib/content";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Skills: .NET, React, Next.js, PostgreSQL, Azure",
  description:
    "Technical skills of Soud Al Raihan in back end, front end, databases, cloud, security and team leadership, linked to projects that used them.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Skills", path: "/expertise" }]} />
      <PageHeader
        title="Skills"
        intro="The technologies I work with, then the areas I use them in and the projects that show it."
      />
      <section aria-labelledby="technical-skills" className="container-page">
        <SectionHeading id="technical-skills" title="Technical skills" className="mb-8" />
        <SkillMatrix />
      </section>
      <div className="container-page pt-20 pb-8">
        <SectionHeading title="Areas of expertise" />
      </div>
      <ul className="container-page grid gap-5 lg:grid-cols-2">
        {expertise.map((area) => {
          const projects = resolveProjects(area.projects);
          return (
            <li
              key={area.slug}
              id={area.slug}
              className="flex flex-col rounded-xl border bg-surface p-6 target:border-primary sm:p-8"
            >
              <h3 className="text-2xl font-semibold">{area.title}</h3>
              <p className="mt-2 text-muted-foreground">{area.description}</p>
              <ul aria-label="Capabilities" className="mt-5 grid gap-x-6 gap-y-1.5 sm:grid-cols-2">
                {area.capabilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-5">
                <TagList items={area.technologies} label="Technologies" />
              </div>
              {projects.length > 0 && (
                <div className="mt-auto pt-6">
                  <h4 className="border-t pt-4 text-sm text-muted-foreground">Related projects</h4>
                  <ul>
                    {projects.map((project) => (
                      <li key={project.slug}>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex min-h-11 items-center py-1 font-medium text-link"
                        >
                          {project.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <ContactCta />
    </>
  );
}
