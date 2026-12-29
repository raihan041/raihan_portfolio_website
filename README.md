# Soud Al Raihan portfolio

Personal portfolio for a senior software engineer and technical lead. It is a static Next.js site: no database, login or paid service. All text lives in typed content files, so most updates never touch a component.

## What is on the site

- Project case studies with screenshots, technologies and filters
- Work experience, skills, education, thesis and certifications
- Interactive architecture diagrams and a booking simulation
- A one-page view for recruiters that prints on A4, and a resume download
- A contact form that opens an email draft
- Light and dark themes, keyboard access and layouts from 320px to 1920px

For worked examples of each kind of edit, see [CONTENT_GUIDE.md](CONTENT_GUIDE.md). Open tasks are in [docs/TASKS.md](docs/TASKS.md), and `CLAUDE.md` guides AI-assisted work.

## Technology

| Purpose        | Tool                                                                  |
| -------------- | --------------------------------------------------------------------- |
| Framework      | Next.js 16 (App Router), React 19, strict TypeScript                  |
| Styling        | Tailwind CSS 4, components in the shadcn/ui style on Radix primitives |
| Theme          | next-themes                                                           |
| Animation      | Motion                                                                |
| Diagrams       | React Flow                                                            |
| Search palette | cmdk (hidden for now: `search` in `src/content/site.ts`)              |
| Articles       | MDX, with Shiki code highlighting                                     |
| Analytics      | Vercel Analytics, active only on Vercel                               |
| Checks         | ESLint, Prettier, Playwright, axe                                     |

## Install and run

You need Node.js 20.9 or later.

```bash
git clone https://github.com/raihan041/raihan_portfolio_website.git
cd raihan_portfolio_website
npm install
npm run dev
```

Open http://localhost:3000.

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Development server                                            |
| `npm run build`     | Production build                                              |
| `npm run start`     | Serves the production build                                   |
| `npm run typecheck` | TypeScript check                                              |
| `npm run lint`      | ESLint                                                        |
| `npm run format`    | Prettier                                                      |
| `npm run test:e2e`  | Browser tests. Run `npm run build` first. Needs Google Chrome |

`package.json` pins `magic-string` to 0.30.21. Later versions break the Tailwind build on Node versions before 22.12, such as 22.9. You can remove the override once every machine runs Node 22.12 or later.

## Structure

```text
src/
  app/          Routes, metadata, sitemap, robots, social images
  components/   Presentation, grouped by feature
  content/      All portfolio content (edit here)
  lib/          Content loading, dates, images, SEO, search index
  types/        Content types
public/
  images/       Profile, project, company and certification images
  papers/       Research PDFs
  resume/       Resume PDF
tests/          Browser tests
```

## Deploy to Vercel

1. Push your changes to GitHub.
2. In Vercel, choose **Add New > Project** and import this repository. The detected Next.js settings are correct.
3. Deploy.
4. Turn on **Analytics** in the Vercel project if you want visitor numbers.

### Custom domain

1. Add the domain under **Settings > Domains** in the Vercel project and create the DNS records it shows.
2. Under **Settings > Environment Variables**, set `NEXT_PUBLIC_SITE_URL` to the full address, such as `https://example.com`.
3. Redeploy. Canonical URLs, the sitemap and social images then use the new address.

### Environment variables

Both are optional. See `.env.example`.

| Variable               | Purpose                                                    |
| ---------------------- | ---------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Public address. Falls back to the Vercel production domain |
| `SHOW_DRAFTS`          | `true` shows drafts. Ignored in Vercel production          |

## Update content

| To change                                        | Edit                                                                           |
| ------------------------------------------------ | ------------------------------------------------------------------------------ |
| Name, headline, summary, email, links, education | `src/content/profile.ts`                                                       |
| Profile photograph                               | Save it as `public/images/profile/profile.jpg` (also `.png`, `.webp`, `.avif`) |
| Resume                                           | Edit `reference/resume.html`, then run `npm run resume` (see below)            |
| Projects, summaries and contributions            | One file per project in `src/content/projects/`, listed in its `index.ts`      |
| Screenshots                                      | Copy files into `public/images/projects/[project-slug]/`                       |
| Architecture diagrams                            | One file per design in `src/content/architecture/`, listed in its `index.ts`   |
| Employment history                               | `src/content/experience.ts`                                                    |
| Expertise and leadership                         | `src/content/expertise.ts`                                                     |
| Certifications                                   | `src/content/certifications.ts`                                                |
| Articles                                         | `.mdx` files in `src/content/articles/`                                        |
| Research                                         | `src/content/research/`                                                        |
| Navigation                                       | `src/content/navigation.ts`                                                    |
| Booking simulation                               | `src/content/booking-demo.ts`                                                  |
| Technical skills                                 | `src/content/skills.ts`                                                        |
| Thesis poster                                    | Save it as `public/images/research/iris-recognition/poster.jpg`                |
| SEO defaults, starting theme, sections on or off | `src/content/site.ts`                                                          |

The `reference/` folder holds the CV source and is not in this repository, because it contains private contact details. Keep your own backup of it. Without it, replace the PDF in `public/resume/` instead.

Restart the build after adding images. The site finds them at build time.

### Drafts

Projects, designs, certifications and research use `visibility: "draft"` or `"public"`. Articles use `draft: true` in their frontmatter. Drafts are left out of pages, navigation, search and the sitemap.

To preview drafts locally, create `.env.local` with `SHOW_DRAFTS=true` and restart the server. A banner shows while drafts are visible.

Articles, certifications and research leave the navigation and homepage when they have no public entries. Each returns when you publish its first one.

### Theme colours

Edit the variables at the top of `src/app/globals.css`. `:root` holds the light theme and `.dark` the dark theme. Text colours (`--primary-text`, `--accent-text`, `--danger-text`) are separate from fill colours so that text stays readable. Run the browser tests after a change, because they check contrast in both themes.

## Licence

The code is under the [MIT licence](LICENSE). Client names, logos and website screenshots belong to their owners.
