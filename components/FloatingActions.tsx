"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CalendarCheck, Car, MessageCircle, Phone, X } from "lucide-react";

export default function FloatingActions({ wa, tel }: { wa: string; tel: string }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const admin = path.startsWith("/admin");

  // One small card per visit. It never covers the page, and never interrupts someone filling in a form.
  useEffect(() => {
    if (admin || path === "/contact") return;
    const timer = setTimeout(() => {
      try {
        if (sessionStorage.getItem("rs_popup")) return;
        if (document.activeElement?.closest("form")) return;
        sessionStorage.setItem("rs_popup", "1");
      } catch {}
      setOpen(true);
    }, 8000);
    return () => clearTimeout(timer);
  }, [admin, path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (admin) return null;
  const item = "flex flex-col items-center gap-1 py-2.5 text-xs font-bold";
  return (
    <>
      {open && (
        <aside aria-label="Contact Rent Safar" className="rise fixed inset-x-3 bottom-20 z-50 overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 md:inset-x-auto md:bottom-44 md:right-6 md:w-80">
          <div className="flex items-start justify-between gap-3 bg-navy p-4 text-white">
            <div>
              <p className="font-extrabold">Need a car or bike?</p>
              <p className="text-sm text-slate-300">Ask us about availability for your dates.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close" className="rounded-lg p-1 hover:bg-white/10"><X className="size-5" /></button>
          </div>
          <div className="grid grid-cols-2 gap-2 p-3">
            <a href={tel} className="btn btn-navy py-3"><Phone aria-hidden className="size-4" />Call now</a>
            <a href={wa} target="_blank" rel="noopener" className="btn bg-[#128c4a] py-3 text-white"><MessageCircle aria-hidden className="size-4" />WhatsApp</a>
          </div>
        </aside>
      )}
      <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex">
        <a href={tel} className="grid size-14 place-items-center rounded-full bg-navy text-white shadow-xl ring-2 ring-white transition hover:scale-110" aria-label="Call us"><Phone aria-hidden className="size-6" /></a>
        <a href={wa} target="_blank" rel="noopener" className="grid size-14 place-items-center rounded-full bg-[#128c4a] text-white shadow-xl ring-2 ring-white transition hover:scale-110 pulse" aria-label="WhatsApp us"><MessageCircle aria-hidden className="size-7" /></a>
      </div>
      <nav aria-label="Quick booking" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(11,31,58,.08)] md:hidden">
        <a href={tel} className={`${item} text-navy`}><Phone aria-hidden className="size-5" />Call</a>
        <Link href="/vehicles" className={`${item} text-navy`}><Car aria-hidden className="size-5" />Vehicles</Link>
        <Link href="/contact#book" className={`${item} text-brand`}><CalendarCheck aria-hidden className="size-5" />Book</Link>
        <a href={wa} target="_blank" rel="noopener" className={`${item} text-[#128c4a]`}><MessageCircle aria-hidden className="size-5" />WhatsApp</a>
      </nav>
    </>
  );
}
