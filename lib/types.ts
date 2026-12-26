export type VehicleType = "car" | "bike";

export const STYLES = {
  scooter: "Scooter",
  roadster: "Motorcycle",
  adventure: "Adventure motorcycle",
  hatchback: "Hatchback",
  suv: "SUV",
  muv: "MUV",
  offroad: "Off-road style SUV",
} as const;

export type VehicleStyle = keyof typeof STYLES;

export type Vehicle = {
  slug: string;
  name: string;
  type: VehicleType;
  style: VehicleStyle;
  price: number;
  description: string;
  featured: boolean;
  available: boolean;
  imageUrl?: string | null;
  /** Resolved on the server: real photo if present, otherwise an illustration. */
  image: string;
  isIllustration: boolean;
  isRepresentative?: boolean;
};

export type Settings = {
  phone: string;
  whatsapp: string;
  address: string;
  hours: string;
  email: string;
  googleProfileUrl: string;
  mapQuery: string;
};
