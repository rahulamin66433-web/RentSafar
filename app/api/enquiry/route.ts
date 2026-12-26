import { rentalDays, validateBooking, type BookingInput } from "@/lib/booking";
import { getVehicles } from "@/lib/data";
import { isSupabaseConfigured, sb } from "@/lib/supabase";

export async function POST(req: Request) {
  if (!isSupabaseConfigured) return new Response(null, { status: 204 });
  const raw = await req.text();
  if (raw.length > 2000) return new Response(null, { status: 413 });
  let body: Record<string, unknown>;
  try { body = JSON.parse(raw) ?? {}; } catch { return new Response(null, { status: 400 }); }
  if (body.website) return new Response(null, { status: 204 }); // bot filled the honeypot

  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  const input: BookingInput = { name: str("name"), phone: str("phone"), vehicle: str("vehicle"), pickup: str("pickup"), dropoff: str("dropoff"), location: str("location") };
  const errors = validateBooking(input);
  const vehicle = (await getVehicles()).find((v) => v.slug === input.vehicle && v.available);
  if (Object.keys(errors).length || !vehicle) return Response.json({ errors }, { status: 422 });

  try {
    await sb("/rest/v1/enquiries", {
      method: "POST",
      headers: { Prefer: "return=minimal" },
      body: JSON.stringify({
        name: input.name, phone: input.phone, vehicle: vehicle.name, pickup_date: input.pickup,
        return_date: input.dropoff, pickup_location: input.location,
        estimate: rentalDays(input.pickup, input.dropoff) * vehicle.price,
      }),
    });
  } catch (e) {
    console.error("Could not save enquiry", e);
    return new Response(null, { status: 502 });
  }
  return new Response(null, { status: 201 });
}
