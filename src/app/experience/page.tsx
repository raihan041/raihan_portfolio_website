import { Timeline } from "@/components/experience/timeline";
import { ContactCta } from "@/components/sections/contact-cta";
import { PageHeader } from "@/components/ui/section";
import { experience } from "@/content/experience";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Experience: 10+ years in software",
  description:
    "Career history of Soud Al Raihan: Lead Software Engineer at Devizur, IT Consultant on iBAS++ at the Ministry of Finance, Bangladesh, and earlier roles.",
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
