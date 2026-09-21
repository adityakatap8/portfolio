import fs from "node:fs";
import path from "node:path";

const root = path.resolve("out");
const basePath = "/portfolio";
const pages = ["index.html", "projects/anuvu/index.html", "projects/mediashippers/index.html", "404.html"];
const errors = [];
for (const relative of pages) {
  const file = path.join(root, relative);
  if (!fs.existsSync(file)) { errors.push(`Missing page: ${relative}`); continue; }
  const html = fs.readFileSync(file, "utf8");
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`Missing title: ${relative}`);
  if (!/name="description"/.test(html)) errors.push(`Missing description: ${relative}`);
  for (const match of html.replace(/<link\b[^>]*\brel="(?:preconnect|dns-prefetch)"[^>]*>/g, "").matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replaceAll("&amp;", "&");
    if (/^(https?:|mailto:|tel:|data:)/.test(value)) continue;
    const [route, fragment] = value.split("#");
    let cleanRoute = decodeURIComponent(route.split("?")[0]);
    if (cleanRoute.startsWith("/") && cleanRoute !== basePath && !cleanRoute.startsWith(basePath + "/")) {
      errors.push(relative + ": URL is missing the GitHub Pages base path: " + value);
    }
    if (cleanRoute === basePath || cleanRoute.startsWith(basePath + "/")) cleanRoute = cleanRoute.slice(basePath.length) || "/";
    let target = cleanRoute.startsWith("/") ? path.join(root, cleanRoute) : path.resolve(path.dirname(file), cleanRoute || path.basename(file));
    if (fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
    if (!fs.existsSync(target)) { errors.push(`${relative}: missing local target ${value}`); continue; }
    if (fragment && target.endsWith(".html")) {
      const targetHtml = fs.readFileSync(target, "utf8");
      if (!targetHtml.includes(`id="${fragment}"`)) errors.push(`${relative}: missing anchor ${value}`);
    }
  }
}
for (const file of ["sitemap.xml", "robots.txt", "favicon.svg"]) if (!fs.existsSync(path.join(root, file))) errors.push(`Missing SEO asset: ${file}`);
if (errors.length) { console.error([...new Set(errors)].join("\n")); process.exit(1); }
console.log(`Validated ${pages.length} pages: metadata, local links, section anchors, assets, sitemap, robots, and favicon.`);
