import assert from "node:assert/strict";
import fs from "node:fs";
import ts from "typescript";

function loadTs(relative) {
  const source = fs.readFileSync(relative, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const { consolidatedRedirects, isNoindexRankingPage, moneyPages } = await loadTs("src/data/seoBuildData.ts");
const toml = fs.readFileSync("netlify.toml", "utf8");
for (const redirect of consolidatedRedirects) {
  assert.ok(toml.includes(`from = "${redirect.from}"`), redirect.from);
  assert.ok(toml.includes(`to = "${redirect.to}"`), redirect.to);
}
for (const host of ["avlwaterspecialists.com", "www.avlwaterspecialists.com", "ashevillewaterspecialists.com", "www.ashevillewaterspecialists.com"]) {
  assert.ok(toml.includes(`from = "http://${host}/*"`), host);
  assert.ok(toml.includes("status = 301"), host);
}

const sitemap = fs.readFileSync("public/sitemap.xml", "utf8");
for (const redirect of consolidatedRedirects) assert.equal(sitemap.includes(`https://avlwaterspecialists.com${redirect.from}`), false, redirect.from);
assert.equal(sitemap.includes("testing-hard-water-wnc"), false);
assert.equal(sitemap.includes("drinking-water-well-and-septic-property-wnc"), false);
assert.ok(sitemap.includes("https://avlwaterspecialists.com/winter-well-water-problems/"));
assert.ok(sitemap.includes("https://avlwaterspecialists.com/troubleshooting-uv-system-wnc/"));
assert.ok(sitemap.includes("https://avlwaterspecialists.com/troubleshooting-spin-down-filter-wnc/"));
for (const city of ["asheville", "hendersonville", "weaverville", "arden", "fletcher", "black-mountain", "candler", "canton", "brevard", "waynesville", "mills-river"]) {
  assert.ok(sitemap.includes(`https://avlwaterspecialists.com/service-areas/${city}/`), city);
}
for (const slug of ["7-stage-ro", "5-stage-ro", "complete-home-system", "well-water-system", "uv-sterilizer", "pre-sediment-filter", "single-tank-softener", "dual-tank-softener", "carbon-filter", "salt-free-conditioner", "iron-sulfur-removal"]) {
  assert.ok(sitemap.includes(`https://avlwaterspecialists.com/products/${slug}/`), slug);
}

const read = (route) => fs.readFileSync(`dist/${route}/index.html`, "utf8");
const home = fs.readFileSync("dist/index.html", "utf8");
const services = read("services");
const asheville = read("service-areas/asheville");
const filtration = read("water-filtration-systems-asheville-nc");
const wholeHome = read("whole-home-water-filtration-asheville-nc");
const well = read("well-water-treatment-asheville-nc");
const testing = read("resources/well-water-testing-wnc");
for (const page of moneyPages) {
  for (const html of [home, services, asheville]) assert.ok(html.includes(`>${page.label}<`), page.label);
}
assert.ok(filtration.includes("This is the comparison page for water filtration systems"));
assert.ok(well.includes("This is the page for well water treatment"));
assert.ok(wholeHome.includes("This is the page for whole-home filtration"));
assert.ok(testing.length > 6000, `testing guide HTML is only ${testing.length} characters`);
assert.ok(testing.includes("Photo needed"));
assert.ok(testing.includes("total coliform"));
assert.ok(testing.includes("10 milligrams per liter"));
assert.equal(testing.includes("aggregateRating"), false);
assert.equal(fs.existsSync("dist/well-water-testing-guide-wnc/index.html"), false);

function jsonLd(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
}
const homeLd = jsonLd(home);
assert.ok(homeLd.some((entry) => [].concat(entry["@type"]).includes("LocalBusiness")));
assert.equal(JSON.stringify(homeLd).includes("streetAddress"), false);
assert.equal(JSON.stringify(homeLd).includes("aggregateRating"), false);
for (const html of [services, filtration, wholeHome, well]) {
  const blocks = jsonLd(html);
  assert.ok(blocks.some((entry) => entry["@type"] === "Service"), "missing Service");
  assert.equal(JSON.stringify(blocks).includes("aggregateRating"), false);
  assert.equal(JSON.stringify(blocks).includes("streetAddress"), false);
}
assert.ok(jsonLd(testing).some((entry) => entry["@type"] === "Article"));
assert.ok(jsonLd(read("resources/how-water-softeners-work")).some((entry) => entry["@type"] === "Article"));

const thin = read("testing-hard-water-wnc");
assert.ok(thin.includes('content="noindex,follow"'));
assert.equal(jsonLd(thin)[0]["@type"] === "Article" || jsonLd(thin).some((entry) => entry["@type"] === "Article"), true);
assert.ok(thin.includes('rel="canonical" href="https://avlwaterspecialists.com/testing-hard-water-wnc/"'));
assert.equal(isNoindexRankingPage("/winter-well-water-problems/", 396), false);
assert.equal(isNoindexRankingPage("/testing-hard-water-wnc/", 491), true);

function assertPhotos(html, eagerCount) {
  const images = [...html.matchAll(/<img\b([^>]*)>/g)];
  assert.ok(images.length >= 2, html.slice(0, 80));
  for (const [, attrs] of images) {
    assert.match(attrs, /alt="[^"]+"/);
    assert.match(attrs, /width="\d+"/);
    assert.match(attrs, /height="\d+"/);
    assert.match(attrs, /\.(webp|avif)"/);
  }
  assert.equal(images.filter(([, attrs]) => attrs.includes('loading="eager"') && attrs.includes("fetchpriority=\"high\"")).length, eagerCount);
  assert.ok(images.some(([, attrs]) => attrs.includes('loading="lazy"')));
}
assertPhotos(services, 1);
assertPhotos(filtration, 1);
assertPhotos(wholeHome, 1);
assertPhotos(well, 1);
assertPhotos(asheville, 1);
assert.ok(testing.includes('loading="lazy"'));
assert.equal(testing.includes('loading="eager"'), false);

const keptGuide = read("how-to-read-water-test-report");
assert.ok(keptGuide.includes('content="index,follow,max-image-preview:large"'));
console.log("PASS: links, index hygiene, testing guide, structured data, HTTP redirect rules, and page images.");
