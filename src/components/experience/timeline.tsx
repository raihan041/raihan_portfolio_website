import Image from "next/image";
import Link from "next/link";
import { CompanyLink } from "@/components/experience/company-link";
import { TagList } from "@/components/ui/tag";
import { resolveProjects } from "@/lib/content";
import { describePeriod, formatMonth } from "@/lib/dates";
import type { Experience } from "@/types/content";

function CompanyMark({ job }: { job: Experience }) {
  return (
    <span className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-surface text-lg font-semibold">
      {job.logo ? (
        <Image src={job.logo} alt="" fill sizes="48px" className="object-contain p-1.5" />
      ) : (
        <span aria-hidden="true">{job.company.charAt(0)}</span>
      )}
    </span>
  );
}

function Points({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div>
      <h3 className="font-medium">{title}</h3>
      <ul className="mt-2 space-y-2 text-muted-foreground">
        {items.map((item) => (
          <li
            key={item}
            className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-border-strong"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Timeline({ jobs }: { jobs: Experience[] }) {
  return (
    <ol>
      {jobs.map((job) => {
        const { range, duration } = describePeriod(job);
        const projects = resolveProjects(job.projects);
        return (
          <li
            key={job.slug}
            id={job.slug}
            className="relative grid gap-x-10 pb-14 pl-8 last:pb-0 md:grid-cols-[13rem_1fr] md:pl-0"
          >
            <div className="md:sticky md:top-24 md:self-start md:text-right">
              {(range || duration) && <p className="font-medium">{range ?? duration}</p>}
              {range && duration && <p className="text-muted-foreground">{duration}</p>}
            </div>
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[5px] w-px bg-border md:left-[calc(13rem+1.25rem)]"
            />
            <span
              aria-hidden="true"
              className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 md:left-[calc(13rem+1.25rem-5px)] ${job.current ? "border-accent bg-accent" : "border-border-strong bg-background"}`}
            />
            <article className="mt-4 md:mt-0 md:pl-4">
              <div className="flex items-start gap-4">
                <CompanyMark job={job} />
                <div>
                  <h2 className="text-2xl leading-tight font-semibold">{job.title}</h2>
                  <p className="mt-1">
                    <CompanyLink job={job} />
                  </p>
                  <p className="text-[0.9375rem] text-muted-foreground">
                    {[job.location, job.employmentType].filter(Boolean).join(" · ")}
                  </p>
                </div>
              </div>
              {job.positions && (
                <ul aria-label="Positions held" className="mt-5 max-w-3xl border-b">
                  {job.positions.map((position) => (
                    <li
                      key={position.title}
                      className="flex flex-wrap justify-between gap-x-6 border-t py-2.5"
                    >
                      <span className="font-medium">{position.title}</span>
                      <span className="text-muted-foreground">
                        {formatMonth(position.startDate)} –{" "}
                        {position.endDate ? formatMonth(position.endDate) : "Present"}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <p className="mt-5 max-w-3xl text-lg">{job.summary}</p>
              <div className="mt-5 grid max-w-4xl gap-x-10 gap-y-5 empty:hidden xl:auto-cols-fr xl:grid-flow-col">
                <Points title="Contributions" items={job.contributions} />
                <Points title="Responsibilities" items={job.responsibilities} />
              </div>
              {job.technologies.length > 0 && (
                <div className="mt-6">
                  <TagList items={job.technologies} label={`Technologies at ${job.company}`} />
                </div>
              )}
              {projects.length > 0 && (
                <ul
                  aria-label={`Projects at ${job.company}`}
                  className="mt-3 flex flex-wrap gap-x-6"
                >
                  {projects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex min-h-11 items-center font-medium text-link"
                      >
                        {project.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          </li>
        );
      })}
    </ol>
  );
}
