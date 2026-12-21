import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-jakarta",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-mono",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://webworldstudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web World Studio | Software House, Shopify & Performance Media Agency",
    template: "%s | Web World Studio",
  },
  description:
    "Google-grade international software house and growth agency operating across US, Canada, Malaysia, Japan, Pakistan, and India—delivering Performance Media Buying, Full-Stack Coding & Shopify, SaaS, AI Automation, and China Sourcing at 25% below market rates.",
  openGraph: {
    type: "website",
    siteName: "Web World Studio",
    title: "Web World Studio | Software House, Shopify & Performance Media Agency",
    description:
      "12 specialized divisions led by Performance Media Buying, Web & Shopify Engineering, SaaS, AI Agents, and China Sourcing at 25% below market rates.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web World Studio | Software House, Shopify & Performance Media Agency",
    description:
      "6-partner international software house and digital growth agency serving US, Canada, Malaysia, Japan, Pakistan, and India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#202124] selection:bg-[#1A73E8] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#1A73E8] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
