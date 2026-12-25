"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { SITE_BRAND } from "@/data/agency";
import { ServiceIcon } from "@/components/ServiceIcon";

export function BrandMark() {
  return (
    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-xs font-bold tracking-tight text-white shadow-sm">
      <span className="text-white">W</span>
      <span className="text-[#2563EB]">W</span>
      <span className="text-[#F97316]">S</span>
    </span>
  );
}

const NAV_LINKS = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/insights", label: "Insights" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#0A0D14]/90 backdrop-blur-xl"
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left: Brand Monogram + Name */}
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-white transition-opacity hover:opacity-90"
          onClick={() => {
            setMegaOpen(false);
            setMobileOpen(false);
          }}
        >
          <BrandMark />
          <span className="text-[15px] font-semibold tracking-tight text-white">
            {SITE_BRAND.name}
          </span>
        </Link>

        {/* Center: Desktop Nav with Services Mega-Menu Trigger */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          <div
            className="relative"
            onMouseEnter={() => setMegaOpen(true)}
          >
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors ${
                pathname.startsWith("/services") || megaOpen
                  ? "text-white"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  megaOpen ? "rotate-180 text-[#2563EB]" : ""
                }`}
              />
            </button>
          </div>

          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onMouseEnter={() => setMegaOpen(false)}
                className={`py-2 text-sm font-medium transition-colors ${
                  active ? "text-white" : "text-slate-300 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/quote"
            className="hidden items-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-2 text-sm font-medium text-white transition-all hover:bg-[#2563EB] md:inline-flex"
          >
            Request a Proposal
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-200 transition hover:bg-white/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Services Mega-Menu Dropdown */}
      {megaOpen && (
        <div className="hidden border-t border-white/[0.08] bg-[#0A0D14]/98 shadow-2xl md:block">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 lg:grid-cols-12 lg:px-8">
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 lg:col-span-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
                  UK &amp; UAE Agency Scopes
                </p>
                <h3 className="display-tight mt-2 text-xl font-semibold text-white">
                  Seven specialized divisions, built to scale.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Transparent fixed scopes from $90–$1,200 alongside dedicated Meta Ads, Media Buying, and Email Marketing retainers.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-4">
                <Link
                  href="/services"
                  onClick={() => setMegaOpen(false)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition hover:text-[#2563EB]"
                >
                  All 7 Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/quote"
                  onClick={() => setMegaOpen(false)}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-white/30 hover:text-white"
                >
                  Get a Quote
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">
              {SERVICES_DATA.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  onClick={() => setMegaOpen(false)}
                  className="group flex items-start gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 transition hover:border-[#2563EB]/50 hover:bg-white/[0.05]"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#1E3A8A]/25 text-blue-300 transition group-hover:bg-[#1E3A8A] group-hover:text-white">
                    <ServiceIcon name={service.icon} className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-medium text-white group-hover:text-blue-200">
                        {service.shortTitle}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[11px] font-medium text-slate-300">
                        {service.priceDisplay}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-400">
                      {service.summary}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0A0D14] px-6 py-6 md:hidden">
          <div className="flex flex-col space-y-1">
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
            >
              Services (7 Divisions)
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-200 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-5 border-t border-white/[0.08] pt-5">
            <Link
              href="/quote"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#2563EB]"
            >
              Request a Proposal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
