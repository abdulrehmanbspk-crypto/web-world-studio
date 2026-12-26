import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { CartProvider } from "@/components/CartContext";
import { CartDrawer } from "@/components/CartDrawer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CONTACT_CONFIG } from "@/config/contact";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Web World Studio — Engineering Digital Success",
    template: "%s | Web World Studio",
  },
  description:
    "A global digital studio uniting high-converting web engineering, Shopify e-commerce, brand UI/UX, AI automation, and performance media buying across Pakistan, Middle East, UK, and USA.",
  metadataBase: new URL(CONTACT_CONFIG.domain),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Web World Studio — Engineering Digital Success",
    description:
      "Web engineering, Shopify commerce systems, and Meta/Google/TikTok performance media buying with transparent PKR / USD Launch prices.",
    url: CONTACT_CONFIG.domain,
    siteName: CONTACT_CONFIG.brandName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web World Studio — Engineering Digital Success",
    description:
      "Full-stack web engineering, Shopify systems, and performance media buying worldwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: CONTACT_CONFIG.brandName,
    url: CONTACT_CONFIG.domain,
    email: CONTACT_CONFIG.email,
    telephone: CONTACT_CONFIG.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT_CONFIG.address.street,
      addressLocality: CONTACT_CONFIG.address.city,
      addressRegion: CONTACT_CONFIG.address.region,
      addressCountry: "PK",
    },
    sameAs: CONTACT_CONFIG.socials.map((s) => s.href),
    areaServed: [
      "Pakistan",
      "United Arab Emirates",
      "Saudi Arabia",
      "Oman",
      "United States",
      "United Kingdom",
      "Germany",
      "China",
      "Canada",
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-black text-[#D1D1D6] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsScripts />
        <CartProvider>
          <Header />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <CartDrawer />
          <FloatingWhatsApp />
        </CartProvider>
      </body>
    </html>
  );
}
