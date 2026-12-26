import ListingPage from "@/components/ListingPage";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "All Self Drive Vehicles in Guwahati | Rent Safar",
  "Search every Rent Safar car, scooter and motorcycle in one place. Filter by category, sort by daily price and enquire on WhatsApp.",
  "/vehicles",
);

export default function Vehicles() {
  return (
    <ListingPage
      crumbs={[{ name: "Home", path: "/" }, { name: "All vehicles", path: "/vehicles" }]}
      title="Self Drive Vehicles in Guwahati"
      intro="Search all cars and bikes, filter by category and sort by price."
    />
  );
}
