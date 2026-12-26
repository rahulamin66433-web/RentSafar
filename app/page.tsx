import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { ArrowRight, BadgeIndianRupee, Bike, CalendarCheck, Car, CircleCheck, Headset, IndianRupee, MapPin, MessageCircle, Phone, Route, Search, ShieldCheck } from "lucide-react";
import BookingForm from "@/components/BookingForm";
import ContactForm from "@/components/ContactForm";
import QuickSearch from "@/components/QuickSearch";
import { FaqList, JsonLd, SectionHeading } from "@/components/ui";
import { VehicleGrid } from "@/components/VehicleCard";
import { homeFaqs, REVIEWS } from "@/lib/content";
import { getSettings, getVehicles } from "@/lib/data";
import { faqSchema, pageMeta } from "@/lib/seo";
import { inr, telHref, vehiclePath, waHref } from "@/lib/site";

export const metadata = pageMeta(
  "Car & Bike Rental in Guwahati | Self Drive – Rent Safar",
  "Affordable self-drive car and bike rental in Guwahati. Daily and long-term hire from Boragaon. See prices and send your enquiry on WhatsApp.",
  "/",
);

const reasons = [
  [BadgeIndianRupee, "Clear daily prices", "Every vehicle shows its daily rent up front, with an estimate for your dates."],
  [Car, "Cars and bikes in one place", "From scooters and motorcycles to hatchbacks, SUVs and MUVs."],
  [Route, "Daily or long-term", "Take a vehicle for a day, or ask for a quote for weeks and months."],
  [MessageCircle, "Simple WhatsApp booking", "Talk to us directly. No app download or account needed."],
] as const;

const steps = [
  [Search, "Choose your ride", "Browse cars and bikes and pick your dates."],
  [MessageCircle, "Send the enquiry", "The form writes your WhatsApp message. Press send."],
  [CircleCheck, "Get confirmation", "We check availability and confirm price, deposit and documents."],
  [CalendarCheck, "Pick up and drive", "Collect the vehicle as agreed and start your journey."],
] as const;

export default async function Home() {
  const [vehicles, s] = await Promise.all([getVehicles(), getSettings()]);
  const cars = vehicles.filter((v) => v.type === "car");
  const bikes = vehicles.filter((v) => v.type === "bike");
  const pick = (list: typeof vehicles, slugs: string[]) => {
    const chosen = list.filter((v) => slugs.includes(v.slug) && v.available);
    return chosen.length === 4 ? chosen : list.filter((v) => v.available).slice(0, 4);
  };
  const popularCars = pick(cars, ["swift", "brezza", "creta", "thar"]);
  const popularBikes = pick(bikes, ["activa", "ntorq", "hunter", "himalayan-450"]);
  const heroPhoto = ["hero.avif", "hero.webp", "hero.jpg"].find((f) => existsSync(path.join(process.cwd(), "public", f)));
  const map = `https://www.google.com/maps?q=${encodeURIComponent(s.mapQuery)}&output=embed`;

  return (
    <>
      <section className="relative overflow-clip bg-gradient-to-b from-[#e8f1fb] to-white">
        <div className="relative lg:min-h-[30rem]">
          {heroPhoto && (
            <div className="relative aspect-[2/1] overflow-clip lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[60%]">
              <Image src={`/${heroPhoto}`} alt="Blue SUV and black motorcycle on a hill road" fill loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 100vw, 60vw" className="kenburns object-cover object-[15%_bottom]" />
              <div aria-hidden className="absolute inset-y-0 left-0 hidden w-[8%] bg-gradient-to-r from-[#edf4fc] to-transparent lg:block" />
            </div>
          )}
          <div className="wrap relative flex flex-col justify-center py-10 lg:min-h-[30rem] lg:pb-24">
            <div className="lg:max-w-[46%]">
              <p className="slide-in text-sm font-extrabold uppercase tracking-[.12em] text-navy sm:tracking-[.25em]">Your Journey, Your Freedom.</p>
              <span aria-hidden className="slide-in mt-2 block h-1 w-16 rounded bg-brand [animation-delay:.05s]" />
              <h1 className="mt-4 text-[2.6rem] font-extrabold leading-[1.05] tracking-tight text-navy sm:text-6xl lg:text-[3.2rem]">
                <span className="slide-in block [animation-delay:.1s]">Rent Your Ride,</span>
                <span className="slide-in block text-brand [animation-delay:.2s]">Explore Your Way.</span>
              </h1>
              <p className="slide-in mt-4 max-w-md text-lg font-medium text-slate-700 [animation-delay:.25s]">Affordable Self-Drive Car &amp; Bike Rentals in Guwahati. Book your ride and explore.</p>
              <div className="slide-in mt-7 flex flex-wrap gap-3 [animation-delay:.3s]">
                <Link href="/cars" className="btn btn-red rounded-full px-6 py-3.5 text-base"><Car aria-hidden className="size-5" />Explore Cars<ArrowRight aria-hidden className="size-4" /></Link>
                <Link href="/bikes" className="btn btn-white rounded-full px-6 py-3.5 text-base shadow-md"><Bike aria-hidden className="size-5" />Explore Bikes<ArrowRight aria-hidden className="size-4" /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap relative z-10 -mt-6 lg:-mt-12">
        <QuickSearch />
      </div>

      <ul className="wrap reveal grid grid-cols-2 gap-y-6 py-8 lg:grid-cols-4 lg:divide-x lg:divide-slate-300">
        {([[ShieldCheck, "Trusted & Safe Rentals"], [IndianRupee, "Affordable Rates"], [Headset, "Call & WhatsApp Support"], [MapPin, "Guwahati Based"]] as const).map(([Icon, label]) => (
          <li key={label} className="group flex flex-col items-center justify-center gap-2 px-3 text-center font-bold text-navy sm:flex-row sm:text-left">
            <Icon aria-hidden className="size-9 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:scale-110" />{label}
          </li>
        ))}
      </ul>

      <section className="bg-white py-12">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-8">
          {([["Popular Rental Cars", "/cars", popularCars], ["Popular Rental Bikes", "/bikes", popularBikes]] as const).map(([title, href, list]) => (
            <div key={href} className="reveal">
              <div className="flex items-end justify-between gap-3">
                <h2 className="text-2xl font-extrabold text-navy after:mt-2 after:block after:h-1 after:w-16 after:rounded after:bg-brand sm:text-3xl">{title}</h2>
                <Link href={href} aria-label={`View all ${href.slice(1)}`} className="flex shrink-0 items-center gap-1 text-sm font-bold text-brand">View All<ArrowRight aria-hidden className="size-4" /></Link>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {list.map((v) => (
                  <li key={v.slug}>
                    <Link href={vehiclePath(v)} className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl">
                      <span className="relative block aspect-[8/5] overflow-hidden">
                        <Image src={v.image} alt={`${v.name} rental`} fill sizes="(max-width: 640px) 50vw, 160px" className="object-contain transition duration-500 group-hover:scale-110" />
                      </span>
                      <span className="block border-t border-slate-100 p-2 text-center">
                        <span className="block text-sm font-extrabold text-navy">{v.name}</span>
                        <span className="block text-xs font-bold text-brand">{inr(v.price)}/day</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="book" className="wrap grid scroll-mt-20 gap-10 py-16 lg:grid-cols-[2fr_3fr]">
        <div>
          <SectionHeading eyebrow="Book your ride" title="Send your enquiry" text="Search by model, or fill in the form and send your enquiry on WhatsApp." />
          <form action="/vehicles" role="search" className="flex gap-2">
            <input name="q" type="search" aria-label="Search vehicles by model" placeholder="e.g. Activa, Thar" className="input" />
            <button className="btn btn-navy" aria-label="Search"><Search aria-hidden className="size-5" /></button>
          </form>
        </div>
        <BookingForm whatsapp={s.whatsapp} options={vehicles.filter((v) => v.available).map(({ slug, name, type, price }) => ({ slug, name, type, price }))} />
      </section>

      <section id="cars" className="scroll-mt-16 border-t-4 border-navy bg-gradient-to-b from-slate-200 to-mist py-16">
        <div className="wrap">
        <SectionHeading eyebrow="Car collection" title="Car rental in Guwahati" text="All our cars with daily rent. Open a car to see details and enquire." />
        <VehicleGrid vehicles={cars} whatsapp={s.whatsapp} />
        <p className="mt-8 text-center"><Link href="/cars" className="btn btn-outline">Search and sort cars</Link></p>
        </div>
      </section>

      <section id="bikes" className="relative scroll-mt-16 overflow-clip border-t-4 border-brand bg-[#070d19] py-16">
        <div aria-hidden className="tech-grid absolute inset-0" />
        <div aria-hidden className="absolute -left-40 top-0 size-[32rem] rounded-full bg-brand/20 blur-3xl" />
        <div className="wrap relative">
          <SectionHeading dark eyebrow="Bike collection" title="Bike rental in Guwahati" text="Scooters for the city and motorcycles for the road beyond it." />
          <VehicleGrid vehicles={bikes} whatsapp={s.whatsapp} />
          <p className="mt-8 text-center"><Link href="/bikes" className="btn btn-red">Search and sort bikes</Link></p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="wrap">
          <h2 className="mb-10 text-3xl font-extrabold text-navy sm:text-4xl">Why choose Rent Safar?</h2>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map(([Icon, title, text]) => (
              <li key={title} className="card reveal transition-shadow hover:shadow-xl">
                <Icon aria-hidden className="size-8 text-brand" />
                <h3 className="mt-4 font-extrabold text-navy">{title}</h3>
                <p className="mt-2 text-sm text-slate-600">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="wrap scroll-mt-20 py-16">
        <SectionHeading eyebrow="How it works" title="Book in four simple steps" />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, title, text], i) => (
            <li key={title} className="card reveal transition-shadow hover:shadow-xl">
              <span className="flex items-center justify-between"><Icon aria-hidden className="size-7 text-brand" /><span className="text-3xl font-extrabold text-slate-200">{i + 1}</span></span>
              <h3 className="mt-4 font-extrabold text-navy">{title}</h3>
              <p className="mt-2 text-sm text-slate-600">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white py-16">
        <div className="wrap">
          <SectionHeading eyebrow="Reviews" title="Customer reviews" />
          {REVIEWS.length ? (
            <ul className="grid gap-5 md:grid-cols-3">
              {REVIEWS.map((r) => (
                <li key={r.name + r.text} className="card"><p className="text-slate-700">{r.text}</p><p className="mt-4 font-bold text-navy">{r.name}{r.source && <span className="font-normal text-slate-500"> · {r.source}</span>}</p></li>
              ))}
            </ul>
          ) : (
            <div className="card max-w-2xl">
              <p className="text-slate-600">Rented with us? We would love to hear how your trip went. Your feedback helps other travellers in Guwahati.</p>
              <a className="btn btn-navy mt-4" target="_blank" rel="noopener" href={s.googleProfileUrl || waHref(s.whatsapp, "Hi Rent Safar, here is my feedback: ")}>Share your experience</a>
            </div>
          )}
        </div>
      </section>

      <section id="faqs" className="wrap scroll-mt-20 py-16">
        <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
        <FaqList faqs={homeFaqs(s.address)} />
        <JsonLd data={faqSchema(homeFaqs(s.address))} />
      </section>

      <section className="bg-white py-16">
        <div className="wrap">
          <SectionHeading eyebrow="Location" title="Visit us in Boragaon, Guwahati" text={s.address} />
          <iframe title="Map showing Rent Safar's location in Boragaon, Guwahati" src={map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-96 w-full rounded-3xl border border-slate-200" />
          <p className="mt-4"><a className="btn btn-outline" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}`}><MapPin aria-hidden className="size-4" />Open in Google Maps</a></p>
        </div>
      </section>

      <section className="wrap grid gap-10 py-16 lg:grid-cols-2">
        <div>
          <SectionHeading eyebrow="Contact" title="Book on call or WhatsApp" text={s.hours} />
          <div className="flex flex-wrap gap-3">
            <a className="btn btn-navy" href={telHref(s.phone)}><Phone aria-hidden className="size-4" />{s.phone}</a>
            <a className="btn btn-red" target="_blank" rel="noopener" href={waHref(s.whatsapp)}><MessageCircle aria-hidden className="size-4" />WhatsApp us</a>
          </div>
        </div>
        <ContactForm whatsapp={s.whatsapp} />
      </section>
    </>
  );
}
