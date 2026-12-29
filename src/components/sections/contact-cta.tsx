import { Mail } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { CopyEmail } from "@/components/ui/copy-email";
import { profile } from "@/content/profile";

export function ContactCta() {
  return (
    <section aria-labelledby="contact-cta" className="container-page pt-24">
      <div className="grid gap-8 rounded-xl border bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <h2 id="contact-cta" className="text-heading leading-tight font-semibold">
            Have a complex system to build or untangle?
          </h2>
          <p className="mt-3 max-w-xl text-lg text-muted-foreground">
            Email me about a role, a project or an architecture question.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className={buttonVariants()}>
            <Mail aria-hidden="true" />
            Email me
          </a>
          <CopyEmail email={profile.email} />
        </div>
      </div>
    </section>
  );
}
