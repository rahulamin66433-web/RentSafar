import ListingPage from "@/components/ListingPage";
import { getVehicles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { inr } from "@/lib/site";

export async function generateMetadata() {
  const from = inr(Math.min(...(await getVehicles()).filter((v) => v.type === "bike").map((v) => v.price)));
  return pageMeta(
  `Bike Rental in Guwahati from ${from}/day | Scooty & Motorcycle – Rent Safar`,
  "Rent a bike in Guwahati: Activa, Fascino, Ntorq, Hunter, Scram and Himalayan 450 for self-drive hire. Daily prices and WhatsApp enquiry.",
  "/bikes",
  );
}

export default function Bikes() {
  return (
    <ListingPage
      type="bike"
      crumbs={[{ name: "Home", path: "/" }, { name: "Bike rental", path: "/bikes" }]}
      title="Self Drive Bike Rental in Guwahati"
      intro="Affordable scooter and motorcycle rental in Guwahati. Prices are per day."
      faqs={[
        { q: "Is a helmet provided with the bike?", a: "Ask us when you enquire. A helmet is compulsory when riding in Assam, for your safety and by law." },
        { q: "Can I take a rental bike on a hill trip?", a: "Tell us your destination before booking. Some routes and states have their own rules, and we will confirm what is allowed." },
      ]}
    >
      <h2>Scooter or motorcycle?</h2>
      <p>An Activa, Fascino or Ntorq is the practical choice for getting around the city. The Hunter, Scram and Himalayan are geared motorcycles for riders who want more road presence.</p>
      <h3>Planning a ride from Guwahati</h3>
      <p>Before a long ride, check the weather, carry your licence and ID, and confirm with us that your route is permitted. Hill states may require their own permits.</p>
    </ListingPage>
  );
}
