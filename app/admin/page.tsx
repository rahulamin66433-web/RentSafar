import { DEFAULT_SETTINGS } from "@/lib/site";
import { sb } from "@/lib/supabase";
import { STYLES, type Settings } from "@/lib/types";
import { deleteEnquiry, logout, requireAdmin, saveSettings, saveVehicle, setEnquiryStatus } from "./actions";

export const metadata = { title: "Dashboard | Rent Safar", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Row = { slug: string; name: string; type: string; style: string; price: number; description: string; featured: boolean; available: boolean };
type Enquiry = { id: number; created_at: string; name: string; phone: string; vehicle: string; pickup_date: string; return_date: string; pickup_location: string; estimate: number; status: string };

function VehicleForm({ v }: { v?: Row }) {
  return (
    <form action={saveVehicle} className="grid gap-3 pt-4 sm:grid-cols-2">
      <input type="hidden" name="isNew" value={v ? "0" : "1"} />
      <input type="hidden" name="slug" value={v?.slug ?? ""} />
      <label><span className="label">Name</span><input className="input" name="name" defaultValue={v?.name} required maxLength={60} /></label>
      <label><span className="label">Price per day (₹)</span><input className="input" name="price" type="number" min={1} step={1} defaultValue={v?.price} required /></label>
      <label><span className="label">Category</span><select className="input" name="type" defaultValue={v?.type ?? "car"}><option value="car">Car</option><option value="bike">Bike</option></select></label>
      <label><span className="label">Body style</span><select className="input" name="style" defaultValue={v?.style ?? "hatchback"}>{Object.entries(STYLES).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      <label className="sm:col-span-2"><span className="label">Description</span><textarea className="input" name="description" rows={3} maxLength={600} defaultValue={v?.description} required /></label>
      <label className="sm:col-span-2"><span className="label">Photo (JPG, PNG, WebP or AVIF, up to 3 MB)</span><input className="input" name="image" type="file" accept="image/jpeg,image/png,image/webp,image/avif" /></label>
      <label className="flex gap-2"><input type="checkbox" name="available" defaultChecked={v?.available ?? true} /> Available</label>
      <label className="flex gap-2"><input type="checkbox" name="featured" defaultChecked={v?.featured} /> Show in Popular</label>
      <button className="btn btn-navy sm:col-span-2">{v ? "Save changes" : "Add vehicle"}</button>
    </form>
  );
}

export default async function Admin({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const token = await requireAdmin();
  const { saved, error } = await searchParams;
  const [vehicles, enquiries, settingsRows] = (await Promise.all([
    sb("/rest/v1/vehicles?select=*&order=type.asc,sort_order.asc,name.asc", { token }),
    sb("/rest/v1/enquiries?select=*&order=created_at.desc&limit=100", { token }),
    sb("/rest/v1/settings?select=data&id=eq.1", { token }),
  ])) as [Row[], Enquiry[], { data: Partial<Settings> }[]];
  const s: Settings = { ...DEFAULT_SETTINGS, ...settingsRows[0]?.data };

  return (
    <div className="wrap space-y-10 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-navy">Dashboard</h1>
        <form action={logout}><button className="btn btn-outline">Sign out</button></form>
      </div>
      {saved && <p role="status" className="card">Saved.</p>}
      {error && <p role="alert" className="card error">Could not save. {error === "image" ? "Check the photo type and size." : "Check the fields (a vehicle name must be unique)."}</p>}

      <section>
        <h2 className="mb-4 text-2xl font-extrabold text-navy">Booking enquiries (latest 100)</h2>
        {!enquiries.length && <p className="card">No enquiries yet.</p>}
        <ul className="space-y-3">
          {enquiries.map((e) => (
            <li key={e.id} className="card">
              <p className="font-bold text-navy">{e.name} · <a className="text-brand underline" href={`tel:${e.phone}`}>{e.phone}</a></p>
              <p className="text-sm text-slate-600">{e.vehicle} · {e.pickup_date} to {e.return_date} · {e.pickup_location} · est. ₹{e.estimate.toLocaleString("en-IN")}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <form action={setEnquiryStatus} className="flex gap-2">
                  <input type="hidden" name="id" value={e.id} />
                  <select name="status" aria-label="Status" defaultValue={e.status} className="input py-2">
                    {["new", "contacted", "confirmed", "closed"].map((x) => <option key={x}>{x}</option>)}
                  </select>
                  <button className="btn btn-navy">Update</button>
                </form>
                <form action={deleteEnquiry}><input type="hidden" name="id" value={e.id} /><button className="btn btn-outline">Delete</button></form>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold text-navy">Vehicles</h2>
        <div className="space-y-2">
          <details className="card"><summary className="cursor-pointer font-bold text-brand">+ Add a vehicle</summary><VehicleForm /></details>
          {vehicles.map((v) => (
            <details key={v.slug} className="card">
              <summary className="cursor-pointer font-bold text-navy">{v.name} · ₹{v.price}/day{v.available ? "" : " · unavailable"}</summary>
              <VehicleForm v={v} />
            </details>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-extrabold text-navy">Business information</h2>
        <form action={saveSettings} className="card grid gap-3 sm:grid-cols-2">
          {([["phone", "Phone"], ["whatsapp", "WhatsApp (with country code)"], ["email", "Email (optional)"], ["hours", "Business hours"], ["address", "Address"], ["mapQuery", "Google Maps search text"], ["googleProfileUrl", "Google Business Profile link"]] as const).map(([key, label]) => (
            <label key={key}><span className="label">{label}</span><input className="input" name={key} defaultValue={s[key]} /></label>
          ))}
          <button className="btn btn-navy sm:col-span-2">Save business information</button>
        </form>
      </section>
    </div>
  );
}
