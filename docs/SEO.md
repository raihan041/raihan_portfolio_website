# Search engine optimisation

How the site presents itself to search engines, and what to do outside the code. The code can make every page easy to find and understand. It cannot promise a position in search results.

## Do this first: the main domain

Every canonical link, sitemap entry and share link uses `https://soudalraihan.com`. When this was last checked, on 2026-12-30, Vercel sent `soudalraihan.com` to `www.soudalraihan.com`, which is the wrong way round.

1. Open the project in Vercel, then **Settings > Domains**.
2. Edit `soudalraihan.com` and set it to serve production, with no redirect.
3. Edit `www.soudalraihan.com` and set it to redirect to `soudalraihan.com` with status 308.
4. Deploy the latest code.
5. Check the result:

```bash
curl -I https://soudalraihan.com          # 200
curl -I https://www.soudalraihan.com      # 308, location: https://soudalraihan.com/
curl -I https://raihanportfoliowebsite.vercel.app   # 308, location: https://soudalraihan.com/
curl https://soudalraihan.com/robots.txt  # ends with the soudalraihan.com sitemap
```

Never add a `www` redirect to the code. Together with a Vercel redirect in the other direction, it would loop for ever.

## Google Search Console

### Verify the domain with DNS

This covers `www`, the bare domain, http and https. It needs no code.

1. Open [Search Console](https://search.google.com/search-console) and choose **Add property**.
2. Choose **Domain** and enter `soudalraihan.com`.
3. Copy the TXT record, which starts with `google-site-verification=`.
4. Add it where the domain's DNS is managed. That is Vercel (**Domains > soudalraihan.com > DNS Records**) if the domain uses Vercel's nameservers, otherwise the company the domain was bought from.
   - Type: `TXT`
   - Name: `@`, or empty
   - Value: the whole text from Google
5. Go back to Search Console and choose **Verify**. DNS changes can take from minutes to a day or more, so try again later if it fails.

Keep the TXT record afterwards. Google checks it again from time to time.

### Submit the sitemap

1. In Search Console, open **Sitemaps**.
2. Enter `https://soudalraihan.com/sitemap.xml` and choose **Submit**.
3. The status should become **Success**. "Couldn't fetch" soon after submitting often clears by itself.

Submit it once. Google reads it again on its own.

### Ask for indexing

1. Paste a full address into the **URL inspection** bar at the top.
2. Choose **Test live URL**. It should say that the page can be indexed.
3. Choose **Request indexing**.

There is a daily limit, so start with these:

1. `https://soudalraihan.com`
2. `https://soudalraihan.com/about`
3. `https://soudalraihan.com/projects`
4. `https://soudalraihan.com/experience`
5. The two or three strongest case studies

Indexing can take days or weeks. Asking again does not make it faster.

### What to look at later

- **Pages** shows what is indexed and why other pages are not. "Page with redirect" is normal for `www` addresses.
- **Performance** shows the searches that lead to the site. Look after a few weeks.
- **Core Web Vitals** stays empty until the site has enough visitors.

Bing also has free [Webmaster Tools](https://www.bing.com/webmasters), which can import the site from Search Console.

## Help people find you by name

These are usually worth more than further changes to the code:

- Put `https://soudalraihan.com` on your LinkedIn profile and your GitHub profile. The site links to both, and links back confirm that they are the same person.
- Use the same name, "Soud Al Raihan", everywhere.
- Publish the articles when they are ready. Original writing is the best way to appear for technical searches. Broad searches such as "React developer" are very competitive.

## When you change content

| Change                          | What to do                                                                                    |
| ------------------------------- | --------------------------------------------------------------------------------------------- |
| Edit a project or the thesis    | Set `updated` to today's date, such as `"2027-01-15"`, if the change matters to a reader      |
| Add a project                   | Write a `shortDescription` of up to 160 characters. The rest is automatic                     |
| Publish an article              | Remove `draft: true`. Add `updated` to the frontmatter after a later revision                 |
| Add a page                      | Use `pageMetadata` and `BreadcrumbJsonLd`, and add it to `navigation.ts` to be in the sitemap |
| Change a page address           | Add a permanent redirect from the old address in `next.config.ts`                             |
| Change your title or main tools | Edit `profile.ts`, and `defaultTitle`, `description` and `keyTechnologies` in `site.ts`       |
| Move to another domain          | Change `url` in `site.ts`, then repeat the steps above                                        |

After a change, run `npm run build` and `npx playwright test tests/seo.spec.ts`. After publishing something important, request indexing for that page.

Do not change `updated` without a real edit. Google ignores the dates of sites that do this.

## Check a live page

- [Rich Results Test](https://search.google.com/test/rich-results) checks breadcrumbs, articles and the profile page.
- [Schema Markup Validator](https://validator.schema.org/) checks all structured data.
- [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) shows the share preview and refreshes LinkedIn's copy of it.
- [PageSpeed Insights](https://pagespeed.web.dev/) measures the live site.

## How it is built

| Part                                | Where                                                            |
| ----------------------------------- | ---------------------------------------------------------------- |
| Address, default title, description | `src/content/site.ts`                                            |
| Titles, canonicals, share tags      | `pageMetadata` in `src/lib/seo.tsx`                              |
| Person, website and profile data    | `src/lib/schema.ts`                                              |
| Article, thesis and breadcrumb data | The page files and `src/lib/seo.tsx`                             |
| Sitemap and robots                  | `src/app/sitemap.ts`, `src/app/robots.ts`                        |
| Share images, 1200 by 630           | `src/lib/og.tsx` and the `opengraph-image.tsx` files             |
| Icons                               | `favicon.ico`, `icon.svg` and `apple-icon.png` in `src/app/`     |
| Redirect from vercel.app, headers   | `next.config.ts`                                                 |
| Tests                               | `tests/seo.spec.ts`, which reads the HTML without running script |

- **Only production is indexed.** Vercel previews and builds with drafts send `noindex`. `robots.txt` still allows them, because a crawler must load a page to see `noindex`.
- **The production vercel.app address redirects** to the main domain.
- **The sitemap lists public pages only.** Drafts and switched-off sections are left out. Pages without a known date have no `lastModified`.
- **Structured data repeats only what the pages say.** Projects are described as articles written by Soud, not as software Soud owns. Course certificates are left out because they are not professional certifications.

## Lighthouse results

Mobile, one run per page against a local production build on 2026-12-30. Scores vary by a few points between runs. Accessibility, best practices, SEO and layout shift were perfect on every page tested, before and after.

| Page           | Performance before | After | LCP before | LCP after |
| -------------- | ------------------ | ----- | ---------- | --------- |
| Home           | 97                 | 94    | 2.6 s      | 3.0 s     |
| About          | 95                 | 93    | 2.9 s      | 3.2 s     |
| Projects       | 83                 | 88    | 4.1 s      | 3.6 s     |
| POS case study | 93                 | 94    | 3.2 s      | 3.2 s     |
