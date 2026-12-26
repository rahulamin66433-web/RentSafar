import Link from "next/link";
import { Breadcrumbs } from "@/components/ui";
import { getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("About Us | Rent Safar, Guwahati", "Rent Safar is a self-drive car and bike rental agency in Boragaon, Guwahati, for daily and long-term hire.", "/about");

export default async function About() {
  const s = await getSettings();
  return (
    <div className="wrap prose-block py-8">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]} />
      <h1 className="mb-4 mt-5 text-3xl font-extrabold text-navy sm:text-5xl">About Rent Safar</h1>
      <p>Rent Safar is a car and bike rental agency in Guwahati, Assam. Our tagline is simple: Your Journey, Your Freedom.</p>
      <h2>What we offer</h2>
      <p>Self-drive cars and bikes for daily and long-term rental, with daily prices shown on the website. Cars with drivers are planned for the future.</p>
      <h2>Visit us</h2>
      <p>{s.address}</p>
      <p>See our <Link href="/cars">cars</Link> and <Link href="/bikes">bikes</Link>, or <Link href="/contact">contact us</Link>.</p>
    </div>
  );
}
