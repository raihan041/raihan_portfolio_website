# Decisions

Newest first.

- **2027-01-01: Screenshots are a carousel, not a grid.** Soud asked for one framed image with back and next buttons. It applies to every project. It advances every five seconds, also at Soud's request. Keep the pause button and the reduced-motion start: accessibility rules require a way to stop it.
- **2027-01-01: Photography platform screenshots are edited copies.** Soud supplied them. Email addresses, a localhost address, OAuth client IDs and IP settings are masked, and developer badges are cropped or painted out. Do not replace them with the originals.
- **2026-12-30: The CV has no certifications section.** Soud asked for this. Certifications stay on the website.
- **2026-12-30: The CV shows no company or project addresses.** Employer names are links instead, and projects have no links, at Soud's request. Only LinkedIn and this site are written out.
- **2026-12-30: The site address is `url` in `src/content/site.ts`, not an environment variable.** A missing variable had made the live site name its vercel.app address as the original.
- **2026-12-30: No `www` redirect in code.** Vercel handles it. A second rule in the other direction would loop.
- **2026-12-30: Previews use `noindex`, not a robots.txt block.** A blocked crawler never sees `noindex`.
- **2026-12-30: Course certificates are not in the structured data.** They are certificates of completion, not professional certifications. Projects are marked up as articles, so they do not imply ownership of the software.
- **2026-12-30: New logo.** An S made from two code chevrons, drawn for this site. The shape is in `src/lib/logo.ts`; `icon.svg`, `apple-icon.png` and `favicon.ico` in `src/app/` are copies, so change them together.
- **2026-12-30: The contact panel uses a soft neutral background.** Soud found solid blue too strong but liked the layout. The CV lists LinkedIn and this site, without GitHub or LeetCode, also at Soud's request.
- **2026-12-30: `reference/` is in the public repository.** Soud approved this, including the phone number in the CV files. The phone number still stays off the web pages.
- **2026-12-30: The search button is hidden for now.** Soud asked for this. Set `search: true` in `src/content/site.ts` to bring it back; its browser test is skipped until then.
- **2026-12-30: The contact form opens an email draft.** The site has no server, so the form builds a `mailto:` link and stores nothing.
- **2026-12-30: Technology lists follow Soud, not the live sites.** Soud confirmed ASP.NET MVC for house loan, ASP.NET Core for A-Challan, the Funlab list (Next.js and React, not Angular) and the Designed.org list, even where a live site now shows something else. The iBAS++ list and the Angular and Bootstrap tags on A-Challan were read from the public sites and are unconfirmed. The payroll, armed forces and pension modules use the iBAS++ list, and the POS list follows Werribee. Do not guess the rest.
- **2026-12-29: Devizur and Byte71 Solutions are one company.** Soud confirmed this. They are a single entry with two `positions`, shown as "Devizur (Byte71 Solutions)".
- **2026-12-29: The iBAS++ title is "Senior Software Engineer (IT Consultant)".** Soud asked for this wording and for the government work to be prominent.
- **2026-12-29: The CV is built from `reference/resume.html`.** The original had no editable source. Keep it in step with `experience.ts`.
- **2026-12-29: Werribee runs on the POS and booking SaaS product.** Soud confirmed this and that it is in production, so its screenshots belong on the POS page too. LSSC is a live client website. Soud's stated contribution there is agentic coding with Claude and ChatGPT (added 2026-12-30).
- **2026-12-29: Names on the Werribee booking calendar are masked.** Do not replace it with the original image.
- **2026-12-29: Mentor names, photos, bios and links are blurred in the Designed.org screenshots.** They belong to private individuals. The home page image is unchanged because it names nobody.
- **2026-12-29: Short homepage.** Summary, projects, skills, experience, education and thesis. The booking simulation moved to the POS case study, and the diagram stays on the Architecture page.
- **2026-12-29: Screenshots show public websites.** They were captured from public pages and are captioned with what they show. CPI and Clario images are client websites, not the software Soud worked on. The Funlab page leads with booking-flow screenshots that Soud supplied, followed by brand home pages.
- **2026-12-29: Published figures are kept apart from personal results.** `systemFacts` shows the source and states that the figures describe the whole system.
- **2026-12-29: One skills list.** `src/content/skills.ts` feeds the homepage, Skills page and recruiter page.
- **2026-12-29: Thesis text is general background.** Only the title and year were known, so the page explains the two techniques and claims no dataset or results.
- **2026-12-29: `magic-string` is pinned to 0.30.21.** Later versions break the Tailwind build on Node before 22.12.
