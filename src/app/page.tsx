import Link from "next/link";
import { ArticleList } from "@/components/articles/article-card";
import { CompanyLink } from "@/components/experience/company-link";
import { ProjectCard } from "@/components/projects/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { Portrait } from "@/components/sections/portrait";
import { SkillMatrix } from "@/components/sections/skill-matrix";
import { buttonVariants } from "@/components/ui/button";
import { ResumeButton, SocialLinks } from "@/components/ui/profile-actions";
import { ArrowLink, SectionHeading } from "@/components/ui/section";
import { experience } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { getArticles } from "@/lib/articles";
import { getCertifications, getFeaturedProjects, getResearch, isLive } from "@/lib/content";
import { describePeriod } from "@/lib/dates";
import { siteUrl } from "@/lib/env";
import { getProfilePhoto } from "@/lib/images";
import { JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: siteConfig.defaultTitle,
    description: siteConfig.description,
    path: "/",
  }),
  title: { absolute: siteConfig.defaultTitle },
};

const statusLabels = { earned: "Earned", "in-progress": "In progress", planned: "Planned" };

export default function HomePage() {
  const thesis = isLive("research") ? getResearch()[0] : undefined;
  const hasPhoto = Boolean(getProfilePhoto());

  return (
    <>
      <JsonLd
        data={{
          "@type": "Person",
          name: profile.name,
          jobTitle: profile.title,
          url: siteUrl,
          email: `mailto:${profile.email}`,
          address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
          alumniOf: profile.education.map((school) => ({
            "@type": "EducationalOrganization",
            name: school.institution,
          })),
          sameAs: [profile.linkedin, profile.github, profile.leetcode].filter(Boolean),
          knowsAbout: expertise.map((area) => area.title),
        }}
      />

      <section className="container-page grid gap-x-16 gap-y-10 pt-12 sm:pt-20 lg:grid-cols-[1fr_23rem] lg:items-center">
        <div>
          <div className="flex flex-col gap-x-7 gap-y-6 sm:flex-row sm:items-center">
            {hasPhoto && (
              <Portrait priority sizes="160px" className="size-32 shrink-0 sm:size-40" />
            )}
            <div>
              <h1 className="text-title leading-[1.05] font-semibold">{profile.name}</h1>
              <p className="mt-3 text-xl text-primary-text sm:text-2xl">{profile.title}</p>
            </div>
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className={buttonVariants()}>
              View projects
            </Link>
            <ResumeButton />
            <SocialLinks />
          </div>
        </div>
        <dl className="rounded-xl border bg-surface px-6 py-2">
          {[...profile.glance, { label: "Based in", value: profile.location }].map((item) => (
            <div key={item.label} className="border-b py-3.5 last:border-b-0">
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="mt-0.5 font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="featured" className="container-page pt-20 sm:pt-24">
        <SectionHeading
          id="featured"
          title="Selected projects"
          link={{ label: "All projects", href: "/projects" }}
        />
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {getFeaturedProjects()
            .slice(0, 5)
            .map((project, index) => (
              <li
                key={project.slug}
                className={index < 2 ? "lg:col-span-3" : "last:sm:max-lg:col-span-2 lg:col-span-2"}
              >
                <ProjectCard project={project} compact showFeatured={false} />
              </li>
            ))}
        </ul>
      </section>

      <section aria-labelledby="skills" className="container-page pt-20 sm:pt-24">
        <SectionHeading
          id="skills"
          title="Technical skills"
          link={{ label: "Skills in detail", href: "/expertise" }}
          className="mb-8"
        />
        <SkillMatrix />
      </section>

      <section aria-labelledby="career" className="container-page pt-20 sm:pt-24">
        <SectionHeading
          id="career"
          title="Experience"
          link={{ label: "Full experience", href: "/experience" }}
        />
        <ol className="mt-8 border-t">
          {experience.map((job) => {
            const { range, duration } = describePeriod(job);
            return (
              <li
                key={job.slug}
                className="grid gap-x-8 gap-y-1 border-b py-4 md:grid-cols-[1fr_1fr_14rem] md:items-baseline"
              >
                <p className="text-lg font-medium">
                  <CompanyLink job={job} />
                </p>
                <p className="text-muted-foreground">{job.title}</p>
                <p className="text-muted-foreground md:text-right">
                  {job.startDate ? range : [duration, range].filter(Boolean).join(", ")}
                </p>
              </li>
            );
          })}
        </ol>
      </section>

      <div className="container-page grid gap-x-14 gap-y-16 pt-20 sm:pt-24 lg:grid-cols-2">
        <section aria-labelledby="education">
          <SectionHeading id="education" title="Education" />
          <ul className="mt-6">
            {profile.education.map((item) => (
              <li key={item.degree} className="border-t py-5">
                <h3 className="text-lg font-medium">{item.degree}</h3>
                <p className="mt-1 text-muted-foreground">
                  {[item.institution, item.year, item.note].filter(Boolean).join(", ")}
                </p>
              </li>
            ))}
          </ul>
        </section>
        {thesis && (
          <section aria-labelledby="thesis">
            <SectionHeading id="thesis" title="Thesis" />
            <div className="mt-6 border-t pt-5">
              <h3 className="text-lg font-medium">{thesis.title}</h3>
              {thesis.summary && <p className="mt-1 text-muted-foreground">{thesis.summary}</p>}
              <ArrowLink href="/research" className="mt-1">
                Read the summary
              </ArrowLink>
            </div>
          </section>
        )}
      </div>

      {isLive("articles") && (
        <section aria-labelledby="articles" className="container-page pt-24">
          <SectionHeading
            id="articles"
            title="Latest articles"
            link={{ label: "All articles", href: "/articles" }}
            className="mb-8"
          />
          <ArticleList articles={getArticles().slice(0, 3)} headingLevel="h3" />
        </section>
      )}

      {isLive("certifications") && (
        <section aria-labelledby="certifications" className="container-page pt-24">
          <SectionHeading
            id="certifications"
            title="Certifications"
            link={{ label: "Certification details", href: "/certifications" }}
          />
          <ul className="mt-6 border-t">
            {getCertifications().map((item) => (
              <li key={item.name} className="flex flex-wrap justify-between gap-x-6 border-b py-4">
                <span>
                  <span className="font-medium">{item.name}</span>
                  <span className="block text-muted-foreground">{item.issuer}</span>
                </span>
                <span className="text-muted-foreground">{statusLabels[item.status]}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ContactCta />
    </>
  );
}
