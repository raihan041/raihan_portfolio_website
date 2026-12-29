import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/section";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageHeader
      title="Page not found"
      intro="The address may be mistyped, or the page may have moved."
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className={buttonVariants()}>
          Go to the homepage
        </Link>
        <Link href="/projects" className={buttonVariants({ variant: "outline" })}>
          Browse projects
        </Link>
      </div>
    </PageHeader>
  );
}
