import type { Metadata } from "next";
import { Figtree, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyContactBar from "@/components/StickyContactBar";
import { CONTACT_INFO } from "@/data/config";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(CONTACT_INFO.siteUrlPlaceholder),
  title: {
    default: "Usha Solar Solutions | Solar Panels, Inverters & Wholesale Vendor",
    template: "%s | Usha Solar Solutions",
  },
  description:
    "Solar panels, inverters, batteries, mounting structures and accessories for homes, shops, farms and local retailers. Enquire by phone or WhatsApp: +91 9807821688.",
  keywords: [
    "Usha Solar Solutions",
    "solar panels India",
    "solar equipment vendor",
    "solar wholesale supplier",
    "solar inverter",
    "solar battery",
    "rooftop solar",
    "9807821688",
  ],
  openGraph: {
    title: "Usha Solar Solutions",
    description:
      "Solar panels and equipment for customers and local retailers. Call or WhatsApp +91 9807821688.",
    url: CONTACT_INFO.siteUrlPlaceholder,
    siteName: CONTACT_INFO.vendorName,
    locale: "en_IN",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: CONTACT_INFO.vendorName,
    telephone: CONTACT_INFO.phone,
    sameAs: [CONTACT_INFO.instagramUrl],
    description:
      "Vendor and supplier of solar panels, inverters, batteries, mounting structures, cables and solar lights for customers and local retailers.",
    areaServed: "IN",
  };

  const themeInitScript = `(function(){try{var s=localStorage.getItem('usha-solar-theme');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

  return (
    <html lang="en" suppressHydrationWarning className={`${figtree.variable} ${bricolage.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-sans bg-bg text-fg antialiased selection:bg-sun selection:text-navy">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        <main className="min-h-screen pb-16 md:pb-0">{children}</main>
        <Footer />
        <StickyContactBar />
      </body>
    </html>
  );
}
