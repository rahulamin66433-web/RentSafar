import Link from "next/link";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { SITE, telHref, vehiclePath, waHref } from "@/lib/site";
import type { Settings, Vehicle } from "@/lib/types";
import Logo from "./Logo";

export default function Footer({ settings: s, vehicles }: { settings: Settings; vehicles: Vehicle[] }) {
  const column = (title: string, links: [string, string][]) => (
    <div>
      <h2 className="mb-3 font-bold text-white">{title}</h2>
      <ul className="space-y-2">
        {links.map(([label, href]) => (
          <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
        ))}
      </ul>
    </div>
  );
  const popular = vehicles.filter((v) => v.featured).slice(0, 6);
  return (
    <footer className="bg-navy pb-24 pt-14 text-sm text-slate-300 md:pb-8">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="size-28" />
          <p className="mt-3 font-semibold text-white">{SITE.tagline}</p>
          <p className="mt-2">Self-drive car and bike rental in Guwahati, Assam.</p>
        </div>
        {column("Explore", [["All vehicles", "/vehicles"], ["Car rental", "/cars"], ["Bike rental", "/bikes"], ["Contact", "/contact"], ["Privacy Policy", "/privacy-policy"], ["Terms and Conditions", "/terms-and-conditions"]])}
        {column("Popular rentals", popular.map((v) => [`${v.name} on rent`, vehiclePath(v)]))}
        <address className="space-y-3 not-italic">
          <h2 className="font-bold text-white">{SITE.name}</h2>
          <p className="flex gap-2"><MapPin aria-hidden className="size-4 shrink-0" />{s.address}</p>
          <p><a className="flex gap-2 hover:text-white" href={telHref(s.phone)}><Phone aria-hidden className="size-4" />Call: {s.phone}</a></p>
          <p><a className="flex gap-2 hover:text-white" href={waHref(s.whatsapp)} target="_blank" rel="noopener"><MessageCircle aria-hidden className="size-4" />WhatsApp: +{s.whatsapp.replace(/^91/, "91 ")}</a></p>
          {s.email && <p><a className="hover:text-white" href={`mailto:${s.email}`}>{s.email}</a></p>}
          <p className="flex gap-2"><Clock aria-hidden className="size-4 shrink-0" />{s.hours}</p>
          {s.googleProfileUrl && <p><a className="underline" href={s.googleProfileUrl} target="_blank" rel="noopener">Find us on Google</a></p>}
        </address>
      </div>
      <p className="wrap mt-10 border-t border-white/10 pt-6">
        © {new Date().getFullYear()} {SITE.name}. All rentals are subject to availability and confirmation.
      </p>
    </footer>
  );
}
