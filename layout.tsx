import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { JsonLd } from "@/components/ui";
import { getSettings, getVehicles } from "@/lib/data";
import { businessSchema } from "@/lib/seo";
import { SITE, telHref, waHref } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// export const metadata: Metadata = {
//   metadataBase: new URL(SITE.url),
//   title: "Rent Safar | Car & Bike Rental in Guwahati",
//   description: "Affordable self-drive car and bike rentals in Guwahati.",
//   verification: {
//     google: "MauKbi0K8dULir4GR9ukjJ5OtbnjyAyysBOgURIIkhs",
//   },
// };

export const viewport: Viewport = { themeColor: "#0b1f3a" };
export const revalidate = 60;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [s, vehicles] = await Promise.all([getSettings(), getVehicles()]);

  return (
    <html lang="en-IN" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Header phone={s.phone} tel={telHref(s.phone)} address={s.address} />
        <main id="main">{children}</main>
        <Footer settings={s} vehicles={vehicles} />
        <FloatingActions
          tel={telHref(s.phone)}
          wa={waHref(s.whatsapp, "Hi Rent Safar, I would like to rent a vehicle in Guwahati.")}
        />
        <JsonLd data={businessSchema(s, vehicles)} />
      </body>
    </html>
  );
}






// import type { Metadata, Viewport } from "next";
// import { Manrope } from "next/font/google";
// import "./globals.css";
// import FloatingActions from "@/components/FloatingActions";
// import Footer from "@/components/Footer";
// import Header from "@/components/Header";
// import { JsonLd } from "@/components/ui";
// import { getSettings, getVehicles } from "@/lib/data";
// import { businessSchema } from "@/lib/seo";
// import { SITE, telHref, waHref } from "@/lib/site";

// const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

// // export const metadata: Metadata = {
// //   metadataBase: new URL(SITE.url),
// //   title: "Rent Safar | Car & Bike Rental in Guwahati",
// //   description: "Affordable self-drive car and bike rentals in Guwahati.",
// //   verification:{google:"
// // <meta name="google-site-verification" content="MauKbi0K8dULir4GR9ukjJ5OtbnjyAyysBOgURIIkhs" />"
// // };

// export const viewport: Viewport = { themeColor: "#0b1f3a" };
// export const revalidate = 60;

// export default async function RootLayout({ children }: { children: React.ReactNode }) {
//   const [s, vehicles] = await Promise.all([getSettings(), getVehicles()]);
//   return (
//     <html lang="en-IN" className={manrope.variable} data-scroll-behavior="smooth">
//       <body>
//         <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
//         <Header phone={s.phone} tel={telHref(s.phone)} address={s.address} />
//         <main id="main">{children}</main>
//         <Footer settings={s} vehicles={vehicles} />
//         <FloatingActions tel={telHref(s.phone)} wa={waHref(s.whatsapp, "Hi Rent Safar, I would like to rent a vehicle in Guwahati.")} />
//         <JsonLd data={businessSchema(s, vehicles)} />
//       </body>
//     </html>
//   );
// }
