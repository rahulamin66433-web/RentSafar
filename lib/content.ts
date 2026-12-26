import { inr } from "./site";
import type { Vehicle } from "./types";

/** Add only genuine reviews, with the customer's permission. The section adapts automatically. */
export const REVIEWS: { name: string; text: string; source?: string }[] = [];

export const homeFaqs = (address: string) => [
  { q: "How do I book a car or bike with Rent Safar?", a: "Send the booking enquiry form or message us on WhatsApp with your vehicle and dates. We check availability and confirm with you directly. An enquiry on its own is not a confirmed booking." },
  { q: "Is the price on the website the final amount?", a: "The website shows the daily rental price and an estimate for your dates. Ask us about any deposit, fuel, kilometre limit, delivery or late-return charges before you confirm." },
  { q: "What do I need to rent a self-drive vehicle?", a: "You need a valid driving licence for the type of vehicle you are renting. Ask us which ID proofs and deposit apply to your booking." },
  { q: "Do you offer monthly or long-term rental in Guwahati?", a: "Yes, we take long-term rentals. Message us with the vehicle and duration and we will share a quote." },
  { q: "Do you rent cars with drivers?", a: "Not yet. Our current service is self-drive cars and bikes; cars with drivers are planned for the future." },
  { q: "Where is Rent Safar located?", a: address },
];

export const vehicleFaqs = (v: Vehicle) => [
  { q: `What is the daily rent for the ${v.name} in Guwahati?`, a: `The ${v.name} is listed at ${inr(v.price)} per day. Ask us about deposit, fuel and any other charges before you confirm.` },
  { q: `Is the ${v.name} available on my dates?`, a: "Availability changes with bookings. Send an enquiry with your dates and we will confirm." },
  { q: `What licence do I need for the ${v.name}?`, a: `A valid driving licence that covers ${v.type === "car" ? "cars (LMV)" : v.style === "scooter" ? "two-wheelers without gear or with gear" : "motorcycles with gear"}. Ask us which other documents we need.` },
];
