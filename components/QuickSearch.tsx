"use client";
import { useEffect, useState } from "react";
import { CalendarDays, Car, Search } from "lucide-react";
import { todayIST } from "@/lib/booking";

/** Saves the chosen dates so the enquiry form is already filled in, then opens the vehicle list. */
export default function QuickSearch() {
  const [type, setType] = useState("car");
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [today, setToday] = useState("");
  const [error, setError] = useState("");
  useEffect(() => setToday(todayIST()), []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if ((pickup && pickup < today) || (dropoff && dropoff < (pickup || today))) return setError("Please check your dates. The drop date cannot be before pickup.");
    try { sessionStorage.setItem("rs_dates", JSON.stringify({ pickup, dropoff })); } catch {}
    window.location.assign(`/${type}s`);
  }

  const box = "flex items-center gap-3 rounded-2xl px-4 py-2 lg:rounded-none lg:border-r lg:border-slate-200";
  const control = "w-full bg-transparent py-1 font-bold text-navy";
  return (
    <form onSubmit={submit} noValidate aria-label="Search vehicles" className="slide-in grid gap-2 rounded-3xl bg-white p-3 shadow-[0_18px_50px_rgba(11,31,58,.18)] [animation-delay:.35s] lg:grid-cols-[1fr_1fr_1fr_auto] lg:rounded-full">
      <label className={box}><Car aria-hidden className="size-6 shrink-0 text-navy" />
        <span className="flex-1 text-xs text-slate-500">Select Vehicle
          <select value={type} onChange={(e) => setType(e.target.value)} className={control}><option value="car">Car</option><option value="bike">Bike</option></select>
        </span>
      </label>
      <label className={box}><CalendarDays aria-hidden className="size-6 shrink-0 text-navy" />
        <span className="flex-1 text-xs text-slate-500">Pickup Date
          <input type="date" value={pickup} min={today || undefined} onChange={(e) => { setPickup(e.target.value); setError(""); }} className={control} />
        </span>
      </label>
      <label className={box}><CalendarDays aria-hidden className="size-6 shrink-0 text-navy" />
        <span className="flex-1 text-xs text-slate-500">Drop Date
          <input type="date" value={dropoff} min={pickup || today || undefined} onChange={(e) => { setDropoff(e.target.value); setError(""); }} className={control} />
        </span>
      </label>
      <button className="btn btn-red rounded-full px-10 py-4 text-base"><Search aria-hidden className="size-5" />Search Now</button>
      {error && <p role="alert" className="error px-4 lg:col-span-4">{error}</p>}
    </form>
  );
}
