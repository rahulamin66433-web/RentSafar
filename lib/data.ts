import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";
import { cache } from "react";
import { DEFAULT_SETTINGS } from "./site";
import { isSupabaseConfigured, sb } from "./supabase";
import type { Settings, Vehicle, VehicleStyle, VehicleType } from "./types";
import { SEED_VEHICLES } from "./vehicles";

type Row = {
  slug: string;
  name: string;
  type: VehicleType;
  style: VehicleStyle;
  price: number;
  description: string;
  featured: boolean;
  available: boolean;
  image_url?: string | null;
  imageUrl?: string | null;
};

/** Photos that are not of our own vehicle. Remove a slug once you replace its file with your photo. */
const REPRESENTATIVE = new Set(["swift", "activa", "fascino", "ntorq", "hunter", "scram-411", "scram-440", "himalayan-450", "alto-k10", "wagonr", "i10", "tiago", "baleno", "i20", "fronx", "brezza", "nexon", "venue", "creta", "scorpio", "scorpio-n", "innova", "thar", "alto-800"]);

/** Priority: uploaded image, then public/vehicles/<slug>.(avif|webp|jpg), then illustration. */
function resolveImage(row: Row): Pick<Vehicle, "image" | "isIllustration" | "isRepresentative"> {
  const uploaded = row.image_url ?? row.imageUrl;
  if (uploaded) return { image: uploaded, isIllustration: false };
  for (const ext of ["avif", "webp", "jpg", "jpeg", "png"]) {
    const file = `${row.slug}.${ext}`;
    if (existsSync(path.join(process.cwd(), "public", "vehicles", file)))
      return { image: `/vehicles/${file}`, isIllustration: false, isRepresentative: REPRESENTATIVE.has(row.slug) };
  }
  return { image: `/illustrations/${row.style}.svg`, isIllustration: true };
}

export const getVehicles = cache(async (): Promise<Vehicle[]> => {
  let rows: Row[] = SEED_VEHICLES;
  if (isSupabaseConfigured) {
    try {
      rows = await sb("/rest/v1/vehicles?select=*&order=sort_order.asc,name.asc", {
        next: { revalidate: 60 },
      });
    } catch (e) {
      console.warn("Vehicle database unavailable, using built-in list.", e);
    }
  }
  return rows.map((r) => ({ ...r, ...resolveImage(r) }));
});

export const getSettings = cache(async (): Promise<Settings> => {
  if (!isSupabaseConfigured) return DEFAULT_SETTINGS;
  try {
    const rows = await sb("/rest/v1/settings?select=data&id=eq.1", { next: { revalidate: 60 } });
    return { ...DEFAULT_SETTINGS, ...(rows?.[0]?.data ?? {}) };
  } catch (e) {
    console.warn("Settings unavailable, using defaults.", e);
    return DEFAULT_SETTINGS;
  }
});
