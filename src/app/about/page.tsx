import { ContactCta } from "@/components/sections/contact-cta";
import { Portrait } from "@/components/sections/portrait";
import { ResumeButton, SocialLinks } from "@/components/ui/profile-actions";
import { ArrowLink, SectionHeading } from "@/components/ui/section";
import { leadership } from "@/content/expertise";
import { profile } from "@/content/profile";
import { isLive } from "@/lib/content";
import { profilePageSchema } from "@/lib/schema";
import { BreadcrumbJsonLd, JsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About: full-stack engineer, BUET graduate",
  description:
    "About Soud Al Raihan, a full-stack software engineer and technical lead in Dhaka: career background, how I lead teams, and computer science at BUET.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "About", path: "/about" }]} />
      <JsonLd data={profilePageSchema("/about")} />
      <section className="container-page grid gap-x-16 gap-y-10 pt-14 sm:pt-20 lg:grid-cols-[1fr_22rem]">
        <div>
          <h1 className="max-w-3xl text-title leading-[1.05] font-semibold">
            About {profile.name}
          </h1>
          <p className="mt-3 text-xl text-primary-text sm:text-2xl">
            Complicated rules, expensive mistakes
          </p>
          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <aside className="max-w-sm">
          <Portrait priority sizes="22rem" />
          <p className="mt-5 font-semibold">{profile.name}</p>
          <p className="text-muted-foreground">{profile.title}</p>
          <p className="text-muted-foreground">{profile.location}</p>
          <SocialLinks className="mt-3 -ml-3" />
          <ResumeButton className="mt-2 w-full" />
        </aside>
      </section>

      <section id="leadership" aria-labelledby="leadership-title" className="container-page pt-24">
        <SectionHeading
          id="leadership-title"
          title="Technical leadership"
          intro="How I lead, and where I have done it."
        />
        <ul className="mt-9 grid gap-x-14 md:grid-cols-2">
          {leadership.map((practice) => (
            <li key={practice.title} className="flex flex-col border-t py-6">
              <h3 className="text-lg font-semibold">{practice.title}</h3>
              <p className="mt-1.5 text-muted-foreground">{practice.detail}</p>
              {practice.evidence && (
                <ArrowLink href={practice.evidence.href} className="mt-1 self-start">
                  {practice.evidence.label}
                </ArrowLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="education" className="container-page pt-20">
        <SectionHeading id="education" title="Education" />
        <ul className="mt-8">
          {profile.education.map((item) => (
            <li
              key={item.degree}
              className="grid gap-x-10 gap-y-2 border-t py-6 md:grid-cols-[8rem_1fr]"
            >
              <p className="text-muted-foreground">{item.year}</p>
              <div>
                <h3 className="text-xl font-semibold">{item.degree}</h3>
                <p className="mt-1">{item.institution}</p>
                {item.thesis && <p className="mt-2 text-muted-foreground">Thesis: {item.thesis}</p>}
                {item.note && <p className="mt-2 text-muted-foreground">{item.note}</p>}
                {item.thesis && isLive("research") && (
                  <ArrowLink href="/research">About the thesis</ArrowLink>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="interests" className="container-page pt-20">
        <SectionHeading id="interests" title="Outside work" />
        <ul className="mt-8 grid gap-x-14 md:grid-cols-2">
          {profile.interests.map((item) => (
            <li key={item.title} className="border-t py-6">
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-muted-foreground">{item.detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <ContactCta />
    </>
  );
}
