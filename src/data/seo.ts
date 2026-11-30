export const siteUrl = "https://avlwaterspecialists.com";
export const businessId = `${siteUrl}/#business`;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "Plumber"],
  "@id": businessId,
  name: "Asheville Water Specialists",
  url: siteUrl,
  logo: `${siteUrl}/assets/asheville-water-logo.png`,
  image: `${siteUrl}/assets/asheville-water-logo.png`,
  telephone: "+1-828-551-0885",
  email: "contact@avlwaterspecialists.com",
  priceRange: "$$",
  description: "Service-area water treatment business with no public storefront. Whole-home water filtration, water softening, reverse osmosis, and private-well treatment for homes in Asheville and Western North Carolina.",
  areaServed: [
    "Asheville, NC",
    "Hendersonville, NC",
    "Weaverville, NC",
    "Arden, NC",
    "Fletcher, NC",
    "Black Mountain, NC",
    "Candler, NC",
    "Canton, NC",
    "Brevard, NC",
    "Waynesville, NC",
    "Mills River, NC",
  ].map((name) => ({ "@type": "City", name })),
  serviceType: [
    "Whole-home water filtration",
    "Water softener installation",
    "Reverse osmosis installation",
    "Private well water treatment",
    "Iron and sulfur removal",
    "UV water purification",
  ],
  sameAs: [
    "https://www.instagram.com/ashevillewaterspecialists/",
    "https://www.youtube.com/@AshevilleWaterSpecialists",
    "https://gravatar.com/bravelyobservation7c028f6eaa",
  ],
};

export function serviceSchema(input: { name: string; description: string; serviceType: string | string[]; path: string }) {
  const canonicalPath = input.path === "/" ? "/" : `/${input.path.replace(/^\/+|\/+$/g, "")}/`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    description: input.description,
    serviceType: input.serviceType,
    url: `${siteUrl}${canonicalPath}`,
    areaServed: organizationSchema.areaServed,
    provider: {
      "@type": "LocalBusiness",
      "@id": businessId,
      name: "Asheville Water Specialists",
      url: siteUrl,
      telephone: "+1-828-551-0885",
    },
  };
}
