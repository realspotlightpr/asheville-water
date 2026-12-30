import assert from "node:assert/strict";
import fs from "node:fs";

const stories = JSON.parse(fs.readFileSync("src/data/customerStories.json", "utf8"));
const base = "https://avlwaterspecialists.com";
const route = (story) => "/resources/customer-stories/" + story.slug + "/";
const read = (route) => fs.readFileSync(`dist${route}index.html`, "utf8");
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const sitemapText = fs.readFileSync("dist/sitemap.xml", "utf8");
const sitemapUrls = (text) => [...text.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => url);
const actual = sitemapUrls(sitemapText);
const expected = stories.map((story) => base + route(story));
assert.ok(expected.every((url) => actual.includes(url)), "All customer story URLs are in sitemap");
assert.equal(actual.length, new Set(actual).size, "No duplicate sitemap URLs");
for (const story of stories) {
  const html = read(route(story));
  assert.ok(html.includes(`<h1>${escape(story.heading)}</h1>`), story.slug + ": heading");
  assert.ok(html.includes(`<title>${escape(story.title)}</title>`), story.slug + ": title");
  assert.ok(html.includes(`rel="canonical" href="${base + route(story)}"`), story.slug + ": canonical");
  assert.ok(!html.includes('name="robots" content="noindex'), story.slug + ": indexing");
  assert.ok(html.includes(escape(story.review.summary)), story.slug + ": feedback");
  assert.ok(html.includes(escape(story.review.attribution)), story.slug + ": source attribution");
  assert.ok(html.includes(escape(story.review.url)), story.slug + ": source link");
  assert.ok(html.includes('href="/contact/"'), story.slug + ": CTA");
  assert.ok(html.includes('href="tel:+18285510885"'), story.slug + ": contact");
  assert.ok(read("/resources/library/").includes(`href="${route(story)}"`), story.slug + ": discovery");
  assert.ok(!read("/").includes(`href="${route(story)}"`), story.slug + ": home unchanged");
  assert.ok(!fs.readFileSync("src/data/nav.ts", "utf8").includes(route(story)), story.slug + ": main menu unchanged");
  for (const guide of story.related) {
    const pathname = guide.href.split("#")[0];
    assert.ok(fs.existsSync(`dist${pathname}index.html`), guide.href + ": related route");
  }
}
console.log(`Verified ${stories.length} review perspective routes, crawler-visible content/source links, canonicals, sitemap, and no home/menu additions.`);
