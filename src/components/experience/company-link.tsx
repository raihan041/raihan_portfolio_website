import { ArrowUpRight } from "lucide-react";
import type { Experience } from "@/types/content";

/** The company name, linked to its website when there is one. */
export function CompanyLink({ job }: { job: Experience }) {
  if (!job.url) return job.company;
  return (
    <a
      href={job.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 py-1 underline decoration-border-strong underline-offset-4 hover:text-primary-text"
    >
      {job.company}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 print:hidden" />
      <span className="sr-only">(website)</span>
    </a>
  );
}
