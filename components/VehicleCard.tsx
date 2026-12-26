import Image from "next/image";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { inr, vehiclePath, waHref } from "@/lib/site";
import { STYLES, type Vehicle } from "@/lib/types";

export default function VehicleCard({ v, whatsapp }: { v: Vehicle; whatsapp: string }) {
  const bike = v.type === "bike";
  return (
    <article className={`reveal group flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1 ${bike
      ? "rounded-3xl border border-white/10 bg-[#111a2e] shadow-lg hover:border-brand hover:shadow-[0_16px_40px_rgba(215,25,45,.25)]"
      : "rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-navy/40 hover:shadow-[0_16px_40px_rgba(11,31,58,.16)]"}`}>
      <div className={`relative aspect-[8/5] ${bike ? "bg-[radial-gradient(circle_at_50%_40%,#ffffff,#c9d1de)]" : "bg-gradient-to-b from-mist to-slate-200"}`}>
        <Image
          src={v.image}
          alt={v.isIllustration ? `Illustration of a ${STYLES[v.style].toLowerCase()} representing the ${v.name}` : `${v.name} available for self-drive rental in Guwahati`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={v.isIllustration ? "object-contain p-4" : "object-cover"}
        />
        {v.isIllustration && (
          <span className="absolute bottom-2 right-3 text-[11px] text-slate-500">Illustration</span>
        )}
        {v.isRepresentative && (
          <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] text-slate-600">Representative photo</span>
        )}
        {!v.available && (
          <span className="absolute left-3 top-3 rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">Currently unavailable</span>
        )}
      </div>
      <div className={`flex flex-1 flex-col p-5 ${bike ? "border-t-4 border-brand" : ""}`}>
        <p className={`text-xs font-bold uppercase tracking-wider ${bike ? "text-red-400" : "text-slate-500"}`}>{STYLES[v.style]}</p>
        <h3 className={`mt-1 text-xl font-extrabold ${bike ? "text-white" : "text-navy"}`}>{v.name}</h3>
        <p className={`mt-2 ${bike ? "text-slate-400" : "text-slate-500"}`}>
          <span className={`text-2xl font-extrabold ${bike ? "text-white" : "text-brand"}`}>{inr(v.price)}</span> / day
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link href={vehiclePath(v)} className={`btn ${bike ? "border-2 border-white/30 text-white hover:bg-white hover:text-navy" : "btn-outline"}`} aria-label={`View details of ${v.name}`}>
            View Details
          </Link>
          <a
            href={waHref(whatsapp, `Hi Rent Safar, I want to enquire about the ${v.name} (${inr(v.price)}/day). Is it available?`)}
            target="_blank"
            rel="noopener"
            className="btn btn-red"
            aria-label={`Book ${v.name} on WhatsApp`}
          >
            <MessageCircle aria-hidden className="size-4" /> WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export function VehicleGrid({ vehicles, whatsapp }: { vehicles: Vehicle[]; whatsapp: string }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {vehicles.map((v) => (
        <VehicleCard key={v.slug} v={v} whatsapp={whatsapp} />
      ))}
    </div>
  );
}
