import Link from "next/link";
import { ArrowUpRight, Globe } from "lucide-react";
import { OPERATING_COUNTRIES, SERVICE_DIVISIONS } from "@/data/agency";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#DADCE0] bg-[#F8F9FA]">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#202124]"
            >
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[#DADCE0] bg-white text-xs font-extrabold text-[#1A73E8]"
                aria-hidden="true"
              >
                W
              </span>
              <span className="font-display">
                Web World <span className="text-[#1A73E8]">Studio</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#5F6368]">
              Enterprise software house and performance media agency across 12 specialized divisions—delivering paid ads, full-stack coding, Shopify, AI automation, and China sourcing at 25% below market rates.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-3.5 py-1.5 text-xs font-medium text-[#5F6368]">
              <Globe className="h-3.5 w-3.5 text-[#1A73E8]" strokeWidth={1.5} aria-hidden="true" />
              <span>{OPERATING_COUNTRIES.join(" • ")}</span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6368]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="text-[#202124] transition hover:text-[#1A73E8]">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-[#202124] transition hover:text-[#1A73E8]">
                  Services (12 Divisions)
                </Link>
              </li>
              <li>
                <Link href="/work" className="text-[#202124] transition hover:text-[#1A73E8]">
                  Case Studies (CS-01–CS-04)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-[#202124] transition hover:text-[#1A73E8]">
                  Pricing (25% Below Market)
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-[#202124] transition hover:text-[#1A73E8]">
                  About &amp; Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6368]">
              Top Divisions (01–06)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_DIVISIONS.slice(0, 6).map((division) => (
                <li key={division.id}>
                  <Link
                    href={`/services?category=${division.id}`}
                    className="text-[#202124] transition hover:text-[#1A73E8]"
                  >
                    {division.number}. {division.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5F6368]">
              Divisions (07–12)
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICE_DIVISIONS.slice(6, 12).map((division) => (
                <li key={division.id}>
                  <Link
                    href={`/services?category=${division.id}`}
                    className="text-[#202124] transition hover:text-[#1A73E8]"
                  >
                    {division.number}. {division.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/about#contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A73E8] hover:underline"
            >
              Book Strategy Call
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#DADCE0] pt-6 text-xs text-[#5F6368] sm:flex-row sm:items-center">
          <p>© {year} Web World Studio. All rights reserved.</p>
          <p>6-Partner Software House &amp; Media Agency • 25% Below Market</p>
        </div>
      </div>
    </footer>
  );
}
