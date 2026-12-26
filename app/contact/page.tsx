import { MessageCircle, Phone } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import ContactForm from "@/components/ContactForm";
import { Breadcrumbs } from "@/components/ui";
import { getSettings, getVehicles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { telHref, waHref } from "@/lib/site";

export async function generateMetadata() {
  const s = await getSettings();
  return pageMeta("Contact & Book | Rent Safar, Boragaon, Guwahati", `Call or WhatsApp Rent Safar on ${s.phone}. ${s.address}`, "/contact");
}

export default async function Contact() {
  const [vehicles, s] = await Promise.all([getVehicles(), getSettings()]);
  return (
    <div className="wrap py-8">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />
      <h1 className="mt-5 text-3xl font-extrabold text-navy sm:text-5xl">Contact and book your ride</h1>
      <address className="mt-4 not-italic text-slate-600">{s.address}<br />{s.hours}</address>
      <div className="mt-5 flex flex-wrap gap-3">
        <a className="btn btn-navy" href={telHref(s.phone)}><Phone aria-hidden className="size-4" />{s.phone}</a>
        <a className="btn btn-red" target="_blank" rel="noopener" href={waHref(s.whatsapp)}><MessageCircle aria-hidden className="size-4" />WhatsApp</a>
      </div>
      <div className="grid items-start gap-8 py-10 lg:grid-cols-2">
        <section id="book" className="scroll-mt-20">
          <h2 className="mb-4 text-2xl font-extrabold text-navy">Booking enquiry</h2>
          <BookingForm whatsapp={s.whatsapp} options={vehicles.filter((v) => v.available).map(({ slug, name, type, price }) => ({ slug, name, type, price }))} />
        </section>
        <section>
          <h2 className="mb-4 text-2xl font-extrabold text-navy">General question</h2>
          <ContactForm whatsapp={s.whatsapp} />
          <iframe title="Rent Safar location map" loading="lazy" className="mt-6 h-72 w-full rounded-2xl border border-slate-200" src={`https://www.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&output=embed`} />
        </section>
      </div>
    </div>
  );
}
