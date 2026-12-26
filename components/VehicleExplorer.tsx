"use client";
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { VehicleGrid } from "./VehicleCard";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export default function VehicleExplorer({ vehicles, whatsapp, showTypes = false }: { vehicles: Vehicle[]; whatsapp: string; showTypes?: boolean }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [sort, setSort] = useState("default");

  // Reads ?q= from the homepage search box without making the page dynamic.
  useEffect(() => setQuery(new URLSearchParams(window.location.search).get("q") ?? ""), []);

  const shown = vehicles
    .filter((v) => type === "all" || v.type === type)
    .filter((v) => norm(v.name).includes(norm(query)))
    .sort((a, b) => (sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : 0));

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search vehicles</span>
          <Search aria-hidden className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by model, e.g. Swift" className="input pl-10" />
        </label>
        {showTypes && (
          <select aria-label="Category" value={type} onChange={(e) => setType(e.target.value)} className="input sm:w-44">
            <option value="all">Cars and bikes</option>
            <option value="car">Cars</option>
            <option value="bike">Bikes</option>
          </select>
        )}
        <select aria-label="Sort by price" value={sort} onChange={(e) => setSort(e.target.value)} className="input sm:w-52">
          <option value="default">Sort: Featured order</option>
          <option value="low">Price: Low to high</option>
          <option value="high">Price: High to low</option>
        </select>
      </div>
      <p className="mb-4 text-sm text-slate-500" role="status">{shown.length} vehicle{shown.length === 1 ? "" : "s"}</p>
      {shown.length ? <VehicleGrid vehicles={shown} whatsapp={whatsapp} /> : (
        <p className="rounded-2xl bg-white p-8 text-center text-slate-600">No vehicle matches that search. Try another model, or message us on WhatsApp.</p>
      )}
    </div>
  );
}
