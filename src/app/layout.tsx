import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://webwordstudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Web Word Studio | Engineering Digital Success",
    template: "%s | Web Word Studio",
  },
  description:
    "Full-service digital agency partnering with ambitious brands across the UK and UAE. We design, code, advertise, and configure global payment infrastructure built to scale.",
  openGraph: {
    type: "website",
    siteName: "Web Word Studio",
    title: "Web Word Studio | Engineering Digital Success",
    description:
      "Full-service digital agency across the UK and UAE: Meta Ads, Landing Page Optimization, UI/UX Design, Custom Coding, Media Buying, Email Marketing, and Global Payments.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Word Studio | Engineering Digital Success",
    description:
      "Digital design, custom coding, paid acquisition, and international payment infrastructure for UK & UAE brands.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-[#0A0D14] text-[#111827] selection:bg-[#2563EB] selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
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
