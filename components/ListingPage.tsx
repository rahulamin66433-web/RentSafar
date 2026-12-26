import { getSettings, getVehicles } from "@/lib/data";
import type { Crumb, QA } from "@/lib/seo";
import type { VehicleType } from "@/lib/types";
import { Breadcrumbs, FaqList, JsonLd } from "./ui";
import { faqSchema } from "@/lib/seo";
import VehicleExplorer from "./VehicleExplorer";

export default async function ListingPage({ type, crumbs, title, intro, children, faqs }: {
  type?: VehicleType; crumbs: Crumb[]; title: string; intro: string; children?: React.ReactNode; faqs?: QA[];
}) {
  const [all, s] = await Promise.all([getVehicles(), getSettings()]);
  const vehicles = type ? all.filter((v) => v.type === type) : all;
  const bike = type === "bike";
  return (
    <>
      <div className="wrap py-8">
        <Breadcrumbs crumbs={crumbs} />
      </div>
      <div className={bike ? "border-t-4 border-brand bg-[#070d19]" : "border-t-4 border-navy"}>
        <header className={`tech-grid ${bike ? "" : "bg-navy"}`}>
          <div className="wrap py-10">
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-red-400">{bike ? "Bike collection" : type ? "Car collection" : "All vehicles"}</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">{title}</h1>
            <p className="mt-3 max-w-3xl text-slate-300">{intro}</p>
          </div>
        </header>
        <section aria-label="Vehicles" className={`py-10 ${bike ? "[&_[role=status]]:text-slate-400" : "bg-mist"}`}>
          <div className="wrap">
            <h2 className="sr-only">Vehicles and daily prices</h2>
            <VehicleExplorer vehicles={vehicles} whatsapp={s.whatsapp} showTypes={!type} />
          </div>
        </section>
      </div>
      {children && <section className="bg-white py-14"><div className="wrap prose-block">{children}</div></section>}
      {faqs && (
        <section className="wrap py-14">
          <h2 className="mb-6 text-2xl font-extrabold text-navy">Frequently asked questions</h2>
          <FaqList faqs={faqs} />
          <JsonLd data={faqSchema(faqs)} />
        </section>
      )}
    </>
  );
}
