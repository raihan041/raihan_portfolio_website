import { ArrowUpRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Tag } from "@/components/ui/tag";
import { ArrowLink, EmptyState, PageHeader } from "@/components/ui/section";
import { getCertifications, isEnabled, isLive } from "@/lib/content";
import { formatMonth } from "@/lib/dates";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import type { Certification } from "@/types/content";

export const metadata = pageMetadata({
  title: "Certifications",
  description:
    "Professional certifications of Soud Al Raihan, with the issuer, date and status of each one.",
  path: "/certifications",
  noindex: !isLive("certifications"),
});

const groups: { status: Certification["status"]; title: string }[] = [
  { status: "earned", title: "Earned" },
  { status: "in-progress", title: "In progress" },
  { status: "planned", title: "Planned" },
];

export default function CertificationsPage() {
  if (!isEnabled("certifications")) notFound();
  const all = getCertifications();
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Certifications", path: "/certifications" }]} />
      <PageHeader title="Certifications" />
      <div className="container-page space-y-14">
        {all.length === 0 && (
          <EmptyState
            title="No certifications listed"
            action={<ArrowLink href="/expertise">See expertise</ArrowLink>}
          >
            Skills and the projects behind them are on the expertise page.
          </EmptyState>
        )}
        {groups.map(({ status, title }) => {
          const items = all.filter((item) => item.status === status);
          if (items.length === 0) return null;
          return (
            <section key={status} aria-labelledby={status}>
              <h2 id={status} className="text-heading font-semibold">
                {title}
              </h2>
              <ul className="mt-5 space-y-3">
                {items.map((item) => (
                  <li key={item.name}>
                    <CertificationItem item={item} statusLabel={title} />
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}

function CertificationItem({ item, statusLabel }: { item: Certification; statusLabel: string }) {
  const earned = item.status === "earned";
  const facts = [
    ["Awarded", earned && item.awardDate && formatMonth(item.awardDate)],
    ["Expires", earned && item.expirationDate && formatMonth(item.expirationDate)],
    ["Credential ID", earned && item.credentialId],
  ].filter((fact): fact is [string, string] => Boolean(fact[1]));
  return (
    <details className={`group rounded-xl border bg-surface ${earned ? "" : "border-dashed"}`}>
      <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
        {item.badge && (
          <Image
            src={item.badge}
            alt=""
            width={56}
            height={56}
            className="size-14 object-contain"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-lg font-semibold">{item.name}</span>
          <span className="text-muted-foreground">{item.issuer}</span>
        </span>
        <Tag className={earned ? "text-accent-text" : undefined}>{statusLabel}</Tag>
        <ChevronDown
          aria-hidden="true"
          className="size-5 shrink-0 transition-transform group-open:rotate-180"
        />
      </summary>
      <div className="space-y-4 border-t p-5">
        {item.description && <p>{item.description}</p>}
        {facts.length > 0 && (
          <dl className="flex flex-wrap gap-x-10 gap-y-3">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-muted-foreground">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {earned && item.verificationUrl && (
          <a
            href={item.verificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-medium text-link"
          >
            Verify credential
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        )}
        {earned && item.certificateFile && (
          <a
            href={item.certificateFile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-medium text-link"
          >
            View certificate
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        )}
        {!item.description && facts.length === 0 && !item.verificationUrl && (
          <p className="text-muted-foreground">No further details yet.</p>
        )}
      </div>
    </details>
  );
}
