import type { MetadataRoute } from "next";
import { getVehicles } from "@/lib/data";
import { SITE, vehiclePath } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["", "/cars", "/bikes", "/vehicles", "/contact", "/about", "/privacy-policy", "/terms-and-conditions"];
  const vehicles = (await getVehicles()).map(vehiclePath);
  return [...pages, ...vehicles].map((p) => ({ url: `${SITE.url}${p}` }));
}
