export const thinTemplateRange = { min: 291, max: 790 };

/** Rewritten pages inside the template number range that are distinct enough to stay indexed. */
export const indexedDespiteTemplate = [
  "/winter-well-water-problems/",
  "/troubleshooting-uv-system-wnc/",
  "/troubleshooting-spin-down-filter-wnc/",
];

export const consolidatedRedirects: { from: string; to: string }[] = [
  { from: "/well-water-testing-guide-wnc/", to: "/resources/well-water-testing-wnc/" },
  { from: "/municipal-tap-water-chlorine-taste/", to: "/chlorine-taste-city-water/" },
  { from: "/arsenic-testing-private-well/", to: "/arsenic-testing-private-wells/" },
  { from: "/apartment-water-filter-options/", to: "/apartment-water-filtration-options/" },
  { from: "/softener-bypass-valve-positions/", to: "/water-softener-bypass-valve/" },
  { from: "/water-treatment-before-selling/", to: "/water-treatment-home-sale-inspection/" },
  { from: "/well-water-after-heavy-rain/", to: "/well-water-after-heavy-rain-flooding/" },
  { from: "/well-water-during-drought/", to: "/well-water-testing-drought/" },
  { from: "/emergency-water-storage-home/", to: "/emergency-drinking-water-storage/" },
  { from: "/water-treatment-electrical-planning/", to: "/water-treatment-electrical-requirements/" },
  { from: "/fall-well-system-maintenance/", to: "/fall-water-treatment-maintenance/" },
  { from: "/power-outage-water-system/", to: "/water-treatment-power-outage/" },
  { from: "/after-boil-water-advisory/", to: "/filters-after-boil-water-advisory/" },
  { from: "/installation-water-softener-wnc/", to: "/water-softener-installation-asheville-nc/" },
  { from: "/installation-reverse-osmosis-wnc/", to: "/reverse-osmosis-installation-asheville-nc/" },
  { from: "/testing-pfas-wnc/", to: "/resources/pfas-in-wnc-water/" },
  { from: "/replacement-water-softener-wnc/", to: "/water-softener-replacement/" },
  { from: "/replacement-reverse-osmosis-wnc/", to: "/reverse-osmosis-system-replacement/" },
  { from: "/well-water-treatment-new-construction-wnc/", to: "/new-construction-water-treatment/" },
  { from: "/well-water-treatment-short-term-rental-wnc/", to: "/short-term-rental-water-treatment/" },
];

export function isNoindexRankingPage(slug: string, number: number) {
  const path = slug.endsWith("/") ? slug : `${slug}/`;
  return number >= thinTemplateRange.min && number <= thinTemplateRange.max && !indexedDespiteTemplate.includes(path);
}

export const moneyPages = [
  {
    href: "/water-filtration-systems-asheville-nc/",
    label: "Water filtration systems in Asheville, NC",
    description: "Compare city and well filtration and see which system matches a tested problem.",
    intent: "This is the comparison page for water filtration systems in Asheville and Western North Carolina.",
    serviceType: "Residential water filtration",
  },
  {
    href: "/whole-home-water-filtration-asheville-nc/",
    label: "Whole-home water filtration in Asheville",
    description: "Plan a point-of-entry system around peak flow, pressure, space, and maintenance.",
    intent: "This is the page for whole-home filtration that treats water where it enters the house.",
    serviceType: "Whole-home water filtration",
  },
  {
    href: "/well-water-treatment-asheville-nc/",
    label: "Well water treatment in Asheville and Western North Carolina",
    description: "Match iron, sulfur, sediment, hardness, acidity, and bacteria treatment to a private-well test.",
    intent: "This is the page for private-well treatment in Asheville and Western North Carolina.",
    serviceType: "Private well water treatment",
  },
];

export type PhotoAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type PhotoNeed = { title: string; note: string };

export type PageMedia = {
  hero?: PhotoAsset;
  figures: PhotoAsset[];
};

const basementFilter: PhotoAsset = {
  src: "/gallery/basement-whole-home-water-filter.webp",
  alt: "Black whole-home filter tank with a bypass manifold, installed under floor joists beside a block foundation wall",
  width: 1158,
  height: 1682,
  caption: "A single whole-home filter tank plumbed into basement water lines.",
};

const dualCartridge: PhotoAsset = {
  src: "/gallery/dual-cartridge-water-filter-installation.webp",
  alt: "Two black cartridge filter housings installed beneath floor joists beside a blue expansion tank",
  width: 1460,
  height: 1622,
  caption: "Cartridge housings used where a compact filter is the right scope.",
};

const dualFilterProduct: PhotoAsset = {
  src: "/products/dual-filter-system.webp",
  alt: "Product photo of a wall-mounted dual cartridge filter housing",
  width: 1014,
  height: 1116,
  caption: "The dual cartridge housing we install when sediment and a carbon stage are enough.",
};

const wallMounted: PhotoAsset = {
  src: "/gallery/wall-mounted-water-filtration-system.webp",
  alt: "Stainless ultraviolet chamber, three blue cartridge filters, and a chemical feed pump installed on a utility-room wall next to a water heater",
  width: 1212,
  height: 1800,
  caption: "Cartridge filtration and ultraviolet disinfection in a utility room.",
};

const garageTwoTank: PhotoAsset = {
  src: "/gallery/garage-water-filtration-project.webp",
  alt: "Two black whole-home treatment tanks and a brine cabinet installed in a garage",
  width: 1050,
  height: 1400,
  caption: "A two-tank whole-home installation in a garage.",
};

const garageOneTank: PhotoAsset = {
  src: "/gallery/city-water-treatment-garage.webp",
  alt: "Black whole-home treatment tank and brine cabinet installed against a garage wall",
  width: 1050,
  height: 1400,
  caption: "A single treatment tank and brine cabinet on a garage wall.",
};

const wellBasement: PhotoAsset = {
  src: "/gallery/well-water-softener-sediment-filter.webp",
  alt: "Black well-water softener and brine cabinet with a blue sediment filter, installed on a block wall next to a pressure tank",
  width: 1157,
  height: 1800,
  caption: "Sediment filtration ahead of a well-water softener, with the pressure tank nearby.",
};

const multiTank: PhotoAsset = {
  src: "/gallery/complete-multi-tank-well-water-system.webp",
  alt: "Three black treatment tanks, a brine cabinet, a blue sediment filter, and a gray pressure tank installed in a basement",
  width: 1800,
  height: 1350,
  caption: "A multi-tank well system in a basement, with sediment filtration and a pressure tank.",
};

const cityProduct: PhotoAsset = {
  src: "/products/whole-home-city-water-system.webp",
  alt: "Product photo of a backwashing whole-home filter, a six-stage reverse osmosis system, and a storage tank",
  width: 1400,
  height: 1400,
  caption: "A city-water whole-home filter paired with under-sink reverse osmosis.",
};

const wellProduct: PhotoAsset = {
  src: "/products/whole-home-well-water-system.webp",
  alt: "Product photo of well-water equipment with an iron and sulfur filter tank, a sediment filter, and a reverse osmosis system with a storage tank",
  width: 1400,
  height: 1400,
  caption: "Well-water equipment is staged from the test, not sold as one universal tank.",
};

const dualTankGarage: PhotoAsset = {
  src: "/gallery/dual-tank-whole-home-water-system.webp",
  alt: "Two black treatment tanks and a brine cabinet installed on a concrete floor against a finished wall",
  width: 1050,
  height: 1400,
  caption: "A dual-tank whole-home system in a garage or utility room.",
};

export const pageMedia: Record<string, PageMedia> = {
  "/services/": { hero: garageTwoTank, figures: [basementFilter, wellBasement, cityProduct] },
  "/water-filtration-systems-asheville-nc/": { hero: basementFilter, figures: [dualCartridge, dualFilterProduct, wallMounted] },
  "/whole-home-water-filtration-asheville-nc/": { hero: multiTank, figures: [garageOneTank, wellBasement, garageTwoTank] },
  "/well-water-treatment-asheville-nc/": { hero: wellBasement, figures: [multiTank, wellProduct, wallMounted] },
  "/service-areas/asheville/": { hero: dualTankGarage, figures: [basementFilter, wellBasement, wallMounted] },
};

export function mediaFor(path: string) {
  const key = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return pageMedia[key];
}
