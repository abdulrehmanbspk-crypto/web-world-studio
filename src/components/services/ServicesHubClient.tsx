"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import {
  SERVICES_DATA,
  SERVICE_FILTERS,
  type ServiceCategory,
} from "@/data/services";
import { ServiceIcon } from "@/components/ServiceIcon";

type FilterValue = "all" | ServiceCategory;

const EASE_EDITORIAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

function subscribeHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

function getHashSnapshot() {
  return window.location.hash;
}

function getHashServerSnapshot() {
  return "";
}

function hashToFilter(hash: string): FilterValue | null {
  switch (hash.toLowerCase()) {
    case "#fixed":
      return "fixed";
    case "#retainers":
    case "#retainer":
      return "retainer";
    case "#custom":
      return "custom";
    default:
      return null;
  }
}

export function ServicesHubClient() {
  const hash = useSyncExternalStore(
    subscribeHash,
    getHashSnapshot,
    getHashServerSnapshot,
  );
  const [selectedOverride, setSelectedOverride] = useState<{
    hash: string;
    value: FilterValue;
  } | null>(null);

  const activeFilter: FilterValue =
    selectedOverride && selectedOverride.hash === hash
      ? selectedOverride.value
      : (hashToFilter(hash) ?? "all");

  const filteredServices =
    activeFilter === "all"
      ? SERVICES_DATA
      : SERVICES_DATA.filter((service) => service.category === activeFilter);

  const handleSelectFilter = (value: FilterValue, targetHash: string) => {
    setSelectedOverride({ hash: targetHash, value });
    const nextUrl = targetHash
      ? `${window.location.pathname}${targetHash}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  };

  return (
    <>
      {/* 1. Dark Hero (#0A0D14 with subtle radial glow) */}
      <section className="bg-hero-glow border-b border-white/[0.08] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-semibold tracking-widest text-blue-300 uppercase">
              Services &amp; Pricing
            </span>
            <h1 className="display-tight mt-6 text-4xl font-bold text-white sm:text-6xl lg:leading-[1.06]">
              Built to launch, optimize, and scale.
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Transparent scopes for web development, UI/UX, paid advertising, email systems, and international payment setups—tailored for brands targeting the UK and UAE.
            </p>
          </div>

          {/* Filter Pills (Framer Motion layoutId transition) */}
          <div
            role="tablist"
            aria-label="Filter services by engagement model"
            className="mt-10 flex flex-wrap items-center gap-2.5"
          >
            {SERVICE_FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              const count =
                filter.id === "all"
                  ? SERVICES_DATA.length
                  : SERVICES_DATA.filter((s) => s.category === filter.id).length;

              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectFilter(filter.id, filter.hash)}
                  className={`relative inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border-transparent text-white"
                      : "border-white/15 bg-white/[0.03] text-slate-300 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="wws-services-filter-pill"
                      transition={{ duration: 0.28, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 rounded-full bg-[#1E3A8A]"
                    />
                  )}
                  <span className="relative z-10">{filter.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-white/10 text-slate-300"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Interactive Services Grid (#FFFFFF) */}
      <section className="relative bg-white py-20 text-[#111827] lg:py-24">
        {/* Stable anchor targets for smooth hash scrolling */}
        <span id="fixed" className="scroll-mt-24" aria-hidden="true" />
        <span id="retainers" className="scroll-mt-24" aria-hidden="true" />
        <span id="custom" className="scroll-mt-24" aria-hidden="true" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-widest text-[#1E3A8A] uppercase">
                {activeFilter === "all"
                  ? "All Seven Divisions"
                  : activeFilter === "fixed"
                    ? "Fixed Projects"
                    : activeFilter === "retainer"
                      ? "Monthly Retainers"
                      : "Custom Scopes"}
              </p>
              <h2 className="display-tight mt-2 text-2xl font-bold text-[#111827] sm:text-3xl">
                Showing {filteredServices.length}{" "}
                {filteredServices.length === 1 ? "service" : "services"}
              </h2>
            </div>
            <a
              href="#comparison"
              className="text-sm font-semibold text-[#1E3A8A] transition-colors hover:text-[#2563EB]"
            >
              Jump to comparison table &darr;
            </a>
          </div>

          <motion.div
            layout
            className="mt-10 grid gap-8 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.article
                  layout
                  key={service.slug}
                  id={service.slug}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                  className="scroll-mt-24 flex h-full flex-col justify-between rounded-3xl border border-[#E5E7EB] bg-white p-7 transition-shadow duration-300 hover:border-[#1E3A8A]/40 hover:shadow-xl hover:shadow-slate-900/[0.05] sm:p-8"
                >
                  <div>
                    {/* Header Row */}
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E7EB] pb-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A8A] text-white">
                          <ServiceIcon name={service.icon} className="h-5 w-5" />
                        </div>
                        <div>
                          <span className="inline-flex items-center rounded-full bg-[#F3F4F6] px-3 py-0.5 text-[11px] font-semibold tracking-wide text-[#1E3A8A] uppercase">
                            {service.categoryLabel}
                          </span>
                          <h3 className="display-tight mt-2 text-2xl font-bold text-[#111827]">
                            {service.title}
                          </h3>
                        </div>
                      </div>

                      <div className="text-left sm:text-right">
                        <p className="display-tight text-2xl font-bold text-[#1E3A8A]">
                          {service.priceDisplay}
                        </p>
                        <p className="text-xs font-medium text-[#4B5563]">
                          {service.billingNote}
                        </p>
                      </div>
                    </div>

                    {/* Summary */}
                    <p className="mt-6 text-sm leading-relaxed text-[#4B5563] sm:text-[15px]">
                      {service.summary}
                    </p>

                    {/* Timeline Chip */}
                    <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-3 py-1 text-xs font-medium text-[#1F2937]">
                      <Clock className="h-3.5 w-3.5 text-[#1E3A8A]" aria-hidden="true" />
                      <span>{service.timeline}</span>
                    </div>

                    {/* 4 Key Deliverables */}
                    <ul className="mt-6 space-y-2.5">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#1F2937]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#1E3A8A]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Dual Actions */}
                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#E5E7EB] pt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] transition hover:border-[#1E3A8A]/50 hover:bg-[#F3F4F6]"
                    >
                      View Details
                    </Link>
                    <Link
                      href={`/quote?service=${service.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                    >
                      Request Quote
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </>
  );
}
