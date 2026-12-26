import type { Settings } from "./types";

export const SITE = {
  name: "Rent Safar",
  tagline: "Your Journey, Your Freedom.",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  postal: {
    streetAddress: "Opposite Apollo Excelcare Hospital, Milijuli Path, Boragaon",
    addressLocality: "Guwahati",
    addressRegion: "Assam",
    postalCode: "781035",
    addressCountry: "IN",
  },
};

/** Defaults. When the dashboard is enabled, values saved there override these. */
export const DEFAULT_SETTINGS: Settings = {
  phone: "+91 9101377753",
  whatsapp: "919101377753",
  address:
    "Opposite Apollo Excelcare Hospital, Milijuli Path, Boragaon, Guwahati, Assam – 781035.",
  hours: "Call or WhatsApp us to check today's pickup timings.",
  email: "",
  // Paste your Google Business Profile link here (or in the dashboard).
  googleProfileUrl: "",
  mapQuery: "Milijuli Path, Boragaon, opposite Apollo Excelcare Hospital, Guwahati 781035",
};

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export const waHref = (number: string, text?: string) =>
  `https://wa.me/${number.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const vehiclePath = (v: { type: "car" | "bike"; slug: string }) => `/${v.type}s/${v.slug}`;
