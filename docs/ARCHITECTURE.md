# Architecture

Every page is generated at build time. Content files are typed objects, `src/lib` filters and resolves them, and `src/app` renders them.

```text
src/content/*  ->  src/lib/content.ts  ->  src/app/**/page.tsx  ->  src/components/*
public/images  ->  src/lib/images.ts   ->
```

## Content

| File or folder    | Holds                                            | Shown on                     |
| ----------------- | ------------------------------------------------ | ---------------------------- |
| `profile.ts`      | Name, summary, glance facts, education, links    | Home, About, Recruiter       |
| `skills.ts`       | Technical skills by group                        | Home, Skills, Recruiter      |
| `expertise.ts`    | Expertise areas and leadership practices         | Skills, About                |
| `experience.ts`   | Employment history                               | Home, Experience, Recruiter  |
| `projects/`       | One file per project, registered in `index.ts`   | Home, Projects, case studies |
| `architecture/`   | Diagram data                                     | Architecture, case studies   |
| `research/`       | Thesis                                           | Home, Thesis (`/research`)   |
| `articles/`       | MDX articles                                     | Articles                     |
| `booking-demo.ts` | Text for the double-booking simulation           | Projects with `demo`         |
| `site.ts`         | Address, SEO defaults, theme, sections on or off | Everywhere                   |

## Behaviour worth knowing

- Search metadata, structured data and indexing rules are explained in [SEO.md](SEO.md).
- `src/lib/content.ts` drops drafts. `isLive(section)` decides whether a section appears in navigation, search, the homepage and the sitemap.
- `src/lib/images.ts` finds images by folder and file name at build time: `cover.*`, screenshots, `profile.*` and `poster.*`. Rebuild after adding one.
- A case study shows only the sections that have content. The order is set in `buildSections` in `src/app/projects/[slug]/page.tsx`.
- Projects without a cover image get a drawing, chosen by `motif`.
- The architecture diagram loads React Flow only when it is near the viewport. A text version is always present.
