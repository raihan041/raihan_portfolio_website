import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArchitectureDiagram, BasisTag } from "@/components/architecture/architecture-diagram";
import { Gallery } from "@/components/projects/gallery";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectCover } from "@/components/projects/project-cover";
import { buttonVariants } from "@/components/ui/button";
import { TagList } from "@/components/ui/tag";
import { bookingDemo } from "@/content/booking-demo";
import { profile } from "@/content/profile";
import { getDesign, getProject, getProjects, isEnabled, resolveProjects } from "@/lib/content";
import { describePeriod } from "@/lib/dates";
import { siteUrl } from "@/lib/env";
import { getCoverImage, getScreenshots } from "@/lib/images";
import { author } from "@/lib/schema";
import { BreadcrumbJsonLd, fitDescription, JsonLd, pageMetadata } from "@/lib/seo";
import type { Project } from "@/types/content";

/** In its own file, so other case studies do not load it. */
const BookingDemo = dynamic(() =>
  import("@/components/sections/booking-demo").then((module) => module.BookingDemo),
);

export const dynamicParams = false;
export const generateStaticParams = () => getProjects().map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: fitDescription([
      project.shortDescription,
      `A case study by ${profile.name}.`,
      project.technologies.length > 0
        ? `Built with ${project.technologies.slice(0, 4).join(", ")}.`
        : undefined,
    ]),
    path: `/projects/${project.slug}`,
    article: { modifiedTime: project.updated, authors: [siteUrl], tags: project.technologies },
    ownImage: true,
  });
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="relative pl-7 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-3.5 before:bg-primary"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

interface Section {
  id: string;
  title: string;
  body: React.ReactNode;
}

/** Builds only the sections that have content, in reading order. */
function buildSections(project: Project): Section[] {
  const sections: Section[] = [];
  const text = (id: string, title: string, value?: string) => {
    if (value) sections.push({ id, title, body: <p>{value}</p> });
  };
  const list = (id: string, title: string, items?: string[]) => {
    if (items?.length) sections.push({ id, title, body: <List items={items} /> });
  };

  if (project.overview?.length) {
    sections.push({
      id: "overview",
      title: "Overview",
      body: (
        <div className="space-y-5">
          {project.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ),
    });
  }
  if (project.systemFacts) {
    const { source, items } = project.systemFacts;
    sections.push({
      id: "scale",
      title: "Scale of the system",
      body: (
        <>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-6">
            {items.map((item) => (
              <div key={item.label} className="flex flex-col-reverse justify-end border-t pt-4">
                <dt className="text-base text-muted-foreground">{item.label}</dt>
                <dd className="text-2xl font-semibold sm:text-3xl">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-base text-muted-foreground">
            Published by{" "}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-text underline underline-offset-4"
            >
              {source.label}
            </a>{" "}
            and read in December 2026. These describe the whole organisation or system, not my own
            results.
          </p>
        </>
      ),
    });
  }
  text("problem", "Business problem", project.businessProblem);
  list("objectives", "Objectives", project.objectives);
  text("scope", "Scope", project.scope);
  list("features", "Key features", project.features);
  list("contributions", "My contributions", project.contributions);
  list("responsibilities", "Technical responsibilities", project.responsibilities);
  list("leadership", "Technical leadership", project.leadership);

  const design = isEnabled("architecture") ? getDesign(project.architecture?.design) : undefined;
  if (project.architecture?.description || design) {
    sections.push({
      id: "architecture",
      title: "System architecture",
      body: (
        <div className="space-y-5">
          {design && <BasisTag basis={design.basis} />}
          {project.architecture?.description && <p>{project.architecture.description}</p>}
          {design && <ArchitectureDiagram design={design} />}
        </div>
      ),
    });
  }

  if (project.challenges?.length) {
    sections.push({
      id: "challenges",
      title: "Challenges and decisions",
      body: (
        <ul className="space-y-6">
          {project.challenges.map((item) => (
            <li key={item.problem} className="rounded-xl border bg-surface p-5 sm:p-6">
              <p className="font-medium">{item.problem}</p>
              <p className="mt-3 text-muted-foreground">{item.solution}</p>
            </li>
          ))}
        </ul>
      ),
    });
  }

  if (project.demo === "booking") {
    sections.push({
      id: "demo",
      title: bookingDemo.title,
      body: (
        <div className="space-y-5">
          <p>{bookingDemo.intro}</p>
          <BookingDemo content={bookingDemo} />
          <p className="text-base text-muted-foreground">{bookingDemo.note}</p>
        </div>
      ),
    });
  }

  list("security", "Security", project.securityConsiderations);
  list("scalability", "Performance and scalability", project.scalabilityConsiderations);

  if (project.outcomes?.length) {
    sections.push({
      id: "outcomes",
      title: "Results",
      body: (
        <ul className="space-y-4">
          {project.outcomes.map((item) => (
            <li key={item.description}>
              {item.metric && <p className="text-3xl font-semibold">{item.metric}</p>}
              <p>{item.description}</p>
            </li>
          ))}
        </ul>
      ),
    });
  }

  const shots = getScreenshots(project);
  if (shots.length > 0) {
    sections.push({
      id: "screenshots",
      title: "Screenshots",
      body: <Gallery shots={shots} title={project.title} />,
    });
  }

  list("lessons", "Lessons learned", project.lessonsLearned);
  return sections;
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const all = getProjects();
  const index = all.findIndex(({ slug }) => slug === project.slug);
  const previous = all[index - 1];
  const next = all[index + 1];
  const related = resolveProjects(project.relatedProjects).slice(0, 3);
  const sections = buildSections(project);
  const { range, duration } = describePeriod(project);

  const facts = [
    ["Organisation", project.organization],
    ["My role", project.role],
    ["Industry", project.industry],
    ["Dates", range && [range, duration].filter(Boolean).join(", ")],
    ["Status", project.status && project.status.charAt(0).toUpperCase() + project.status.slice(1)],
    ["Team", project.teamContext],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));

  return (
    <article>
      <BreadcrumbJsonLd
        items={[
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <JsonLd
        data={{
          "@type": "Article",
          headline: project.title,
          description: project.shortDescription,
          url: `${siteUrl}/projects/${project.slug}`,
          mainEntityOfPage: `${siteUrl}/projects/${project.slug}`,
          image: `${siteUrl}${getCoverImage(project) ?? `/projects/${project.slug}/opengraph-image`}`,
          dateModified: project.updated,
          articleSection: project.category,
          keywords: project.technologies.join(", ") || undefined,
          inLanguage: "en",
          author,
          publisher: author,
        }}
      />
      <header className="container-page pt-8 sm:pt-12">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-link"
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          All projects
        </Link>
        <h1 className="mt-4 max-w-4xl text-title leading-[1.05] font-semibold">{project.title}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
          {project.shortDescription}
        </p>
        <ul aria-label="Categories" className="mt-5 flex flex-wrap gap-x-5">
          {project.category.map((name) => (
            <li key={name}>
              <Link
                href={`/projects?category=${encodeURIComponent(name)}`}
                className="inline-flex min-h-11 items-center text-link"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
        {project.links && project.links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "outline" })}
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <figure className="mt-8">
          <ProjectCover
            project={project}
            priority
            fit="contain"
            sizes="(min-width: 1344px) 78rem, 100vw"
            className="aspect-[16/10] rounded-xl border bg-surface sm:aspect-[5/2]"
          />
          {project.coverCaption && (
            <figcaption className="mt-2.5 text-sm text-muted-foreground">
              {project.coverCaption}
            </figcaption>
          )}
        </figure>
      </header>

      <div className="container-page grid gap-x-14 gap-y-12 pt-12 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-1">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd className="mt-0.5">{value}</dd>
              </div>
            ))}
            {project.technologies.length > 0 && (
              <div>
                <dt className="text-sm text-muted-foreground">Technologies</dt>
                <dd className="mt-2">
                  <TagList items={project.technologies} label="Technologies" />
                </dd>
              </div>
            )}
          </dl>
          {project.confidential && (
            <p className="mt-5 text-sm text-muted-foreground">
              Some details are withheld for confidentiality.
            </p>
          )}
        </aside>

        <div className="max-w-4xl min-w-0 space-y-14 text-lg leading-relaxed">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`} className="mb-4 text-2xl font-semibold">
                {section.title}
              </h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="related" className="container-page pt-24">
          <h2 id="related" className="text-heading font-semibold">
            Related projects
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}>
                <ProjectCard project={item} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <nav aria-label="More projects" className="container-page pt-16">
        <div className="grid border-y sm:grid-cols-2">
          {previous && (
            <Link href={`/projects/${previous.slug}`} className="group py-6 sm:pr-8">
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <ArrowLeft aria-hidden="true" className="size-4" />
                Previous
              </span>
              <span className="mt-1 block text-lg font-medium group-hover:text-primary-text">
                {previous.title}
              </span>
            </Link>
          )}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group py-6 text-right not-first:max-sm:border-t sm:col-start-2 sm:pl-8"
            >
              <span className="flex items-center justify-end gap-1.5 text-muted-foreground">
                Next
                <ArrowRight aria-hidden="true" className="size-4" />
              </span>
              <span className="mt-1 block text-lg font-medium group-hover:text-primary-text">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}
