import { Breadcrumbs } from "@/components/ui";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { isSupabaseConfigured } from "@/lib/supabase";

export const metadata = pageMeta("Privacy Policy | Rent Safar", "How Rent Safar handles the details you share when you send a rental enquiry.", "/privacy-policy");

export default async function Privacy() {
  const s = await getSettings();
  return (
    <div className="wrap prose-block py-8">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }]} />
      <h1 className="mb-4 mt-5 text-3xl font-extrabold text-navy">Privacy Policy</h1>
      <p>Last updated: 25 December 2026.</p>
      <h2>What we collect</h2>
      <p>When you use our booking form we receive your name, mobile number, chosen vehicle, rental dates and pickup location. The contact form includes your name, number and message.</p>
      <h2>How it is used</h2>
      <p>We use these details to reply to your enquiry, check availability and arrange your rental. We do not sell your personal information.</p>
      <h2>WhatsApp and Google Maps</h2>
      <p>Our forms open WhatsApp with your message prepared; WhatsApp processes it under its own privacy policy. The embedded map is provided by Google, which may set cookies and receive technical data such as your IP address.</p>
      {isSupabaseConfigured && (<><h2>Stored enquiries</h2><p>A copy of each booking enquiry is saved in our management system, which is hosted by Supabase and accessible only to authorised staff.</p></>)}
      <h2>Keeping and deleting your data</h2>
      <p>We keep enquiry details only as long as needed for the rental and our legal obligations. To see, correct or delete your details, contact us on {s.phone} or visit {s.address}</p>
    </div>
  );
}
