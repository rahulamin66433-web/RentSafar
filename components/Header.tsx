"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";

const links = [
  ["Home", "/"],
  ["Cars", "/cars"],
  ["Bikes", "/bikes"],
  ["How it works", "/#how-it-works"],
  ["FAQs", "/#faqs"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
];

export default function Header({ phone, tel, address }: { phone: string; tel: string; address: string }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <>
    <div className="hidden bg-navy text-[13px] text-white md:block">
      <div className="wrap flex h-10 items-center justify-between gap-6">
        <p className="flex min-w-0 items-center gap-2"><MapPin aria-hidden className="size-4 shrink-0" /><span className="truncate">{address}</span></p>
        <a href={tel} className="flex shrink-0 items-center gap-2 font-semibold"><Phone aria-hidden className="size-4" />{phone}</a>
      </div>
    </div>
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="wrap flex h-[4.5rem] items-center justify-between lg:h-24 gap-4">
        <Link href="/" aria-label="Rent Safar home" onClick={() => setOpen(false)}>
          <Logo className="size-16 transition hover:scale-105 lg:size-[5.5rem]" />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {links.map(([label, href]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
              className="relative py-2 text-[15px] font-bold text-navy after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-brand after:transition-transform hover:text-brand hover:after:scale-x-100 aria-[current=page]:text-brand aria-[current=page]:after:scale-x-100">
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a href={tel} className="btn btn-navy hidden sm:inline-flex">
            <Phone aria-hidden className="size-4" /> {phone}
          </a>
          <button type="button" className="rounded-lg p-2 text-navy lg:hidden" aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-slate-200 bg-white lg:hidden">
          <div className="wrap flex flex-col py-3">
            {links.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="py-3 font-semibold text-navy">
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
    </>
  );
}
