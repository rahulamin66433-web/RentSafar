import { inr } from "./site";

export type BookingInput = {
  name: string;
  phone: string;
  vehicle: string; // slug
  pickup: string; // yyyy-mm-dd
  dropoff: string; // yyyy-mm-dd
  location: string;
};

export type Errors = Partial<Record<keyof BookingInput, string>>;

export const todayIST = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

/** Indian mobile numbers, or an international number written with a leading +. */
export function isValidPhone(raw: string) {
  const s = raw.replace(/[\s()-]/g, "");
  if (/^(\+91|91|0)?[6-9]\d{9}$/.test(s)) return true;
  return /^\+(?!91)\d{8,15}$/.test(s);
}

const isDate = (s: string) =>
  /^\d{4}-\d{2}-\d{2}$/.test(s) &&
  !Number.isNaN(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s;

/** Calendar days between pickup and return; a same-day rental counts as one day. */
export function rentalDays(pickup: string, dropoff: string) {
  if (!isDate(pickup) || !isDate(dropoff) || dropoff < pickup) return 0;
  return Math.max(1, Math.round((Date.parse(dropoff) - Date.parse(pickup)) / 86_400_000));
}

export function validateBooking(b: BookingInput, today = todayIST()): Errors {
  const e: Errors = {};
  if (b.name.trim().length < 2 || b.name.length > 80) e.name = "Enter your name.";
  if (!isValidPhone(b.phone)) e.phone = "Enter a valid 10-digit mobile number.";
  if (!b.vehicle) e.vehicle = "Choose a vehicle.";
  if (!isDate(b.pickup) || b.pickup < today) e.pickup = "Choose today or a later date.";
  if (!isDate(b.dropoff) || (isDate(b.pickup) && b.dropoff < b.pickup))
    e.dropoff = "Return date cannot be before pickup.";
  if (b.location.trim().length < 3 || b.location.length > 160)
    e.location = "Enter your pickup location.";
  return e;
}

const pretty = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
  });

export function bookingMessage(b: BookingInput, vehicleName: string, price: number) {
  const days = rentalDays(b.pickup, b.dropoff);
  return [
    "*Rent Safar – Booking Enquiry*",
    "",
    `Name: ${b.name.trim()}`,
    `Mobile: ${b.phone.trim()}`,
    `Vehicle: ${vehicleName}`,
    `Pickup date: ${pretty(b.pickup)}`,
    `Return date: ${pretty(b.dropoff)}`,
    `Pickup location: ${b.location.trim()}`,
    `Estimated rent: ${inr(days * price)} (${days} day${days > 1 ? "s" : ""} × ${inr(price)})`,
    "",
    "Please check availability and confirm. I understand this enquiry is not a confirmed booking.",
  ].join("\n");
}
