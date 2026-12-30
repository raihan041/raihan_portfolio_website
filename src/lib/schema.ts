import "server-only";
import { experience } from "@/content/experience";
import { expertise } from "@/content/expertise";
import { profile } from "@/content/profile";
import { siteConfig } from "@/content/site";
import { siteUrl } from "./env";
import { getProfilePhoto } from "./images";

/* Structured data. Everything here must also be visible on the page it is used on. */

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

/** Short form for authorship. The full entry is on the home and About pages. */
export const author = { "@type": "Person", "@id": personId, name: profile.name, url: siteUrl };

export function personSchema() {
  const photo = getProfilePhoto();
  const job = experience.find((item) => item.current);
  const [degree] = profile.education;
  return {
    "@type": "Person",
    "@id": personId,
    name: profile.name,
    url: siteUrl,
    ...(photo && { image: `${siteUrl}${photo}` }),
    jobTitle: profile.title,
    description: profile.summary,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    ...(job && { worksFor: { "@type": "Organization", name: job.company, url: job.url } }),
    alumniOf: profile.education.map((school) => ({
      "@type": "EducationalOrganization",
      name: school.institution,
    })),
    ...(degree && {
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        name: degree.degree,
        credentialCategory: "degree",
        recognizedBy: { "@type": "CollegeOrUniversity", name: degree.institution },
      },
    }),
    knowsAbout: [...expertise.map((area) => area.title), ...siteConfig.keyTechnologies],
    sameAs: [profile.linkedin, profile.github, profile.leetcode].filter(Boolean),
  };
}

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: siteUrl,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "en",
  publisher: { "@id": personId },
});

export const profilePageSchema = (path: string) => ({
  "@type": "ProfilePage",
  "@id": `${siteUrl}${path === "/" ? "/" : path}#profilepage`,
  url: path === "/" ? siteUrl : `${siteUrl}${path}`,
  name: `${profile.name}, ${profile.title}`,
  isPartOf: { "@id": websiteId },
  mainEntity: personSchema(),
});
