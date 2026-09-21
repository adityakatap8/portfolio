import { chromium } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
const origin = process.env.PORTFOLIO_QA_URL || "http://127.0.0.1:4173/portfolio";
const browser = await chromium.launch({ channel: "msedge", headless: true });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, reducedMotion: "reduce" });
const page = await context.newPage();
const errors = [];
page.on("pageerror", error => errors.push(error.message));
fs.mkdirSync("artifacts", { recursive: true });
const results = [];
for (const route of ["/", "/projects/anuvu/", "/projects/mediashippers/"]) {
  await page.goto(origin + route, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const title = await page.title();
  const audit = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
  results.push({ route, title, violations: audit.violations.map(v => ({ id: v.id, impact: v.impact, nodes: v.nodes.map(n => ({ target: n.target, summary: n.failureSummary })) })) });
  const summary = page.locator("summary").first();
  if (await summary.count()) {
    const before = await summary.evaluate(node => node.parentElement.open);
    await summary.focus();
    await page.keyboard.press("Enter");
    const after = await summary.evaluate(node => node.parentElement.open);
    if (before === after) throw new Error("Disclosure failed on " + route);
  }
  for (const width of [1440, 820, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const dimensions = await page.evaluate(() => ({ width: innerWidth, content: document.documentElement.scrollWidth, overflow: [...document.querySelectorAll("body *")].filter(el => { const r = el.getBoundingClientRect(); return r.right > innerWidth + 1 && r.width > 0; }).slice(0, 5).map(el => el.className) }));
    if (dimensions.content > width + 1) errors.push(route + " overflows at " + width + ": " + JSON.stringify(dimensions));
  }
}
await page.setViewportSize({ width: 1126, height: 900 });
await page.goto(origin, { waitUntil: "networkidle" });
await page.screenshot({ path: "artifacts/home-desktop.png" });
await page.locator('a[href="/portfolio/#projects"]').first().click();
await page.waitForURL("**/#projects");
await page.screenshot({ path: "artifacts/projects-desktop.png" });
await page.getByRole("link", { name: "Explore the case study" }).click();
await page.waitForURL("**/projects/anuvu/");
await page.locator('a[href="#architecture"]').click();
await page.screenshot({ path: "artifacts/anuvu-architecture.png" });
await page.setViewportSize({ width: 390, height: 844 });
await page.goto(origin, { waitUntil: "networkidle" });
await page.screenshot({ path: "artifacts/home-mobile.png" });
await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Projects", exact: true }).click();
await page.waitForURL("**/#projects");
await page.screenshot({ path: "artifacts/projects-mobile.png" });
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(origin);
await page.addStyleTag({ content: "html { font-size: 200%; }" });
const enlarged = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
if (!enlarged) errors.push("Page overflows at enlarged root font size.");
const report = { results, errors };
fs.writeFileSync("artifacts/browser-report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();
if (errors.length || results.some(r => r.violations.length)) process.exitCode = 1;
