import { notFound } from "next/navigation";
import { Gallery } from "@/components/projects/gallery";
import { Tag } from "@/components/ui/tag";
import { EmptyState, PageHeader } from "@/components/ui/section";
import { profile } from "@/content/profile";
import { getResearch, isEnabled, isLive } from "@/lib/content";
import { siteUrl } from "@/lib/env";
import { getPoster } from "@/lib/images";
import { BreadcrumbJsonLd, fitDescription, JsonLd, pageMetadata } from "@/lib/seo";
import { author } from "@/lib/schema";

export function generateMetadata() {
  const [entry] = getResearch();
  return pageMetadata({
    title: entry ? (entry.seoTitle ?? entry.title) : "Thesis",
    description: fitDescription([
      entry && `${entry.publicationStatus} by ${entry.authors.join(", ")}: ${entry.title}.`,
      entry?.date && `BUET, ${entry.date}.`,
    ]),
    path: "/research",
    noindex: !isLive("research"),
  });
}

export default function ResearchPage() {
  if (!isEnabled("research")) notFound();
  const entries = getResearch();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Thesis", path: "/research" }]} />
      {entries.map((entry) => (
        <JsonLd
          key={entry.slug}
          data={{
            "@type": entry.publicationStatus.includes("thesis") ? "Thesis" : "ScholarlyArticle",
            "@id": `${siteUrl}/research#${entry.slug}`,
            url: `${siteUrl}/research#${entry.slug}`,
            name: entry.title,
            headline: entry.title,
            abstract: entry.abstract,
            about: entry.area,
            creativeWorkStatus: entry.publicationStatus,
            dateCreated: entry.date,
            author: entry.authors.map((name) =>
              name === profile.name ? author : { "@type": "Person", name },
            ),
            sourceOrganization: entry.institution && {
              "@type": "CollegeOrUniversity",
              name: entry.institution,
            },
          }}
        />
      ))}
      <PageHeader title="Thesis" intro="Research from my computer science degree at BUET." />
      <div className="container-page space-y-5">
        {entries.length === 0 && (
          <EmptyState title="No research listed">There are no public entries.</EmptyState>
        )}
        {entries.map((entry) => {
          const facts = [
            ["Area", entry.area],
            ["Authors", entry.authors.join(", ")],
            ["Collaborators", entry.collaborators?.join(", ")],
            ["Institution", entry.institution],
            ["Date", entry.date],
          ].filter((fact): fact is [string, string] => Boolean(fact[1]));
          const links = [
            ["DOI", entry.doi && `https://doi.org/${entry.doi}`],
            ["Paper", entry.paperUrl],
            ["PDF", entry.pdf],
            ["Code", entry.repositoryUrl],
            ["Dataset", entry.datasetUrl],
          ].filter((link): link is [string, string] => Boolean(link[1]));
          const poster = getPoster(entry.slug);
          return (
            <article
              key={entry.slug}
              id={entry.slug}
              className="rounded-xl border bg-surface p-6 sm:p-10"
            >
              <Tag>{entry.publicationStatus}</Tag>
              <h2 className="mt-4 max-w-3xl text-heading leading-tight font-semibold">
                {entry.title}
              </h2>
              {entry.abstract && (
                <p className="mt-4 max-w-3xl text-lg leading-relaxed">{entry.abstract}</p>
              )}
              {entry.sections && (
                <div className="mt-9 grid gap-x-10 gap-y-8 md:grid-cols-3">
                  {entry.sections.map((section) => (
                    <section key={section.title}>
                      <h3 className="text-lg font-semibold">{section.title}</h3>
                      <p className="mt-2 text-muted-foreground">{section.body}</p>
                    </section>
                  ))}
                </div>
              )}
              {poster && (
                <section className="mt-9">
                  <h3 className="mb-4 text-lg font-semibold">Poster</h3>
                  <Gallery
                    title={`${entry.title} poster`}
                    shots={[
                      {
                        src: poster,
                        alt: `Thesis poster: ${entry.title}`,
                        caption: "Select the poster to view it in full.",
                      },
                    ]}
                  />
                </section>
              )}
              <dl className="mt-9 grid gap-x-10 gap-y-4 border-t pt-6 sm:grid-cols-2">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-muted-foreground">{label}</dt>
                    <dd className="mt-0.5">{value}</dd>
                  </div>
                ))}
              </dl>
              {links.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-x-6">
                  {links.map(([label, url]) => (
                    <li key={label}>
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-link"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </>
  );
}
