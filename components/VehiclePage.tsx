import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageCircle, Phone } from "lucide-react";
import { getSettings, getVehicles } from "@/lib/data";
import { vehicleFaqs } from "@/lib/content";
import { faqSchema, pageMeta, vehicleSchema } from "@/lib/seo";
import { inr, telHref, vehiclePath, waHref } from "@/lib/site";
import { STYLES, type VehicleType } from "@/lib/types";
import BookingForm from "./BookingForm";
import { Breadcrumbs, FaqList, JsonLd } from "./ui";
import { VehicleGrid } from "./VehicleCard";

const find = async (type: VehicleType, slug: string) =>
  (await getVehicles()).find((v) => v.type === type && v.slug === slug);

export async function vehicleParams(type: VehicleType) {
  return (await getVehicles()).filter((v) => v.type === type).map((v) => ({ slug: v.slug }));
}

export async function vehicleMetadata(type: VehicleType, slug: string) {
  const v = await find(type, slug);
  if (!v) return {};
  return pageMeta(
    `${v.name} on Rent in Guwahati at ${inr(v.price)}/day | Rent Safar`,
    `Rent the ${v.name} self-drive in Guwahati for ${inr(v.price)} per day. Send your dates on WhatsApp to check availability with Rent Safar, Boragaon.`,
    vehiclePath(v),
  );
}

export default async function VehiclePage({ type, slug }: { type: VehicleType; slug: string }) {
  const [all, s, v] = await Promise.all([getVehicles(), getSettings(), find(type, slug)]);
  if (!v) notFound();
  const faqs = vehicleFaqs(v);
  const related = all
    .filter((o) => o.type === type && o.slug !== v.slug && o.available)
    .sort((a, b) => Math.abs(a.price - v.price) - Math.abs(b.price - v.price))
    .slice(0, 3);
  const listName = type === "car" ? "Car rental" : "Bike rental";

  return (
    <>
      <div className="wrap py-8">
        <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: listName, path: `/${type}s` }, { name: v.name, path: vehiclePath(v) }]} />
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <div className="relative aspect-[8/5] overflow-hidden rounded-3xl bg-gradient-to-b from-white to-slate-200">
              <Image src={v.image} fill loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 100vw, 50vw"
                alt={v.isIllustration ? `Illustration of a ${STYLES[v.style].toLowerCase()} representing the ${v.name}` : `${v.name} for self-drive rent in Guwahati`}
                className={v.isIllustration ? "object-contain p-6" : "object-cover"} />
            </div>
            {v.isIllustration && <p className="mt-2 text-xs text-slate-500">Illustration only. Ask us on WhatsApp for photos of the actual vehicle.</p>}
            {v.isRepresentative && <p className="mt-2 text-xs text-slate-500">Representative photo. Colour, variant and model year may differ.</p>}
            <p className="mt-6 text-sm font-bold uppercase tracking-wider text-brand">{STYLES[v.style]}</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-navy sm:text-4xl">{v.name} on Rent in Guwahati</h1>
            <p className="mt-3"><span className="text-3xl font-extrabold text-brand">{inr(v.price)}</span> <span className="text-slate-500">per day</span></p>
            {!v.available && <p className="mt-3 rounded-xl bg-navy p-3 font-semibold text-white">This vehicle is currently unavailable. Message us for alternatives.</p>}
            <h2 className="mt-6 text-xl font-extrabold text-navy">About this rental</h2>
            <p className="mt-2 text-slate-600">{v.description}</p>
            <p className="mt-3 text-slate-600">
              Pickup is arranged from our Boragaon office, opposite Apollo Excelcare Hospital. Confirm the exact model year, variant, deposit and charges with us before booking. See all <Link className="font-semibold text-brand underline" href={`/${type}s`}>{type === "car" ? "self-drive cars" : "bikes and scooters on rent"}</Link>.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-red" target="_blank" rel="noopener" href={waHref(s.whatsapp, `Hi Rent Safar, I want to book the ${v.name} (${inr(v.price)}/day). Is it available?`)}>
                <MessageCircle aria-hidden className="size-4" /> Book on WhatsApp
              </a>
              <a className="btn btn-outline" href={telHref(s.phone)}><Phone aria-hidden className="size-4" /> Call us</a>
            </div>
          </div>
          {v.available && (
            <div id="book" className="scroll-mt-20">
              <h2 className="mb-4 text-2xl font-extrabold text-navy">Rental enquiry</h2>
              <BookingForm whatsapp={s.whatsapp} initial={v.slug}
                options={all.filter((o) => o.available).map(({ slug, name, type, price }) => ({ slug, name, type, price }))} />
            </div>
          )}
        </div>
      </div>
      <section className="wrap py-12">
        <h2 className="mb-6 text-2xl font-extrabold text-navy">{v.name} rental FAQs</h2>
        <FaqList faqs={faqs} />
      </section>
      {related.length > 0 && (
        <section className="wrap pb-16">
          <h2 className="mb-6 text-2xl font-extrabold text-navy">Related {type}s on rent</h2>
          <VehicleGrid vehicles={related} whatsapp={s.whatsapp} />
        </section>
      )}
      <JsonLd data={vehicleSchema(v)} />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
