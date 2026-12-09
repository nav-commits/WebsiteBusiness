import { readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { seoRoutes } from "./seo-routes.mjs";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(scriptDir, "..", "dist");
const siteUrl = "https://navwebdesign.com";

const outputPathFor = (routePath) =>
  routePath === "/"
    ? resolve(distDir, "index.html")
    : resolve(distDir, `${routePath.slice(1)}.html`);

const count = (html, pattern) => [...html.matchAll(pattern)].length;
const errors = [];

for (const route of seoRoutes) {
  const outputPath = outputPathFor(route.path);
  const html = await readFile(outputPath, "utf8");
  const expectedCanonical = `${siteUrl}${route.path === "/" ? "/" : route.path}`;

  if (count(html, /<title(?:\s[^>]*)?>/g) !== 1) errors.push(`${route.path}: expected one title`);
  if (count(html, /<meta[^>]+name="description"/g) !== 1) {
    errors.push(`${route.path}: expected one meta description`);
  }
  if (count(html, /<meta name="robots"/g) !== 1) {
    errors.push(`${route.path}: expected one robots directive`);
  }
  if (count(html, /<link[^>]+rel="canonical"/g) !== 1) {
    errors.push(`${route.path}: expected one canonical link`);
  }
  if (!html.includes(`href="${expectedCanonical}"`)) {
    errors.push(`${route.path}: canonical URL does not match the route`);
  }
  if (!html.includes('href="/favicon.svg"')) {
    errors.push(`${route.path}: expected favicon link`);
  }
  if (!html.includes('name="viewport"')) {
    errors.push(`${route.path}: expected viewport metadata`);
  }
  if (!html.includes('href="/site.webmanifest"')) {
    errors.push(`${route.path}: expected web manifest link`);
  }
  if (!html.includes('<div id="root">') || html.includes('<div id="root"></div>')) {
    errors.push(`${route.path}: expected server-rendered body content`);
  }
  if (count(html, /<h1\b/g) !== 1) errors.push(`${route.path}: expected exactly one h1`);
  if (/<meta[^>]+name="keywords"/i.test(html)) errors.push(`${route.path}: meta keywords should not be present`);
  for (const match of html.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { errors.push(`${route.path}: invalid JSON-LD`); }
  }
  // GTA LEC has no approved local highlights; do not fabricate content to pass a check.
  if (route.type === 'case-study' && route.path !== '/portfolio/gta-lec' && !html.includes('What I Built')) errors.push(`${route.path}: missing crawlable project details`);
  if (route.type === 'article') {
    const articles = [...html.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
    const state = html.match(/<script id="blog-snapshot" type="application\/json">([\s\S]*?)<\/script>/);
    if (articles.length !== 1 || !state) {
      errors.push(`${route.path}: expected one full article and its hydration snapshot`);
    } else {
      const post = JSON.parse(state[1])[route.path.split('/').pop()];
      const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#x27;');
      for (const block of post.content) {
        for (const child of block.children || []) {
          if (child.text && !articles[0][1].includes(escape(child.text))) errors.push(`${route.path}: missing article text: ${child.text.slice(0, 60)}`);
        }
        for (const mark of block.markDefs || []) {
          if (mark._type === 'link' && mark.href && !articles[0][1].includes(`href="${escape(mark.href)}"`)) errors.push(`${route.path}: missing article link ${mark.href}`);
        }
      }
      for (const href of ['/services', '/industries/lawyers', '/blog']) {
        if (!html.includes(`href="${href}"`)) errors.push(`${route.path}: missing internal link ${href}`);
      }
    }
  }
}

const lawHtml = await readFile(outputPathFor('/industries/lawyers'), 'utf8');
for (const href of ['/portfolio/psr-law', '/portfolio/mars-law', '/portfolio/vik-ghankas-law-group', '/services#pricing', '/services#existing-website-services', '/blog/how-a-professional-website-helps-local-businesses-get-more-clients']) {
  if (!lawHtml.includes(`href="${href}"`)) errors.push(`Law firm page: missing contextual link ${href}`);
}
const sitemap = await readFile(resolve(distDir, 'sitemap.xml'), 'utf8');
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
if (locations.length !== seoRoutes.length || new Set(locations).size !== locations.length) errors.push('Sitemap: route count or uniqueness mismatch');
for (const route of seoRoutes) if (!locations.includes(`${siteUrl}${route.path}`)) errors.push(`Sitemap: missing ${route.path}`);
for (const route of seoRoutes.filter((entry) => entry.type === 'article')) {
  const entry = sitemap.split('<url>').find((value) => value.includes(`<loc>${siteUrl}${route.path}</loc>`));
  if (!entry?.includes(`<lastmod>${route.lastModified}</lastmod>`)) errors.push(`${route.path}: sitemap must retain the recorded content-change date`);
}
const robots = await readFile(resolve(distDir, 'robots.txt'), 'utf8');
if (!robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`) || /Disallow:\s*\/\s*$/m.test(robots)) errors.push('robots.txt: sitemap or crawl permission mismatch');

const notFoundHtml = await readFile(resolve(distDir, "404.html"), "utf8");
if (!notFoundHtml.includes('content="noindex, follow"')) {
  errors.push("404.html: expected noindex, follow");
}
if (/<link[^>]+rel="canonical"/.test(notFoundHtml)) {
  errors.push("404.html: canonical should be omitted");
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}

console.log(`Validated crawl metadata and rendered content for ${seoRoutes.length} routes.`);
