import type { Vehicle, VehicleStyle, VehicleType } from "./types";

type Seed = Omit<Vehicle, "image" | "isIllustration" | "available" | "featured">;

const v = (
  type: VehicleType,
  slug: string,
  name: string,
  price: number,
  style: VehicleStyle,
  description: string,
): Seed => ({ type, slug, name, price, style, description });

const seeds: Seed[] = [
  v("bike", "activa", "Activa", 499, "scooter", "A familiar, easy-to-ride automatic scooter for errands, college runs and short trips across Guwahati."),
  v("bike", "fascino", "Fascino", 499, "scooter", "A stylish automatic scooter that suits relaxed city riding, market visits and quick hops between neighbourhoods."),
  v("bike", "ntorq", "Ntorq", 699, "scooter", "A sporty-looking automatic scooter for riders who want something livelier for daily city travel."),
  v("bike", "hunter", "Hunter", 999, "roadster", "A compact roadster for riders who want a proper geared motorcycle for city streets and day rides."),
  v("bike", "scram-411", "Scram 411", 1199, "adventure", "A scrambler-style motorcycle for riders planning to mix city roads with rougher stretches outside town."),
  v("bike", "scram-440", "Scram 440", 1199, "adventure", "A scrambler-style motorcycle suited to weekend rides and longer routes out of Guwahati."),
  v("bike", "himalayan-450", "Himalayan 450", 1399, "adventure", "An adventure motorcycle chosen by riders planning hill routes and longer tours from Guwahati."),
  v("car", "alto-800", "Alto 800", 1199, "hatchback", "Our lowest-priced car: a small hatchback that is simple to park and well suited to city errands."),
  v("car", "alto-k10", "Alto K10", 1299, "hatchback", "A compact hatchback for budget-conscious solo travellers and couples getting around Guwahati."),
  v("car", "wagonr", "WagonR", 1399, "hatchback", "A tall-bodied hatchback that is easy to get in and out of, handy for family errands and airport runs."),
  v("car", "i10", "i10", 1499, "hatchback", "A neat city hatchback that is comfortable in traffic and easy to manoeuvre in tight lanes."),
  v("car", "tiago", "Tiago", 1599, "hatchback", "A solid-feeling hatchback for daily commutes and relaxed drives around Guwahati."),
  v("car", "swift", "Swift", 1699, "hatchback", "A popular sporty hatchback for city driving and day trips with friends."),
  v("car", "baleno", "Baleno", 1799, "hatchback", "A roomier premium hatchback for travellers who want extra comfort on longer drives."),
  v("car", "i20", "i20", 1999, "hatchback", "A premium hatchback with a smart design, a good fit for work visits and weekend outings."),
  v("car", "fronx", "Fronx", 2199, "suv", "A compact crossover that combines easy city driving with a raised, SUV-like stance."),
  v("car", "brezza", "Brezza", 2399, "suv", "A compact SUV for families who want a higher seating position and space for weekend bags."),
  v("car", "nexon", "Nexon", 1399, "suv", "A compact SUV with a bold shape, suited to both city use and highway drives."),
  v("car", "venue", "Venue", 1399, "suv", "A compact SUV that is easy to handle in town while still offering an elevated view of the road."),
  v("car", "creta", "Creta", 1399, "suv", "A mid-size SUV for comfortable family travel and longer journeys from Guwahati."),
  v("car", "scorpio", "Scorpio", 3499, "suv", "A large, rugged SUV for group travel and routes where you want a commanding driving position."),
  v("car", "scorpio-n", "Scorpio N", 3999, "suv", "A large SUV for group road trips and longer drives across Assam and neighbouring states."),
  v("car", "innova", "Innova", 3999, "muv", "A spacious MUV often chosen for family functions, group tours and airport transfers with luggage."),
  v("car", "thar", "Thar", 3999, "offroad", "An off-road styled SUV for travellers who want their drive to be part of the trip."),
];

const featured = new Set(["activa", "hunter", "himalayan-450", "swift", "creta", "thar"]);

export const SEED_VEHICLES = seeds.map((s) => ({
  ...s,
  featured: featured.has(s.slug),
  available: true,
  imageUrl: null as string | null,
}));
