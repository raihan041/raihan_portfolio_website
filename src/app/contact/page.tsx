import { ArrowUpRight, Code, Download, MapPin } from "lucide-react";
import { MessageForm } from "@/components/contact/message-form";
import { Portrait } from "@/components/sections/portrait";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { CopyEmail } from "@/components/ui/copy-email";
import { ArrowLink } from "@/components/ui/section";
import { contact, profile } from "@/content/profile";
import { isLive } from "@/lib/content";
import { BreadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Soud Al Raihan about a software engineering role, a project or an architecture question, by email, LinkedIn or GitHub. Based in Dhaka, UTC+6.",
  path: "/contact",
});

const tile =
  "flex h-full min-h-20 items-center gap-4 rounded-xl border bg-surface p-5 transition-colors hover:border-border-strong hover:bg-surface-2";

/** "https://github.com/name/" becomes "name". */
const username = (url: string) => url.replace(/\/$/, "").split("/").pop();

export default function ContactPage() {
  const links = [
    { label: "LinkedIn", url: profile.linkedin, Icon: LinkedInIcon },
    { label: "GitHub", url: profile.github, Icon: GitHubIcon },
    { label: "LeetCode", url: profile.leetcode, Icon: Code },
  ];
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Contact", path: "/contact" }]} />
      <div className="container-page pt-8 sm:pt-14">
        <div className="grid overflow-hidden rounded-2xl border bg-surface lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="flex flex-col justify-between gap-12 border-b bg-surface-2 p-6 sm:p-10 lg:border-r lg:border-b-0 xl:p-12">
            <div>
              <h1 className="text-title leading-[1.05] font-semibold">{contact.title}</h1>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
                {contact.intro}
              </p>
            </div>
            <div>
              <div className="flex items-center gap-4">
                <Portrait priority sizes="80px" className="size-20 shrink-0" />
                <div>
                  <p className="text-lg font-semibold">{profile.name}</p>
                  <p className="mt-1 flex items-start gap-1.5 text-muted-foreground">
                    <MapPin aria-hidden="true" className="mt-1 size-4 shrink-0" />
                    {profile.location} ({contact.timeZone})
                  </p>
                </div>
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-7 inline-flex min-h-11 items-center text-lg font-semibold break-all text-primary-text underline-offset-4 hover:underline sm:text-2xl"
              >
                {profile.email}
              </a>
              <div className="mt-3">
                <CopyEmail email={profile.email} className="bg-surface hover:bg-background" />
              </div>
            </div>
          </div>
          <section aria-labelledby="message" className="p-6 sm:p-10 xl:p-12">
            <h2 id="message" className="mb-7 text-heading leading-tight font-semibold">
              Write a message
            </h2>
            <MessageForm email={profile.email} topics={contact.topics} />
          </section>
        </div>

        <section aria-labelledby="elsewhere" className="pt-14">
          <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2">
            <h2 id="elsewhere" className="text-xl font-semibold">
              Profiles and resume
            </h2>
            {isLive("recruiter") && (
              <ArrowLink href="/recruiter">Hiring? See the one-page overview</ArrowLink>
            )}
          </div>
          <ul className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {links.map(
              ({ label, url, Icon }) =>
                url && (
                  <li key={label}>
                    <a href={url} target="_blank" rel="me noopener noreferrer" className={tile}>
                      <Icon aria-hidden="true" className="size-6 shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium">{label}</span>
                        <span className="block text-sm wrap-anywhere text-muted-foreground">
                          {username(url)}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    </a>
                  </li>
                ),
            )}
            <li>
              <a href={profile.resumePath} download className={tile}>
                <Download aria-hidden="true" className="size-6 shrink-0" />
                <span>
                  <span className="block font-medium">Download resume</span>
                  <span className="block text-sm text-muted-foreground">PDF, two pages</span>
                </span>
              </a>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
