import Link from "next/link";
import { notFound } from "next/navigation";
import { CompanyLink } from "@/components/experience/company-link";
import { PrintButton } from "@/components/ui/print-button";
import { ResumeButton } from "@/components/ui/profile-actions";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { getCertifications, getFeaturedProjects, isEnabled } from "@/lib/content";
import { describePeriod } from "@/lib/dates";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Recruiter overview and resume",
  description:
    "One-page overview of Soud Al Raihan for recruiters: skills, career, key projects and education, with a resume to download or print.",
  path: "/recruiter",
});

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-x-10 gap-y-3 border-t py-6 md:grid-cols-[11rem_1fr] print:grid-cols-[8rem_1fr] print:gap-x-5 print:py-1.5">
      <h2 className="text-lg font-semibold print:text-[10.5pt]">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

const plainUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function RecruiterPage() {
  if (!isEnabled("recruiter")) notFound();
  const earned = getCertifications().filter((item) => item.status === "earned");
  const link = "text-link inline-flex min-h-11 items-center print:min-h-0";
  return (
    <div className="container-page max-w-5xl pt-10 sm:pt-14 print:max-w-none print:p-0 print:text-[9pt] print:leading-[1.3]">
      <BreadcrumbJsonLd items={[{ name: "Recruiter overview", path: "/recruiter" }]} />
      <header className="flex flex-wrap items-end justify-between gap-6 pb-8 print:pb-3">
        <div>
          <h1 className="text-title leading-none font-semibold print:text-2xl">{profile.name}</h1>
          <p className="mt-3 text-lg print:mt-1 print:text-base">{profile.title}</p>
          <p className="text-muted-foreground">{profile.location}</p>
        </div>
        <div className="flex flex-wrap gap-3 print:hidden">
          <ResumeButton variant="primary" />
          <PrintButton />
        </div>
      </header>

      <Block title="Summary">
        <p className="max-w-3xl text-lg leading-relaxed print:text-[9pt] print:leading-[1.3]">
          {profile.summary}
        </p>
      </Block>

      <Block title="Core skills">
        <dl className="grid gap-x-10 gap-y-4 sm:grid-cols-2 print:grid-cols-2 print:gap-y-1.5">
          {skills.map((group) => (
            <div key={group.title}>
              <dt className="font-medium">{group.title}</dt>
              <dd className="text-muted-foreground">{group.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </Block>

      <Block title="Career">
        <ol className="space-y-4 print:space-y-1.5">
          {experience.map((job) => {
            const { range, duration } = describePeriod(job);
            return (
              <li key={job.slug} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h3 className="font-medium">
                    {job.title}, <CompanyLink job={job} />
                  </h3>
                  <p className="text-[0.9375rem] text-muted-foreground print:text-[8.5pt]">
                    {[range, duration].filter(Boolean).join(", ")}
                  </p>
                </div>
                <p className="mt-0.5 text-muted-foreground">{job.summary}</p>
              </li>
            );
          })}
        </ol>
      </Block>

      <Block title="Key projects">
        <ul className="space-y-3 print:space-y-1">
          {getFeaturedProjects().map((project) => (
            <li key={project.slug} className="break-inside-avoid">
              <Link
                href={`/projects/${project.slug}`}
                className={`${link} font-medium print:text-foreground`}
              >
                {project.title}
              </Link>
              <p className="text-muted-foreground">{project.shortDescription}</p>
            </li>
          ))}
        </ul>
      </Block>

      <Block title="Education">
        {profile.education.map((item) => (
          <div key={item.degree}>
            <h3 className="font-medium">{item.degree}</h3>
            <p className="text-muted-foreground">
              {[item.institution, item.year, item.note].filter(Boolean).join(", ")}
            </p>
          </div>
        ))}
      </Block>

      {earned.length > 0 && (
        <Block title="Certifications">
          <ul>
            {earned.map((item) => (
              <li key={item.name}>
                {item.name}, {item.issuer}
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block title="Contact">
        <ul className="flex flex-wrap gap-x-8">
          <li>
            <a href={`mailto:${profile.email}`} className={link}>
              {profile.email}
            </a>
          </li>
          {[profile.linkedin, profile.github, profile.leetcode]
            .filter((url) => url !== undefined)
            .map((url) => (
              <li key={url}>
                <a href={url} target="_blank" rel="me noopener noreferrer" className={link}>
                  {plainUrl(url)}
                </a>
              </li>
            ))}
        </ul>
      </Block>
    </div>
  );
}
