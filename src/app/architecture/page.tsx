import { notFound } from "next/navigation";
import { ArchitectureDiagram, BasisTag } from "@/components/architecture/architecture-diagram";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/ui/section";
import { getDesigns, isEnabled } from "@/lib/content";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software architecture designs",
  description:
    "Interactive architecture diagrams by Soud Al Raihan for booking, media, multi-tenant SaaS, cloud deployment, authentication and secure file uploads.",
  path: "/architecture",
});

export default function ArchitecturePage() {
  if (!isEnabled("architecture")) notFound();
  const designs = getDesigns();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Architecture", path: "/architecture" }]} />
      <PageHeader
        title="System architecture"
        intro="How I would structure systems like the ones I work on. Each design is labelled as actual, illustrative or proposed, and none exposes a client's infrastructure."
      >
        <nav aria-label="Designs" className="mt-7">
          <ul className="flex flex-wrap gap-x-6">
            {designs.map((design) => (
              <li key={design.slug}>
                <a href={`#${design.slug}`} className="inline-flex min-h-11 items-center text-link">
                  {design.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>
      <div className="container-page space-y-20">
        {designs.map((design) => (
          <section key={design.slug} id={design.slug} aria-labelledby={`${design.slug}-title`}>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h2 id={`${design.slug}-title`} className="text-heading font-semibold">
                {design.title}
              </h2>
              <BasisTag basis={design.basis} />
            </div>
            <p className="mt-2 mb-6 max-w-3xl text-lg text-muted-foreground">{design.summary}</p>
            <ArchitectureDiagram design={design} />
            <ul className="mt-6 grid gap-x-12 gap-y-5 md:grid-cols-2">
              {design.decisions.map((decision) => (
                <li key={decision.title}>
                  <h3 className="font-semibold">{decision.title}</h3>
                  <p className="mt-1 text-muted-foreground">{decision.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <ContactCta />
    </>
  );
}
