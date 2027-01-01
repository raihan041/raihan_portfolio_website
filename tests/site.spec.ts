import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projects } from "../src/content/projects";
import { siteConfig } from "../src/content/site";

const pages = [
  "/",
  "/about",
  "/experience",
  "/projects",
  "/expertise",
  "/architecture",
  "/certifications",
  "/articles",
  "/research",
  "/recruiter",
  "/contact",
];
const publicProjects = projects.filter((project) => project.visibility === "public");
const allRoutes = [...pages, ...publicProjects.map(({ slug }) => `/projects/${slug}`)];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

for (const route of allRoutes) {
  test(`${route} loads cleanly with one h1 and its own metadata`, async ({ page }) => {
    const errors = collectErrors(page);
    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[name="description"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]').first()).toBeAttached();
    expect(errors).toEqual([]);
  });
}

test("page titles are unique", async ({ request }) => {
  const titles = await Promise.all(
    allRoutes.map(async (route) => {
      const html = await (await request.get(route)).text();
      return html.match(/<title>(.*?)<\/title>/)?.[1];
    }),
  );
  expect(new Set(titles).size).toBe(allRoutes.length);
});

test("every internal link and anchor resolves", async ({ page, request }) => {
  test.setTimeout(120_000);
  const targets = new Set<string>();
  for (const route of allRoutes) {
    await page.goto(route);
    const links = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href));
    links.forEach((link) => targets.add(link));
  }
  const problems: string[] = [];
  for (const target of targets) {
    const url = new URL(target);
    const response = await request.get(url.pathname);
    if (!response.ok()) problems.push(`${response.status()} ${target}`);
    else if (url.hash && !(await response.text()).includes(`id="${url.hash.slice(1)}"`))
      problems.push(`missing anchor ${target}`);
  }
  expect(problems).toEqual([]);
});

for (const width of [320, 375, 768, 1024, 1440, 1920]) {
  test(`no horizontal overflow at ${width}px`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 900 });
    for (const route of allRoutes) {
      await page.goto(route);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, route).toBe(0);
    }
  });
}

for (const colorScheme of ["dark", "light"] as const) {
  test(`no WCAG A/AA violations in ${colorScheme} theme`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
    for (const route of [
      ...pages,
      "/projects/pos-booking-management-system",
      "/projects/ibas-integrated-budget-accounting",
      "/missing",
    ]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .analyze();
      const summary = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(" | ")}`);
      expect(summary, route).toEqual([]);
    }
  });
}

test("theme: follows the system, persists a choice and does not flash", async ({ page }) => {
  const html = page.locator("html");
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(html).toHaveClass(/\blight\b/);
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(html).toHaveClass(/\bdark\b/);

  await page.getByRole("button", { name: "Change theme" }).click();
  await page.getByRole("menuitemradio", { name: "Light" }).click();
  await expect(html).toHaveClass(/\blight\b/);

  // The class must be right before the first paint, which means before the body is parsed.
  await page.addInitScript(() => {
    new MutationObserver((_, observer) => {
      if (!document.querySelector("main")) return;
      (window as unknown as { early: string }).early = document.documentElement.className;
      observer.disconnect();
    }).observe(document, { childList: true, subtree: true });
  });
  await page.goto("/projects");
  expect(await page.evaluate(() => (window as unknown as { early: string }).early)).toContain(
    "light",
  );
  await expect(html).toHaveClass(/\blight\b/);

  await page.getByRole("button", { name: "Change theme" }).click();
  await page.getByRole("menuitemradio", { name: "System" }).click();
  await expect(html).toHaveClass(/\bdark\b/);
});

test("mobile menu opens, traps focus, closes and navigates", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 740 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  const menu = page.getByRole("dialog", { name: "Menu" });
  await expect(menu).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(trigger).toBeFocused();
  await trigger.click();
  await menu.getByRole("link", { name: /Experience/ }).click();
  await expect(page).toHaveURL(/\/experience$/);
  await expect(menu).toBeHidden();
});

test("command palette: shortcut, keyboard selection, empty state, mobile button", async ({
  page,
}) => {
  test.skip(!siteConfig.search, "Search is turned off in src/content/site.ts");
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.keyboard.press("Control+k");
  const palette = page.getByRole("dialog", { name: "Search the site" });
  const input = palette.getByRole("combobox");
  await expect(input).toBeFocused();
  await input.fill("funlab");
  await expect(palette.getByRole("option").first()).toContainText("Funlab");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/funlab-booking-platform$/);

  await page.keyboard.press("Meta+k");
  await input.fill("graphql");
  await palette.getByRole("option", { name: /GraphQL/ }).click();
  await expect(page).toHaveURL(/tech=GraphQL/);
  await expect(page.getByRole("status").first()).toHaveText("1 project");

  await page.setViewportSize({ width: 375, height: 740 });
  await page.getByRole("button", { name: "Search the site" }).click();
  await input.fill("zzzz");
  await expect(palette.getByText("No matches")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(palette).toBeHidden();
});

test("project filters combine, live in the URL and clear", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/projects");
  const count = page.getByRole("status").first();
  await expect(count).toHaveText(`${publicProjects.length} projects`);
  await page.getByRole("button", { name: "Mobile Applications" }).click();
  await expect(page).toHaveURL(/category=Mobile/);
  await expect(count).toHaveText("1 project");
  await page.reload();
  await expect(count).toHaveText("1 project");
  await page.getByRole("searchbox").pressSequentially("nothing here");
  await expect(page.getByText("No projects match")).toBeVisible();
  await page.getByRole("button", { name: "Show all projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
  await expect(count).toHaveText(`${publicProjects.length} projects`);
  await page.getByRole("combobox", { name: "Technology" }).selectOption("Azure");
  await expect(count).toHaveText(
    `${publicProjects.filter((project) => project.technologies.includes("Azure")).length} projects`,
  );
});

test("architecture diagram: select by keyboard, zoom, fit and fullscreen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/architecture");
  const section = page.locator("#pos-booking-system");
  const node = section.getByRole("button", { name: /Payment gateway/ });
  await node.focus();
  await page.keyboard.press("Enter");
  await expect(node).toHaveAttribute("aria-pressed", "true");
  await expect(section.getByText("The external provider that")).toHaveCount(2);

  const viewport = section.locator(".react-flow__viewport");
  const before = await viewport.getAttribute("style");
  await section.getByRole("button", { name: "Zoom in" }).click();
  await expect(viewport).not.toHaveAttribute("style", before!);
  await section.getByRole("button", { name: "Fit to view" }).click();

  await section.getByRole("button", { name: "Open fullscreen" }).click();
  const dialog = page.getByRole("dialog", { name: "POS and Booking System" });
  await dialog.getByRole("button", { name: /Cache/ }).click();
  await expect(dialog.getByText("Holds computed availability")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("booking demo shows both outcomes", async ({ page }) => {
  await page.goto("/projects/pos-booking-management-system");
  await page.getByRole("button", { name: "Send both requests" }).click();
  await expect(page.getByText("the slot is sold twice")).toBeVisible();
  await page.getByRole("button", { name: "Concurrency-safe" }).click();
  await page.getByRole("button", { name: "Send both requests" }).click();
  await expect(page.getByText(/Customer [AB] gets the slot/)).toBeVisible();
});

test("resume downloads as a PDF and email copies", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/contact");
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Download resume" }).click();
  expect((await download).suggestedFilename()).toBe("soud-al-raihan-resume.pdf");
  await page.getByRole("button", { name: "Copy email" }).click();
  await expect(page.getByText("Email copied")).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe("soudalraihan@gmail.com");
});

test("contact form writes an email draft", async ({ page }) => {
  await page.goto("/contact");
  await page.getByText("A project", { exact: true }).click();
  await page.getByLabel("Your name").fill("Ada & Co");
  await page.getByRole("textbox", { name: "Message" }).fill("Hello\nCan we talk?");
  const href = await page.getByRole("link", { name: "Open in email app" }).getAttribute("href");
  const draft = new URL(href!);
  expect(draft.pathname).toBe("soudalraihan@gmail.com");
  expect(draft.searchParams.get("subject")).toBe("A project, from Ada & Co");
  expect(draft.searchParams.get("body")).toBe("Hello\r\nCan we talk?\r\n\r\nAda & Co");
});

test("skip link is the first stop and moves focus to the content", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("drafts stay out of routes, search and sitemap", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const search = await (await request.get("/search-index.json")).text();
  for (const text of [sitemap, search]) expect(text).not.toContain("preventing-double-bookings");
  expect(sitemap).toContain("/certifications");
  expect((await request.get("/articles/preventing-double-bookings")).status()).toBe(404);
  expect((await request.get("/robots.txt")).status()).toBe(200);
  expect((await request.get("/opengraph-image")).headers()["content-type"]).toBe("image/png");
});

test("unknown pages return 404", async ({ page }) => {
  expect((await page.goto("/missing"))?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
  expect((await page.goto("/projects/missing"))?.status()).toBe(404);
});

test("recruiter page prints on one A4 page", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/recruiter");
  const pdf = await page.pdf({ format: "A4", preferCSSPageSize: true });
  expect(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)).toHaveLength(1);
});

test("diagram refits when the window changes size", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/architecture");
  const canvas = page.locator("#pos-booking-system .react-flow");
  await canvas.locator(".react-flow__node").first().waitFor();
  for (const width of [1100, 390, 820]) {
    await page.setViewportSize({ width, height: 900 });
    await expect
      .poll(() =>
        canvas.evaluate((element) => {
          const box = element.getBoundingClientRect();
          return [...element.querySelectorAll(".react-flow__node")].every((node) => {
            const rect = node.getBoundingClientRect();
            return (
              rect.left >= box.left &&
              rect.right <= box.right &&
              rect.top >= box.top &&
              rect.bottom <= box.bottom
            );
          });
        }),
      )
      .toBe(true);
  }
});

test("screenshot carousel: arrows, wrap-around and fullscreen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 1200 });
  await page.goto("/projects/photography-management-platform");
  const carousel = page.getByRole("group", { name: /screenshots$/ });
  const slides = carousel.getByRole("listitem");
  const total = await slides.count();
  const next = carousel.getByRole("button", { name: "Next screenshot" });
  await carousel.getByRole("button", { name: "Pause slideshow" }).click();

  await next.click();
  await next.click();
  await expect(carousel.getByText(`3 of ${total}`)).toBeVisible();
  await expect(slides.nth(2)).toBeInViewport({ ratio: 0.9 });
  for (let step = 0; step < 3; step++) {
    await carousel.getByRole("button", { name: "Previous screenshot" }).click();
  }
  await expect(carousel.getByText(`${total} of ${total}`)).toBeVisible();
  await expect(slides.last()).toBeInViewport({ ratio: 0.9 });

  await slides.last().getByRole("button").click();
  const viewer = page.getByRole("dialog");
  await viewer.getByRole("button", { name: "Next image" }).click();
  await expect(viewer.getByText(`1 of ${total}`)).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(slides.first().getByRole("button")).toBeFocused();
  await expect(slides.first()).toBeInViewport({ ratio: 0.9 });
});

test("screenshot carousel advances until paused", async ({ page }) => {
  await page.clock.install();
  await page.setViewportSize({ width: 1280, height: 1200 });
  await page.goto("/projects/photography-management-platform");
  const carousel = page.getByRole("group", { name: /screenshots$/ });
  const counter = (position: number) => carousel.getByText(new RegExp(`${position} of \\d+`));
  await carousel.scrollIntoViewIfNeeded();

  await expect(async () => {
    await page.clock.runFor(1000);
    await expect(counter(2)).toBeVisible({ timeout: 100 });
  }).toPass();

  await carousel.getByRole("button", { name: "Pause slideshow" }).click();
  await page.clock.runFor(20_000);
  await expect(counter(2)).toBeVisible();

  await carousel.getByRole("button", { name: "Play slideshow" }).click();
  await page.clock.runFor(6000);
  await expect(counter(3)).toBeVisible();
});

test("screenshot carousel starts paused with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/projects/photography-management-platform");
  await expect(page.getByRole("button", { name: "Play slideshow" })).toBeVisible();
});
