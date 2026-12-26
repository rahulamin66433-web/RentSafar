import ListingPage from "@/components/ListingPage";
import { getVehicles } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { inr } from "@/lib/site";

export async function generateMetadata() {
  const from = inr(Math.min(...(await getVehicles()).filter((v) => v.type === "car").map((v) => v.price)));
  return pageMeta(
  `Self Drive Car Rental in Guwahati from ${from}/day | Rent Safar`,
  "Rent a car in Guwahati: hatchbacks, SUVs, Innova and Thar for daily or monthly self-drive hire. See daily prices and enquire on WhatsApp.",
  "/cars",
  );
}

export default function Cars() {
  return (
    <ListingPage
      type="car"
      crumbs={[{ name: "Home", path: "/" }, { name: "Car rental", path: "/cars" }]}
      title="Self Drive Car Rental in Guwahati"
      intro="Affordable car rental in Guwahati, from small hatchbacks to family SUVs. Prices are per day."
      faqs={[
        { q: "Can I rent a car for a month in Guwahati?", a: "Yes. Send us the model and duration on WhatsApp and we will share a monthly or long-term quote." },
        { q: "Can I take the car outside Guwahati or Assam?", a: "Tell us your route before booking. We will confirm whether it is allowed and if any conditions or charges apply." },
      ]}
    >
      <h2>Choosing the right car</h2>
      <p>For solo trips and city errands, a hatchback such as the Alto, WagonR or i10 is easy to park and economical to hire. Families often prefer a compact SUV for luggage and a higher seating position.</p>
      <h3>SUV rental in Guwahati</h3>
      <p>For group travel and longer road trips, look at the Scorpio, Scorpio N, Innova or Thar. Share your passenger count and luggage with us and we will help you choose.</p>
    </ListingPage>
  );
}
