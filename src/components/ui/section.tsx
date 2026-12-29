import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="container-page pt-14 pb-10 sm:pt-20 sm:pb-14">
      <h1 className="max-w-4xl text-title leading-[1.05] font-semibold">{title}</h1>
      {intro && (
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
      )}
      {children}
    </header>
  );
}

export function SectionHeading({
  id,
  title,
  intro,
  link,
  className,
}: {
  id?: string;
  title: string;
  intro?: string;
  link?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-10 gap-y-4", className)}>
      <div className="max-w-2xl">
        <h2 id={id} className="text-heading leading-tight font-semibold">
          {title}
        </h2>
        {intro && <p className="mt-3 text-muted-foreground sm:text-lg">{intro}</p>}
      </div>
      {link && <ArrowLink href={link.href}>{link.label}</ArrowLink>}
    </div>
  );
}

export function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group/link inline-flex min-h-11 items-center gap-1.5 font-medium text-primary-text underline-offset-4 hover:underline",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform group-hover/link:translate-x-0.5"
      />
    </Link>
  );
}

export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border bg-surface px-6 py-12 sm:px-10">
      <p className="text-xl font-semibold">{title}</p>
      <div className="mt-2 max-w-xl text-muted-foreground">{children}</div>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
