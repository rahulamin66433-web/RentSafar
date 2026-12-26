"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { bookingMessage, rentalDays, todayIST, validateBooking, type BookingInput, type Errors } from "@/lib/booking";
import { inr, waHref } from "@/lib/site";
import type { VehicleType } from "@/lib/types";

export type Option = { slug: string; name: string; type: VehicleType; price: number };

export default function BookingForm({ options, whatsapp, initial }: { options: Option[]; whatsapp: string; initial?: string }) {
  const first = options.find((o) => o.slug === initial);
  const [type, setType] = useState<VehicleType>(first?.type ?? "car");
  const [form, setForm] = useState<BookingInput>({ name: "", phone: "", vehicle: first?.slug ?? "", pickup: "", dropoff: "", location: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sentUrl, setSentUrl] = useState("");
  const [today, setToday] = useState("");
  const [website, setWebsite] = useState(""); // spam honeypot
  useEffect(() => {
    const now = todayIST();
    setToday(now);
    try {
      const saved = JSON.parse(sessionStorage.getItem("rs_dates") ?? "{}");
      const pickup = saved.pickup >= now ? String(saved.pickup) : "";
      const dropoff = saved.dropoff >= (pickup || now) ? String(saved.dropoff) : "";
      setForm((f) => ({ ...f, pickup: f.pickup || pickup, dropoff: f.dropoff || dropoff }));
    } catch {}
  }, []);

  const vehicle = options.find((o) => o.slug === form.vehicle);
  const days = rentalDays(form.pickup, form.dropoff);

  const set = (key: keyof BookingInput, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
    setSentUrl("");
  };

  function submit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const found = validateBooking(form);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad || !vehicle) {
      (ev.currentTarget.elements.namedItem(firstBad ?? "vehicle") as HTMLElement | null)?.focus();
      return;
    }
    const url = waHref(whatsapp, bookingMessage(form, vehicle.name, vehicle.price));
    // Saves to the dashboard when it is configured. WhatsApp opens either way.
    fetch("/api/enquiry", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, website }) }).catch(() => {});
    setSentUrl(url);
    window.location.assign(url);
  }

  const field = (key: keyof BookingInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className="block">
      <span className="label">{label}</span>
      <input {...props} name={key} value={form[key]} onChange={(e) => set(key, e.target.value)}
        aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `${key}-error` : undefined} className="input" required />
      {errors[key] && <span id={`${key}-error`} className="error">{errors[key]}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xl sm:grid-cols-2 sm:p-7">
      <fieldset className="sm:col-span-2">
        <legend className="label">Vehicle type</legend>
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-mist p-1">
          {(["car", "bike"] as const).map((t) => (
            <button key={t} type="button" aria-pressed={type === t}
              onClick={() => { setType(t); set("vehicle", ""); }}
              className="rounded-lg py-2.5 font-bold text-slate-600 aria-pressed:bg-navy aria-pressed:text-white">
              {t === "car" ? "Car" : "Bike"}
            </button>
          ))}
        </div>
      </fieldset>
      <label className="block sm:col-span-2">
        <span className="label">Vehicle</span>
        <select name="vehicle" value={form.vehicle} onChange={(e) => set("vehicle", e.target.value)} className="input" required aria-invalid={Boolean(errors.vehicle)}>
          <option value="">Select a {type}</option>
          {options.filter((o) => o.type === type).map((o) => (
            <option key={o.slug} value={o.slug}>{o.name} – {inr(o.price)}/day</option>
          ))}
        </select>
        {errors.vehicle && <span className="error">{errors.vehicle}</span>}
      </label>
      {field("pickup", "Pickup date", { type: "date", min: today || undefined })}
      {field("dropoff", "Return date", { type: "date", min: form.pickup || today || undefined })}
      {field("name", "Your name", { autoComplete: "name", maxLength: 80 })}
      {field("phone", "Mobile number", { type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: 20 })}
      <div className="sm:col-span-2">{field("location", "Pickup location", { maxLength: 160, placeholder: "e.g. Boragaon, airport, railway station" })}</div>
      <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <div className="rounded-xl bg-mist p-4 sm:col-span-2" aria-live="polite">
        {vehicle && days ? (
          <p className="font-semibold text-navy">Estimated rent: <span className="text-2xl font-extrabold text-brand">{inr(days * vehicle.price)}</span> <span className="text-sm text-slate-600">({days} day{days > 1 ? "s" : ""} × {inr(vehicle.price)})</span></p>
        ) : (
          <p className="text-sm text-slate-600">Choose a vehicle and both dates to see your estimate.</p>
        )}
        <p className="mt-1 text-xs text-slate-500">Days are counted by calendar date (same-day = 1 day). Booking is subject to vehicle availability and final confirmation. Other charges or deposit, if any, are confirmed by our team.</p>
      </div>
      <button type="submit" className="btn btn-red py-3.5 text-base sm:col-span-2">
        <MessageCircle aria-hidden className="size-5" /> Send enquiry on WhatsApp
      </button>
      {sentUrl && (
        <p role="status" className="text-sm text-slate-700 sm:col-span-2">
          Your message is ready. Press send in WhatsApp to reach us. Your booking is <strong>not confirmed</strong> until we reply.{" "}
          <a href={sentUrl} target="_blank" rel="noopener" className="font-bold text-brand underline">WhatsApp did not open?</a>
        </p>
      )}
    </form>
  );
}
