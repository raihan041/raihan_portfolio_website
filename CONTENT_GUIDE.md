# Content guide

Examples for editing the portfolio. Run `npm run typecheck` after an edit: it reports missing fields and most typing mistakes.

Publish only what you can stand behind. Leave a field out if you are unsure, and its heading disappears from the page.

## Edit your profile

In `src/content/profile.ts`:

```ts
headline: "I design and build scalable software systems that solve complex business problems.",
github: "https://github.com/raihan041",
leetcode: "https://leetcode.com/u/optimistic_stranger/",
```

LinkedIn, GitHub and LeetCode appear together. Remove a line to hide that link.

For the photograph, save a square image of at least 900 by 900 pixels as `public/images/profile/profile.jpg`. No code change is needed.

## Add a project

1. Create `src/content/projects/warehouse-tracker.ts`:

   ```ts
   import type { Project } from "@/types/content";

   export const warehouseTracker: Project = {
     // Required
     slug: "warehouse-tracker",
     title: "Warehouse Tracker",
     shortDescription: "One sentence for cards and search results.",
     visibility: "draft",
     featured: false,
     order: 140,
     category: ["Enterprise Software"],
     technologies: ["ASP.NET Core", "PostgreSQL"],
     motif: "ledger",

     // Optional
     overview: ["What the system does and who uses it.", "A second paragraph."],
     organization: "Company name",
     role: "Senior Software Engineer",
     teamContext: "Built with a team of developers.",
     startDate: "2023-02",
     endDate: "2024-01",
     updated: "2027-01-15", // when you last changed this page
     contributions: ["What you did yourself."],
   };
   ```

2. Import it in `src/content/projects/index.ts` and add it to the array.
3. Preview it with `SHOW_DRAFTS=true`, then set `visibility: "public"`.

Keep `shortDescription` within 160 characters, because search results cut off longer text. Change `updated` after a real edit: the sitemap passes it to search engines.

The slug becomes the address: `/projects/warehouse-tracker`. Lower `order` numbers come first. The homepage shows the first five featured projects.

`motif` picks the drawing used until there is a cover image: `slots`, `contact-sheet`, `venue`, `ledger`, `receipt`, `payslips`, `accrual`, `house`, `network`, `gateway`, `cash`, `form` or `floors`.

### Describe your contribution

```ts
businessProblem: "What was going wrong, and for whom.",
objectives: ["What the project had to achieve."],
contributions: ["What you designed, built or led."],
responsibilities: ["What you were accountable for technically."],
leadership: ["Who you led and how."],
challenges: [
  { problem: "What made it hard.", solution: "What you decided, and why." },
],
outcomes: [
  { description: "What changed as a result." },
  { metric: "40%", description: "Only add a metric you can prove." },
],
lessonsLearned: ["What you would do again, or differently."],
relatedProjects: ["pos-booking-management-system"],
links: [{ label: "Project website", url: "https://example.com" }],
systemFacts: {
  // Figures the owner publishes about the whole system
  source: { label: "Annual report", url: "https://example.com/report" },
  items: [{ value: "1,200", label: "offices" }],
},
coverCaption: "What the cover image shows.",
confidential: true, // adds a note that some details are withheld
```

## Add screenshots

Copy files into a folder named after the project's slug:

```text
public/images/projects/warehouse-tracker/
  cover.png               Cover image
  01-stock-overview.png   Screenshots, in name order
  02-transfer-form.png
  mobile-scan.png         Shown whole, not cropped
```

That is enough. The description comes from the file name, so `01-stock-overview.png` reads as "Stock overview". For better descriptions and captions, list files in the project:

```ts
screenshots: [
  {
    src: "01-stock-overview.png",
    alt: "Stock overview with one row per warehouse",
    caption: "Managers see shortages first.",
  },
],
```

Listed files come first. A `src` that does not match a file shows a broken image, so check the page after adding one.

Before you publish a screenshot, remove customer names, account numbers and internal addresses.

## Add an architecture diagram

1. Create a file in `src/content/architecture/`. Copy an existing one as a start.
2. Place each node with `col` and `row`, both starting at 0. The flow runs left to right on large screens and top to bottom on small ones. Use up to five columns and three rows.
3. Connect nodes by `id` in `edges`. Between nodes in the same column, point the edge towards the higher row.
4. Add the design to `src/content/architecture/index.ts`.
5. To show it in a case study, set `architecture: { design: "your-design-slug" }` in the project.

```ts
nodes: [
  { id: "api", label: "API", kind: "service", col: 0, row: 0, description: "What it does." },
  { id: "db", label: "Database", kind: "data", col: 1, row: 0, description: "What it stores." },
],
edges: [{ from: "api", to: "db", label: "optional", dashed: false }],
```

`kind` is `client`, `service`, `data`, `worker`, `external` or `security`.

`basis` controls the label visitors see. Use `actual` only for a system that was delivered this way and that you are allowed to describe. Otherwise use `illustrative` or `proposed`. Leave out real hostnames, addresses and credentials.

## Update employment history

In `src/content/experience.ts`, newest first:

```ts
{
  slug: "company",
  company: "Company",
  title: "Senior Software Engineer",
  startDate: "2021-03",
  endDate: "2022-02",
  summary: "One sentence about the role.",
  contributions: ["..."],
  technologies: ["React"],
  projects: ["warehouse-tracker"],
}
```

- With both dates, the duration is calculated.
- For your current job, use `current: true` and no `endDate`.
- If you do not know the dates, use `durationLabel: "1 year"`.

- For several titles at one company, list them in `positions`.
- Set `url` to link the company name to its website.

For a logo, save it in `public/images/companies/` and set `logo: "/images/companies/company.png"`.

## Add a certification

In `src/content/certifications.ts`:

```ts
{
  name: "Certification name",
  issuer: "Issuer",
  status: "earned",
  visibility: "public",
  awardDate: "2027-01",
  credentialId: "ABC-123",
  verificationUrl: "https://...",
  badge: "/images/certifications/badge.png",
  certificateFile: "/images/certifications/certificate.jpg",
}
```

`status` is `earned`, `in-progress` or `planned`. Award dates, credential IDs and verification links appear only on earned entries, and the recruiter page lists only earned ones.

## Publish an article

Create `src/content/articles/my-article.mdx`. The file name becomes the address.

````mdx
---
title: My article
description: One sentence for search results.
date: "2027-01-15"
tags: [Architecture, PostgreSQL]
draft: true
---

Opening paragraph.

## A section

```ts
const highlighted = true;
```

<Diagram design="pos-booking-system" />
````

Keep the quotes around the date. The table of contents comes from `##` and `###` headings. Remove `draft: true` to publish.

Two drafts are included: `preventing-double-bookings.mdx` and `idempotent-payment-callbacks.mdx`. Review and edit them before publishing, because they carry your name.

## Change technical skills

Edit `src/content/skills.ts`. The homepage, Skills page and recruiter page share this list.

## Change interests

Edit `interests` in `src/content/profile.ts`. They appear on the About page.

## Add education

Add an entry to `education` in `src/content/profile.ts`. Newest first.

## Add the thesis poster

Save it as `public/images/research/iris-recognition/poster.jpg` (or `.png`, `.webp`) and rebuild. It appears on the Thesis page with a fullscreen viewer. For a PDF, see below.

The summary and the three explanations are in `src/content/research/iris-recognition.ts`.

## Add research

Copy `src/content/research/iris-recognition.ts`, edit it and add it to `src/content/research/index.ts`. Set `publicationStatus` to what is true, such as "Undergraduate thesis" or "Published". Put a PDF in `public/papers/` and set `pdf: "/papers/file.pdf"`.

## Replace the resume

Edit `reference/resume.html` and run `npm run resume`. This needs Google Chrome. To use a PDF made elsewhere, overwrite `public/resume/soud-al-raihan-resume.pdf`. If you use another file name, update `resumePath` in `src/content/profile.ts`.

## Turn a section off

In `src/content/site.ts`:

```ts
sections: { architecture: true, articles: false, /* ... */ },
```

The section leaves the navigation, homepage, search and sitemap, and its page returns "not found".
