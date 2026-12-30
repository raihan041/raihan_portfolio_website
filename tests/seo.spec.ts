import { expect, test, type APIRequestContext } from "@playwright/test";
import { siteConfig } from "../src/content/site";

/** These read the raw HTML, so they see what a crawler sees without running scripts. */

const site = siteConfig.url;
const toPath = (url: string) => url.slice(site.length) || "/";
const decode = (text: string) =>
  text
    .replace(/&amp;/g, "&")
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"');

async function sitemapUrls(request: APIRequestContext) {
  const xml = await (await request.get("/sitemap.xml")).text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]!);
}

const attribute = (html: string, pattern: RegExp) => {
  const value = html.match(pattern)?.[1];
  return value === undefined ? undefined : decode(value);
};
const meta = (html: string, name: string) =>
  attribute(html, new RegExp(`<meta (?:name|property)="${name}" content="([^"]*)"`));

type Json = Record<string, unknown>;
const schemas = (html: string): Json[] =>
  [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap((match) => {
    const data = JSON.parse(match[1]!) as Json;
    expect(data["@context"]).toBe("https://schema.org");
    return (data["@graph"] as Json[] | undefined) ?? [data];
  });
const ofType = (items: Json[], type: string) => items.find((item) => item["@type"] === type);

test("every sitemap page is crawlable, canonical and has unique metadata", async ({ request }) => {
  const urls = await sitemapUrls(request);
  expect(urls.length).toBeGreaterThan(20);
  expect(new Set(urls).size).toBe(urls.length);
  const titles = new Set<string>();
  const descriptions = new Set<string>();

  for (const url of urls) {
    expect(url.startsWith(site), url).toBe(true);
    const response = await request.get(toPath(url), { maxRedirects: 0 });
    expect(response.status(), url).toBe(200);
    expect(response.headers()["x-robots-tag"], url).toBeUndefined();
    const html = await response.text();

    expect(attribute(html, /<link rel="canonical" href="([^"]*)"/), url).toBe(url);
    expect(meta(html, "robots"), url).toContain("index, follow");
    expect(html, url).not.toContain("noindex");
    expect(html.match(/<h1[ >]/g), url).toHaveLength(1);
    expect(meta(html, "og:url"), url).toBe(url);
    expect(meta(html, "og:image"), url).toContain(site);
    expect(meta(html, "og:image:width"), url).toBe("1200");
    expect(meta(html, "og:image:height"), url).toBe("630");
    expect(meta(html, "twitter:card"), url).toBe("summary_large_image");
    expect(html, url).not.toMatch(/<img(?![^>]*\balt="[^"]+")[^>]*>/);

    const title = attribute(html, /<title>(.*?)<\/title>/)!;
    const description = meta(html, "description")!;
    expect(title, url).toContain(siteConfig.name);
    expect(description.length, `${url}: ${description}`).toBeGreaterThan(50);
    expect(description.length, `${url}: ${description}`).toBeLessThanOrEqual(165);
    titles.add(title);
    descriptions.add(description);
  }
  expect(titles.size).toBe(urls.length);
  expect(descriptions.size).toBe(urls.length);
});

test("robots.txt allows crawling and names the sitemap", async ({ request }) => {
  const text = await (await request.get("/robots.txt")).text();
  expect(text).toContain("Allow: /");
  expect(text).not.toContain("Disallow: /");
  expect(text).toContain(`Sitemap: ${site}/sitemap.xml`);
});

test("sitemap leaves out drafts and helper routes", async ({ request }) => {
  const urls = await sitemapUrls(request);
  for (const url of urls) expect(url).not.toMatch(/articles\/|search-index|opengraph-image|\?/);
});

test("sharing images and icons load", async ({ request }) => {
  const paths = ["/opengraph-image", "/favicon.ico", "/icon.svg", "/apple-icon.png"];
  for (const path of paths) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
    expect(response.headers()["content-type"], path).toContain("image/");
  }
});

test("structured data describes the person, pages and case studies", async ({ request }) => {
  const get = async (path: string) => schemas(await (await request.get(path)).text());

  const home = await get("/");
  expect(ofType(home, "WebSite")?.url).toBe(site);
  const person = ofType(home, "ProfilePage")?.mainEntity as Json;
  expect(person["@type"]).toBe("Person");
  expect(person.name).toBe(siteConfig.name);
  expect(person.sameAs).toEqual(
    expect.arrayContaining([
      expect.stringContaining("linkedin.com/in/"),
      expect.stringContaining("github.com/"),
    ]),
  );

  const project = await get("/projects/funlab-booking-platform");
  expect(ofType(project, "BreadcrumbList")?.itemListElement).toHaveLength(3);
  const article = ofType(project, "Article")!;
  expect((article.author as Json)["@id"]).toBe(person["@id"]);
  expect((await request.get(toPath(article.image as string))).status()).toBe(200);

  expect(ofType(await get("/research"), "Thesis")).toBeDefined();
  expect(ofType(await get("/about"), "ProfilePage")).toBeDefined();
});

test("main content and project links are in the HTML without scripts", async ({ request }) => {
  const home = await (await request.get("/")).text();
  for (const text of ["10+ years", "Bangladesh University of Engineering", "PostgreSQL"]) {
    expect(home).toContain(text);
  }
  const list = await (await request.get("/projects")).text();
  const projects = (await sitemapUrls(request)).map(toPath).filter((p) => /^\/projects\/./.test(p));
  for (const path of projects) expect(list).toContain(`href="${path}"`);
});
