import { Timeline } from "@/components/experience/timeline";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/ui/section";
import { experience } from "@/content/experience";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience",
  description:
    "Career history of Soud Al Raihan, from backend engineering to leading a remote team at Devizur.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Experience", path: "/experience" }]} />
      <PageHeader
        title="Experience"
        intro="Over ten years, from building one backend to leading the team behind two products."
      />
      <div className="container-page">
        <Timeline jobs={experience} />
      </div>
      <ContactCta />
    </>
  );
}
