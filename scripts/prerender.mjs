import { serviceDecision, commercialGuideServiceLinks } from "./load-service-decision.mjs";
import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { readSeoSiteData } from "./seo-site-data.mjs";
import { cityProfiles, getCitySeo } from "./load-city-data.mjs";
import { productCatalogSeo, getProductSeo } from "./load-product-seo.mjs";

async function loadTs(relative) {
  const source = fs.readFileSync(path.join(process.cwd(), relative), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ES2022 },
  });
  return import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
}

const { consolidatedRedirects, isNoindexRankingPage, moneyPages, mediaFor } = await loadTs("src/data/seoBuildData.ts");
const { articleGuides } = await loadTs("src/data/articles.ts");

const root = process.cwd();
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

const directoryBadges = JSON.parse(fs.readFileSync(path.join(root, "src/data/directoryBadges.json"), "utf8"));

const filtration = JSON.parse(fs.readFileSync(path.join(root, "src/data/ashevilleFiltration.json"), "utf8"));
const filtrationRoute = filtration.path.slice(0, -1);
const routes = {
  [filtrationRoute]: { ...filtration, links: [{ href: "/contact/", label: "Get my free consultation" }, { href: "tel:+18285510885", label: "Call (828) 551-0885" }] },
  "/badges": {
    title: "Business Badges & Directory Profiles | Asheville Water Specialists",
    description: "Find Asheville Water Specialists on Best Rated Company, Great Local Pros and Houzz.",
    heading: "Business badges & directory profiles",
    intro: "Open a profile to see how each directory lists our business.",
    sections: directoryBadges.map(badge => ({ heading: badge.name, paragraphs: [badge.description], links: [{ href: badge.listing, label: "Our listing on " + badge.name }, { href: badge.directory, label: "Browse " + badge.name }] })),
  },
  "/": {
    title: "Asheville Water Specialists | Whole-Home Water Filtration in WNC",
    description: "Whole-home water filtration, softeners, reverse osmosis, and well-water treatment for Asheville and Western North Carolina.",
    heading: "Water Filtration & Softening in Asheville, NC",
    intro: "Know what is in your water before you buy a system. Get a free personalized water report, clear recommendations, and licensed North Carolina plumber installation.",
  },
  "/products": {
    ...productCatalogSeo,
    heading: "Systems Built for Your Home's Water",
    intro: "Licensed installation and clear recommendations based on your city or well water.",
  },
  "/services": {
    title: "Water Filtration Services in Asheville, NC | Asheville Water Specialists",
    description: "Whole-home filtration, water softeners, reverse osmosis, carbon filtration, and well-water treatment in Asheville and Western NC. Book a free consultation.",
    heading: "Water Filtration & Treatment Services in Asheville, NC",
    intro: "Explore professional water treatment services selected around your water source, household demand, plumbing, and water-quality goals.",
    sections: [
      serviceDecision,
      {
        heading: "Start With Your Water, Not a Piece of Equipment",
        paragraphs: [
          "Asheville homes can have very different water concerns depending on the source, neighborhood, plumbing, and household demand. We listen, test, explain the results, and recommend only the treatment that addresses your priorities.",
          "Whole-home treatment is designed around peak flow, bathrooms, family size, available installation space, and the maintenance each component requires. The result should solve the measured problem without unnecessary equipment or pressure loss.",
        ],
      },
      {
        heading: "Whole-Home Filtration, Softening, and Drinking Water",
        paragraphs: [
          "Whole-home filtration can address sediment, chlorine, unwanted tastes, odors, and other water-quality concerns throughout the house. Water softeners target hardness minerals that create scale and spotting. Under-sink reverse osmosis focuses on high-quality drinking and cooking water.",
          "Private-well treatment may require separate stages for iron, sulfur, manganese, sediment, acidity, or microbial concerns. Those components should be selected from representative testing and arranged in the correct sequence for the home’s flow requirements.",
        ],
      },
      {
        heading: "A Clear Path to Better Water",
        paragraphs: [
          "Tell us what you notice and whether the home uses municipal water or a private well. We evaluate the water and installation conditions, explain what the findings mean, and review practical options before any installation decision.",
          "Asheville Water Specialists provides licensed North Carolina plumbing installation, clear maintenance guidance, written warranty information, and a free consultation without a high-pressure sales process.",
        ],
      },
    ],
  },
  "/service-areas": {
    title: "Water Treatment Service Areas | Asheville Water Specialists",
    description: "Water filtration, softener, reverse osmosis, and well-water treatment across Asheville and Western North Carolina.",
    heading: "Water Treatment Across Western North Carolina",
    intro: "Serving Asheville, Hendersonville, Weaverville, Arden, Fletcher, Black Mountain, Candler, and nearby communities.",
    sections: [
      {
        heading: "City and Well-Water Service Across Western North Carolina",
        paragraphs: [
          "Asheville Water Specialists serves homes throughout a 35-mile radius of downtown Asheville. The region includes municipal systems, private wells, historic houses, new construction, mountain properties, and rural communities, so treatment must be selected for the individual property.",
          "Our service area includes Asheville, Hendersonville, Weaverville, Arden, Fletcher, Black Mountain, Candler, Canton, Brevard, Waynesville, and Mills River. Service availability depends on the project location and installation scope.",
        ],
      },
      {
        heading: "Testing-First Water Treatment for Each Home",
        paragraphs: [
          "We evaluate water source, test results, household demand, plumbing, available space, and the problems the homeowner wants to solve before recommending a system. That may lead to whole-home filtration, softening, reverse osmosis, private-well treatment, or a combination designed to work together.",
          "A free consultation is the best way to confirm whether a property is within the service radius and identify the most useful next step for its water.",
        ],
      },
    ],
  },
  "/about": {
    title: "About Asheville Water Specialists | Local Water Treatment Experts",
    description: "Meet Asheville Water Specialists, a locally owned Western North Carolina water treatment company focused on testing first and honest recommendations.",
    heading: "Local Water Expertise. Honest Recommendations.",
    intro: "We test first, explain the results in plain English, and recommend only the treatment your home actually needs.",
  },
  "/gallery": {
    title: "Water Treatment Installation Gallery | Asheville Water Specialists",
    description: "See whole-home water filtration, softener, reverse osmosis, and well-water treatment installations completed across Western North Carolina.",
    heading: "Water Treatment Installation Gallery",
    intro: "See real residential water filtration and treatment projects completed by Asheville Water Specialists.",
  },
  "/resources": {
    title: "Water Testing & Filtration Guides | Asheville, NC",
    description: "Get clear answers about Asheville water testing, filtration, softeners, PFAS, reverse osmosis, private wells, system costs, and maintenance.",
    heading: "Asheville Water Testing & Filtration Guides",
    intro: "Straight answers about city water, private wells, filtration, softeners, and reverse osmosis in Western North Carolina.",
  },
  "/contact": {
    title: "Free Water Treatment Consultation | Asheville Water Specialists",
    description: "Book a free water treatment consultation in Asheville or Western North Carolina. Get clear recommendations with no pressure or obligation.",
    heading: "Get Your Free Water Treatment Consultation",
    intro: "Tell us about your water and we will help you understand what it needs before recommending equipment.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Asheville Water Specialists",
    description: "Review how Asheville Water Specialists collects, uses, secures, and limits sharing of personal and SMS opt-in information.",
    heading: "Privacy Policy",
    intro: "How Asheville Water Specialists collects, uses, and protects information.",
    sections: [
      { heading: "Information collected and how it is used", paragraphs: ["We collect information you provide, including your name, email address, mobile number, service location, water concerns, messages, appointment details, and consent preferences. We use it to respond to inquiries, prepare quotes, schedule appointments, provide services, send requested communications, maintain records, secure the website, and comply with law."] },
      { heading: "SMS opt-in and mobile information — no sharing", paragraphs: ["If you opt in to SMS, we may send messages about your inquiry, quotes, appointments, reminders, service updates, support, and follow-up. Message frequency varies. Message and data rates may apply. Reply STOP to unsubscribe or HELP for assistance.", "We do not sell, rent, share, or disclose mobile numbers, SMS opt-in data, or SMS consent records to third parties or affiliates for their marketing or promotional purposes. SMS opt-in data and consent are not shared with third parties for marketing. Limited information may be provided to service providers solely to deliver and support the messaging program."] },
      { heading: "Cookies, security, and your rights", paragraphs: ["The site uses necessary storage for privacy choices, optional GTranslate with functional consent, and Meta Pixel with analytics consent. We use reasonable administrative, technical, and organizational safeguards, but no electronic system is completely secure.", "You may request access, correction, or deletion where applicable, update your contact information, withdraw SMS consent by replying STOP, or change cookie choices through Cookie Settings. Contact contact@avlwaterspecialists.com or (828) 551-0885 for assistance."] },
    ],
  },
  "/terms-of-service": {
    title: "Terms of Service | Asheville Water Specialists",
    description: "Review website and SMS terms for Asheville Water Specialists, including message frequency, rates, STOP and HELP instructions, and support contacts.",
    heading: "Terms of Service",
    intro: "Terms for using this website, requesting service, and participating in our SMS program.",
    sections: [
      { heading: "SMS Terms of Service", paragraphs: ["The Asheville Water Specialists SMS program sends informational and transactional messages about consultation requests, quotes, scheduling, appointment reminders, service or installation updates, customer support, and follow-up. Message frequency varies. SMS consent is not a condition of purchase.", "You must be at least 18 years old and authorized to use the mobile number you provide. Message and data rates may apply. Carriers are not liable for delayed or undelivered messages.", "Reply STOP to any message to opt out. We may send one final opt-out confirmation. Reply HELP for assistance, email contact@avlwaterspecialists.com, or call (828) 551-0885. See our Privacy Policy at https://avlwaterspecialists.com/privacy-policy."] },
      { heading: "Website and service requests", paragraphs: ["Website content is general educational information and is not medical, laboratory, engineering, legal, code, or property-specific plumbing advice. A website request is not a final quote, guaranteed appointment, or service contract. Separate written project documents govern estimates, installations, warranties, maintenance, and payment terms."] },
    ],
  },
  "/cookie-policy": {
    title: "Cookie Policy | Asheville Water Specialists",
    description: "Review necessary and optional website storage, functional services, and cookie preference controls.",
    heading: "Cookie Policy",
    intro: "Understand and control cookies, local storage, consultation forms, and translation services.",
  },
  "/accessibility": {
    title: "Accessibility Statement | Asheville Water Specialists",
    description: "Read our website accessibility commitment and learn how to request assistance or report a barrier.",
    heading: "Accessibility Statement",
    intro: "Our commitment to accessible information and alternative ways to reach our team.",
  },
  "/warranty": {
    title: "Water Treatment System Warranty | Asheville Water Specialists",
    description: "Review warranty information for Asheville Water Specialists filtration, softening, and reverse osmosis systems.",
    heading: "Water Treatment System Warranty",
    intro: "Review coverage information for water treatment systems installed by Asheville Water Specialists.",
  },
};

// Expand the high-value content clusters so each city, product, and resource URL
// receives a route-specific HTML fallback during the static build.
for (const profile of cityProfiles) {
  const { slug, name: city } = profile;
  const metadata = getCitySeo(profile);
  routes[`/service-areas/${slug}`] = {
    ...metadata,
    intro: `Get a free water report for your ${city} home. We test city or well water, explain the results, and recommend only the treatment your home needs.`,
    sections: [
      { heading: `${profile.county} Service Area`, paragraphs: [profile.tagline] },
      {
        heading: `Water Solutions Built Around Your ${city} Home`,
        paragraphs: [profile?.summary, profile?.localContext, profile?.homeownerNote].filter(Boolean),
      },
      {
        heading: `What We Evaluate in ${city}`,
        paragraphs: [
          `Before recommending equipment for a ${city} home, we confirm the water source, measured concerns, household size, peak flow, existing plumbing, installation space, and the difference between whole-home protection and point-of-use drinking-water goals.`,
          "Water softeners address hardness minerals and scale. Filtration can target sediment, chlorine, taste, odor, iron, sulfur, or other measured conditions. Reverse osmosis focuses on drinking and cooking water. Each technology has a specific job and should be selected accordingly.",
        ],
      },
      {
        heading: `Licensed Water Treatment Installation Near ${city}`,
        paragraphs: [
          `Asheville Water Specialists provides testing-first recommendations and licensed North Carolina plumbing installation for qualifying ${city} properties within the Western North Carolina service area.`,
          "The consultation explains what a proposed system treats, what it does not treat, how it is maintained, and how the components work together before the homeowner decides.",
        ],
      },
      {
        heading: `Also Serving Communities Near ${city}`,
        paragraphs: [],
        links: profile.nearby.map((nearbySlug) => {
          const nearby = cityProfiles.find((entry) => entry.slug === nearbySlug);
          if (!nearby) throw new Error(`Unknown nearby city: ${nearbySlug}`);
          return { href: `/service-areas/${nearby.slug}/`, label: `${nearby.name}, NC` };
        }).concat([{ href: "/service-areas/", label: "All Service Areas" }]),
      },
    ],
  };
}
const siteSource = fs.readFileSync(path.join(root, "src/data/site.ts"), "utf8");
const { products, phone, phoneHref } = readSeoSiteData(siteSource);
for (const product of products) {
  routes[`/products/${product.slug}`] = {
    ...getProductSeo(product),
    heading: product.name,
    intro: product.blurb,
    sections: [{ heading: "System Category", paragraphs: [product.category] }],
  };
}

// Include the same useful navigation and contact paths in the initial HTML.
// These are existing routes; no URLs, sitemap entries, prices or claims added.
const productLinks = products.map(({ slug, name }) => ({ href: `/products/${slug}/`, label: name }));
const serviceLinks = [
  { href: "/services/", label: "Water filtration and treatment services" },
  { href: "/products/", label: "Compare water treatment systems" },
  { href: "/service-areas/", label: "Western North Carolina service areas" },
];
for (const [route, page] of Object.entries(routes)) {
  if (route === "/" || route === "/services" || route === "/products" || route === "/service-areas" || route === "/contact" || route.startsWith("/products/") || route.startsWith("/service-areas/")) {
    page.links = serviceLinks.filter(({ href }) => href !== `${route}/`);
    if (["/", "/services", "/products"].includes(route)) page.links = [...page.links, ...productLinks];
    if (route === "/service-areas") page.links = [...page.links, ...cityProfiles.map(({ slug, name }) => ({ href: `/service-areas/${slug}/`, label: `Water treatment in ${name}` }))];
    page.links = [...page.links, { href: "/contact/", label: "Get a Free Consultation" }, { href: phoneHref, label: `Call ${phone}` }];
  }
}

for (const guide of articleGuides) {
  routes[`/resources/${guide.slug}`] = {
    title: guide.title,
    description: guide.description,
    heading: guide.title,
    intro: guide.answer,
    dateModified: guide.dateModified,
    kind: "article",
    heroPlaceholder: guide.heroPlaceholder,
    sections: guide.sections.map((section) => ({
      heading: section.heading,
      paragraphs: section.paragraphs,
      bullets: section.bullets,
      image: section.image,
      placeholder: section.placeholder,
    })),
  };
}

const resourceTopicRoutes = {
  "/resources/topics/well-water": {
    title: "Well Water Guides | Asheville Water Specialists",
    description: "Western North Carolina well-water guides covering testing, bacteria, iron, sulfur odor, sediment, source protection, and treatment planning.",
    heading: "Private Well Water Testing and Treatment",
    intro: "Start with source protection and representative testing, then match treatment to the measured condition and the home's flow requirements.",
  },
  "/resources/topics/water-softeners": {
    title: "Water Softener Guides | Asheville Water Specialists",
    description: "Learn about water-softener installation, hard-water treatment, sizing, salt, brine, regeneration, maintenance, and troubleshooting.",
    heading: "Water Softeners and Hard-Water Solutions",
    intro: "Correct softener sizing depends on measured hardness, household demand, peak flow, regeneration settings, and incoming iron or sediment.",
  },
  "/resources/topics/reverse-osmosis": {
    title: "Reverse Osmosis Guides | Asheville Water Specialists",
    description: "Reverse-osmosis guides covering installation, membranes, TDS, storage tanks, air-gap faucets, maintenance, and certification.",
    heading: "Reverse Osmosis Drinking-Water Systems",
    intro: "RO performance depends on feed-water quality, pressure, pretreatment, membrane condition, storage, drainage, and timely maintenance.",
  },
  "/resources/topics/sediment-iron-filtration": {
    title: "Water Filtration Guides | Asheville Water Specialists",
    description: "Compare sediment, iron, carbon, and whole-home filtration based on water chemistry, flow, pressure loss, and treatment goals.",
    heading: "Sediment, Iron, Carbon, and Whole-Home Filtration",
    intro: "Identify whether a concern is particulate, dissolved, aesthetic, microbiological, or health-related before selecting filtration.",
  },
  "/resources/topics/contaminants-testing": {
    title: "Water Testing Guides | Asheville Water Specialists",
    description: "Evidence-based guides to PFAS, lead, arsenic, nitrate, bacteria, certified laboratories, sample collection, and treatment verification.",
    heading: "Water Contaminants, Laboratory Testing, and Certified Filters",
    intro: "Use the right laboratory method, sampling procedure, certification claim, and follow-up test for the contaminant being evaluated.",
  },
  "/resources/topics/uv-disinfection": {
    title: "UV Disinfection Guides | Asheville Water Specialists",
    description: "UV water-disinfection guides covering bacteria testing, pretreatment, dose, lamp and sleeve maintenance, alarms, and verification.",
    heading: "UV Disinfection and Microbiological Water Safety",
    intro: "UV requires adequate pretreatment, validated flow and dose, scheduled maintenance, and appropriate water testing.",
  },
  "/resources/library": {
    title: "All Water Treatment Guides | Asheville Water Specialists",
    description: "Browse the complete Asheville Water Specialists library covering water testing, filtration, softeners, reverse osmosis, private wells, installation, and maintenance.",
    heading: "Complete Water Guide Library",
    intro: "Browse the homeowner guides below, or begin with one of the focused water-education topic hubs.",
  },
};
Object.assign(routes, resourceTopicRoutes);

// Publish the reviewed ranking-page batch from versioned Markdown sources.
// The service-area hub is already represented above, so it is not duplicated.
const rankingContentDir = path.join(root, "src/content/ranking-pages");
const consolidatedRankingRoutes = new Set([
  "/diagnose-softener-salt-bridge",
  "/softener-brine-tank-full",
  "/water-softener-leak",
  "/softener-discharge-septic",
  "/organize-water-treatment-records",
  "/crawlspace-water-treatment",
  "/whole-house-filter-pressure-drop",
  "/vacation-rental-water-treatment",
  "/orange-brown-water-stains",
  "/questions-water-treatment-installer",
  "/point-entry-vs-point-use-treatment",
  ...consolidatedRedirects.map((redirect) => `/${redirect.from.replace(/^\/+|\/+$/g, "")}`),
]);
for (const file of fs.readdirSync(rankingContentDir).filter((name) => name.endsWith(".md"))) {
  const source = fs.readFileSync(path.join(rankingContentDir, file), "utf8").replaceAll("\r", "");
  const blocks = source.split(/(?=^## \d+\. )/m).filter((block) => /^## \d+\./.test(block));
  for (const block of blocks) {
    const number = Number(block.match(/^## (\d+)\. /m)?.[1]);
    const draftTitle = block.match(/^## \d+\. (.+)$/m)?.[1]?.trim();
    const slug = block.match(/\*\*(?:URL|Slug):\*\*\s*`?([^`\s]+)`?/)?.[1]?.replace(/^\/+|\/+$/g, "");
    if (!draftTitle || !slug) continue;
    const route = `/${slug}`;
    if (routes[route] || consolidatedRankingRoutes.has(route)) continue;
    const heading = block.match(/\*\*H1:\*\*\s*(.+)$/m)?.[1]?.trim() || draftTitle;
    const title = block.match(/\*\*Title tag:\*\*\s*(.+)$/m)?.[1]?.trim() || `${draftTitle} | Asheville Water Specialists`;
    const firstParagraph = block.split(/\n\s*\n/).map((part) => part.trim()).find((part) => part && !part.startsWith("#") && !part.startsWith("**")) || `Practical guidance about ${draftTitle.toLowerCase()}.`;
    const description = block.match(/\*\*Meta description:\*\*\s*(.+)$/m)?.[1]?.trim() || `${firstParagraph.slice(0, 150).replace(/[.,;:]?$/, "")}…`;
    const body = block
      .replace(/^## .+$/m, "")
      .replace(/^\*\*(?:URL|Slug|Title tag|Meta description|H1|Primary query|Query|Schema|Internal links|CTA|Production note):\*\*.*$/gm, "")
      .trim();
    const sections = body
      .split(/(?=^### )/m)
      .map((chunk) => ({
        heading: chunk.match(/^### (.+)$/m)?.[1]?.trim() || "Overview",
        paragraphs: chunk
          .replace(/^### .+$/m, "")
          .split(/\n\s*\n/)
          .map((paragraph) => paragraph.replace(/^[-*]\s+/gm, "").trim())
          .filter((paragraph) => paragraph && paragraph !== "---"),
      }))
      .filter((section) => section.paragraphs.length);
    const moneyPage = moneyPages.find((entry) => entry.href === `${route}/`);
    routes[route] = {
      title,
      description,
      heading,
      intro: firstParagraph,
      sections,
      kind: moneyPage ? "service" : "guide",
      serviceType: moneyPage?.serviceType,
      noindex: isNoindexRankingPage(`${route}/`, number),
    };
  }
}

// Add crawler-visible links only to the two November refreshes.
const novemberGuideLinks = {
  "/acid-neutralizer-vs-water-softener": [
    { href: "/resources/well-water-testing-wnc/", label: "Well-water testing guide" },
    { href: "/services/#well-water-treatment", label: "Well-water treatment services" },
    { href: "/services/#water-softeners", label: "Water softeners" },
    { href: "/services/#whole-home-filtration", label: "Whole-home filtration" },
    { href: "/contact/", label: "Request a consultation" },
  ],
  "/winter-well-water-problems": [
    { href: "/resources/well-water-testing-wnc/", label: "Well-water testing guide" },
    { href: "/services/#well-water-treatment", label: "Well-water treatment services" },
    { href: "/services/#whole-home-filtration", label: "Whole-home filtration" },
    { href: "/contact/", label: "Request a consultation" },
  ],
};
for (const [route, links] of Object.entries(novemberGuideLinks)) {
  if (!routes[route]) throw new Error("Missing November guide: " + route);
  routes[route].links = links;
}

// Only these existing commercial guides receive a named service next step.
for (const [guidePath, link] of Object.entries(commercialGuideServiceLinks)) {
  const page = routes[guidePath.replace(/\/$/, "")];
  if (!page) throw new Error(`Missing commercial guide: ${guidePath}`);
  page.sections.push({ heading: "Explore Our Services", paragraphs: [], links: [link] });
}

const filtrationLinkSources = ["/resources/well-water-testing-wnc"];
for (const route of filtrationLinkSources) {
  (routes[route].links ||= []).push({ href: filtration.path, label: "Whole-home water filtration in Asheville" });
}
for (const route of ["/", "/services", "/service-areas/asheville"]) {
  routes[route].links = [...(routes[route].links || []), ...moneyPages.map((page) => ({ href: page.href, label: page.label }))];
}
for (const page of moneyPages) {
  const route = page.href.replace(/\/$/, "");
  if (!routes[route]) continue;
  const others = moneyPages.filter((entry) => entry.href !== page.href).map((entry) => ({ href: entry.href, label: entry.label }));
  routes[route].links = [...(routes[route].links || []), ...others];
}
routes["/services"].kind = "service";
routes["/services"].serviceType = [
  "Whole-home water filtration",
  "Reverse osmosis drinking water",
  "Private well water treatment",
  "Water softener installation",
  "Carbon filtration",
  "City water treatment",
];
routes[filtrationRoute].kind = "service";
routes[filtrationRoute].serviceType = "Whole-home water filtration";
for (const [route, page] of Object.entries(routes)) {
  const media = mediaFor(route);
  if (!media) continue;
  page.hero = media.hero;
  page.figures = media.figures;
}
(routes["/resources/well-water-testing-wnc"].links ||= []).push(
  { href: "/water-filtration-systems-asheville-nc/", label: "Water filtration systems in Asheville, NC" },
  { href: "/well-water-treatment-asheville-nc/", label: "Well water treatment in Asheville and Western North Carolina" },
);

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderPhoto(photo, eager) {
  const loading = eager ? `loading="eager" fetchpriority="high"` : `loading="lazy"`;
  return `<figure><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt)}" width="${photo.width}" height="${photo.height}" ${loading} decoding="async" />${photo.caption ? `<figcaption>${escapeHtml(photo.caption)}</figcaption>` : ""}</figure>`;
}

function renderPhotoNeed(slot) {
  return `<figure data-photo-needed="true"><p>Photo needed</p><p>${escapeHtml(slot.title)}</p><p>${escapeHtml(slot.note)}</p></figure>`;
}

function pageJsonLd(page, canonicalUrl) {
  if (page.kind === "service") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.heading,
      description: page.description,
      serviceType: page.serviceType,
      url: canonicalUrl,
      provider: {
        "@type": "LocalBusiness",
        "@id": "https://avlwaterspecialists.com/#business",
        name: "Asheville Water Specialists",
        url: "https://avlwaterspecialists.com/",
        telephone: "+1-828-551-0885",
      },
      areaServed: "Asheville and Western North Carolina",
    };
  }
  if (page.kind === "guide" || page.kind === "article") {
    return {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.heading,
      description: page.description,
      dateModified: page.dateModified || "2026-09-28",
      author: { "@type": "Organization", name: "Asheville Water Specialists", url: "https://avlwaterspecialists.com/" },
      publisher: { "@type": "Organization", name: "Asheville Water Specialists", url: "https://avlwaterspecialists.com/" },
      mainEntityOfPage: canonicalUrl,
    };
  }
  return null;
}

for (const [route, page] of Object.entries(routes)) {
  const canonicalPath = route === "/" ? "/" : `${route.replace(/\/$/, "")}/`;
  const canonicalUrl = `https://avlwaterspecialists.com${canonicalPath}`;
  const staticSections = page.sections?.map((section) => `<section><h2>${escapeHtml(section.heading || "Overview")}</h2>${(section.paragraphs || []).map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}${section.bullets ? `<ul>${section.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}</ul>` : ""}${section.image ? renderPhoto(section.image, false) : ""}${section.placeholder ? renderPhotoNeed(section.placeholder) : ""}${section.links ? `<ul>${section.links.map(({ href, label }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul>` : ""}</section>`).join("") || "";
  const staticLinks = page.links ? `<nav aria-label="Water treatment and consultation"><ul>${page.links.map(({ href, label }) => `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`).join("")}</ul></nav>` : "";
  const heroHtml = page.hero ? renderPhoto(page.hero, true) : page.heroPlaceholder ? renderPhotoNeed(page.heroPlaceholder) : "";
  const figureHtml = (page.figures || []).map((photo) => renderPhoto(photo, false)).join("");
  const staticBody = `<div id="root"><main>${heroHtml}<h1>${escapeHtml(page.heading)}</h1><p>${escapeHtml(page.intro)}</p>${staticSections}${figureHtml}${staticLinks}<p>Asheville Water Specialists serves homeowners throughout Western North Carolina with water filtration, softening, reverse osmosis, and well-water treatment.</p></main></div>`;
  const jsonLd = pageJsonLd(page, canonicalUrl);
  let html = template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${escapeHtml(page.description)}" />`)
    .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)
    .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${escapeHtml(page.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${escapeHtml(page.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
    .replace('<div id="root"></div>', staticBody);
  if (page.noindex) html = html.replace(`<meta name="robots" content="index,follow,max-image-preview:large" />`, `<meta name="robots" content="noindex,follow" />`);
  if (jsonLd) html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(jsonLd).replaceAll("<", "\\u003c")}</script></head>`);
  const target = path.join(dist, route === "/" ? "" : route.slice(1));
  fs.mkdirSync(target, { recursive: true });
  fs.writeFileSync(path.join(target, "index.html"), html);
}

const routePriorities = {
  "/": "1.0",
  "/services": "0.9",
  "/service-areas": "0.9",
  "/contact": "0.9",
  "/gallery": "0.8",
  "/resources": "0.8",
  "/products": "0.7",
};
// Keep sitemap dates meaningful: only refreshed URLs receive today's date.
// A global build should not falsely tell crawlers that every article changed.
const defaultLastModified = "2026-09-28";
const updatedRoutes = new Set([
  "/",
  "/services",
  "/resources",
  "/service-areas/hendersonville",
  "/water-filtration-systems-asheville-nc",
  "/water-softener-installation-asheville-nc",
  "/whole-home-water-filtration-asheville-nc",
  "/well-water-treatment-asheville-nc",
  "/reverse-osmosis-installation-asheville-nc",
  "/troubleshooting-uv-system-wnc",
  "/troubleshooting-spin-down-filter-wnc",
  "/reverse-osmosis-tds-reading",
  "/reverse-osmosis-air-gap-faucet",
  "/water-filter-before-tankless-heater",
  "/spring-vs-drilled-well-water",
  "/resources/pfas-in-wnc-water",
  ...Object.keys(resourceTopicRoutes),
]);
const refreshedOn = "2026-10-04";
const seoRefresh = new Set([
  "/",
  "/services",
  "/service-areas/asheville",
  "/water-filtration-systems-asheville-nc",
  "/whole-home-water-filtration-asheville-nc",
  "/well-water-treatment-asheville-nc",
  "/resources/well-water-testing-wnc",
]);
const sitemapUrls = [...new Set(Object.keys(routes))]
  .filter((route) => !routes[route].noindex)
  .sort((a, b) => a.localeCompare(b))
  .map((route) => {
    const priority = routePriorities[route] ?? (route.startsWith("/service-areas/") ? "0.8" : "0.7");
    const sitemapPath = route === "/" ? "/" : `${route.replace(/\/$/, "")}/`;
    const lastModified = seoRefresh.has(route)
      ? "2026-11-30"
      : (route === "/badges" || route === filtrationRoute || filtrationLinkSources.includes(route)) ? "2026-11-25" : Object.hasOwn(novemberGuideLinks, route)
      ? "2026-11-25"
      : updatedRoutes.has(route) ? refreshedOn : defaultLastModified;
    return `  <url><loc>https://avlwaterspecialists.com${sitemapPath}</loc><lastmod>${lastModified}</lastmod><priority>${priority}</priority></url>`;
  })
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
fs.writeFileSync(path.join(root, "public/sitemap.xml"), sitemap);
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);

console.log(`Prerendered ${Object.keys(routes).length} SEO routes and generated sitemap.xml.`);
