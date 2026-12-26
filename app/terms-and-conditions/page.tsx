import { Breadcrumbs } from "@/components/ui";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Terms and Conditions | Rent Safar", "Terms for using the Rent Safar website and sending a car or bike rental enquiry.", "/terms-and-conditions");

export default async function Terms() {
  const s = await getSettings();
  return (
    <div className="wrap prose-block py-8">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Terms and Conditions", path: "/terms-and-conditions" }]} />
      <h1 className="mb-4 mt-5 text-3xl font-extrabold text-navy">Terms and Conditions</h1>
      <p>Last updated: 25 December 2026.</p>
      <h2>Enquiries and bookings</h2>
      <p>Sending a form or WhatsApp message is an enquiry, not a confirmed booking. A booking exists only after Rent Safar confirms the vehicle, dates and charges.</p>
      <h2>Prices</h2>
      <p>Daily prices and website estimates cover the listed daily rent. Any deposit, fuel, distance limit, delivery, late-return or other charges are told to you before you confirm.</p>
      <h2>Renter responsibilities</h2>
      <ul>
        <li>Hold a valid driving licence for the vehicle and carry it while driving.</li>
        <li>Provide the identity documents we ask for.</li>
        <li>Follow traffic laws. Never drive or ride under the influence of alcohol or drugs.</li>
        <li>Wear a helmet on two-wheelers and a seat belt in cars.</li>
        <li>Do not let an unauthorised person use the vehicle.</li>
        <li>Report accidents, damage or breakdowns to us immediately.</li>
      </ul>
      <h2>Damage, fines and cancellation</h2>
      <p>Responsibility for damage and traffic fines, and the cancellation and refund terms, are set out in the rental agreement shared with you before you confirm.</p>
      <h2>Vehicle images</h2>
      <p>Website images and illustrations are for reference. Colour, variant and model year may differ.</p>
      <h2>Contact</h2>
      <p>Call {s.phone} or visit {s.address}</p>
    </div>
  );
}
