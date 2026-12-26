import type { Metadata } from "next";
import { SITE, inr, vehiclePath } from "./site";
import type { Settings, Vehicle } from "./types";

export function pageMeta(title: string, description: string, path: string): Metadata {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Rent Safar, car and bike rental in Guwahati" }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, locale: "en_IN", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}

const businessId = `${SITE.url}/#business`;

export function businessSchema(s: Settings, vehicles: Vehicle[]) {
  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": businessId,
    name: SITE.name,
    slogan: SITE.tagline,
    url: SITE.url,
    telephone: s.phone.replace(/\s/g, ""),
    ...(s.email ? { email: s.email } : {}),
    image: `${SITE.url}/opengraph-image`,
    logo: `${SITE.url}/logo.webp`,
    address: { "@type": "PostalAddress", ...SITE.postal },
    areaServed: { "@type": "City", name: "Guwahati" },
    priceRange: vehicles.length
      ? `${inr(Math.min(...vehicles.map((v) => v.price)))} – ${inr(Math.max(...vehicles.map((v) => v.price)))} per day`
      : undefined,
    ...(s.googleProfileUrl ? { sameAs: [s.googleProfileUrl] } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Self-drive rentals",
      itemListElement: ["Self-drive car rental", "Self-drive bike and scooter rental"].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name },
      })),
    },
  };
}

export function vehicleSchema(v: Vehicle) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${v.name} self-drive rental in Guwahati`,
    serviceType: v.type === "car" ? "Car rental" : "Motorcycle and scooter rental",
    description: v.description,
    url: `${SITE.url}${vehiclePath(v)}`,
    provider: { "@id": businessId },
    areaServed: { "@type": "City", name: "Guwahati" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: v.price,
      priceSpecification: { "@type": "UnitPriceSpecification", price: v.price, priceCurrency: "INR", unitCode: "DAY" },
    },
  };
}

export type Crumb = { name: string; path: string };

export const breadcrumbSchema = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: c.name,
    item: `${SITE.url}${c.path === "/" ? "" : c.path}`,
  })),
});

export type QA = { q: string; a: string };

export const faqSchema = (faqs: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});
