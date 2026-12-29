// Prints reference/resume.html to the PDF that visitors download. Needs Google Chrome.
import { fileURLToPath, pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";

const root = new URL("../", import.meta.url);
const source = fileURLToPath(new URL("reference/resume.html", root));
const target = fileURLToPath(new URL("public/resume/soud-al-raihan-resume.pdf", root));

const browser = await chromium.launch({ channel: "chrome" });
const page = await browser.newPage();
await page.goto(pathToFileURL(source).href);
await page.pdf({ path: target, preferCSSPageSize: true, printBackground: true, tagged: true });
await browser.close();
console.log(`Saved ${target}`);
