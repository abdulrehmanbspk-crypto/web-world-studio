"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowDown, ArrowRight, CheckCircle2, Search, X } from "lucide-react";
import { ArcGallery, type ArcItem } from "@/components/ui/arc-gallery";
import { SERVICE_DIVISIONS, TOTAL_SUB_SERVICES } from "@/data/agency";
import { ServiceIcon } from "@/components/ServiceIcon";

export function ServicesCatalog() {
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category") ?? "all";
  const initialCategory =
    paramCategory === "all" ||
    SERVICE_DIVISIONS.some((d) => d.id === paramCategory)
      ? paramCategory
      : "all";

  const [selection, setSelection] = useState<{
    param: string;
    category: string;
  }>({ param: paramCategory, category: initialCategory });
  const selectedCategory =
    selection.param === paramCategory ? selection.category : initialCategory;
  const setSelectedCategory = (category: string) =>
    setSelection({ param: paramCategory, category });
  const [query, setQuery] = useState("");

  const galleryItems: ArcItem[] = useMemo(
    () =>
      SERVICE_DIVISIONS.filter((d) => Boolean(d.image)).map((division) => ({
        id: division.id,
        image: division.image!,
        title: `${division.number}. ${division.title}`,
        caption: `${division.subServices.length} capabilities — ${division.tagline}`,
        href: `#${division.id}`,
      })),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredDivisions = SERVICE_DIVISIONS.map((division) => {
    const matchesCategory =
      selectedCategory === "all" || division.id === selectedCategory;
    if (!matchesCategory) return null;

    if (!normalizedQuery) return division;

    const titleMatches =
      division.title.toLowerCase().includes(normalizedQuery) ||
      division.tagline.toLowerCase().includes(normalizedQuery);
    const matchingSubServices = division.subServices.filter((sub) =>
      sub.toLowerCase().includes(normalizedQuery)
    );

    if (titleMatches) return division;
    if (matchingSubServices.length > 0) {
      return { ...division, subServices: matchingSubServices };
    }
    return null;
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  function handleSelectFromGallery(item: ArcItem) {
    if (item.id) {
      setSelectedCategory(item.id);
    }
    const target = document.getElementById("all-divisions");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div>
      {/* WebGL ArcGallery Showcase of Top 6 Divisions (Google Light Surface) */}
      <div className="border-b border-[#DADCE0] bg-[#F8F9FA]">
        <ArcGallery
          items={galleryItems}
          curve={1}
          split={0.75}
          parallax={1}
          ratio={1.48}
          accent="#1A73E8"
          ink="rgba(95, 99, 104, 0.96)"
          titleWeight={700}
          captionWeight={400}
          heightClassName="h-[74svh] min-h-[560px] max-h-[800px]"
          onSelect={handleSelectFromGallery}
          cursor={
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#1A73E8] text-xs font-bold text-white shadow-[0_12px_28px_-6px_rgba(26,115,232,0.55)]">
              Explore
            </span>
          }
        >
          <div className="pointer-events-none relative z-10 mx-auto flex max-w-7xl flex-col justify-between px-6 pt-8 md:flex-row md:items-end md:pt-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#1A73E8]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1A73E8]" aria-hidden="true" />
                {SERVICE_DIVISIONS.length} Divisions • {TOTAL_SUB_SERVICES} Tech &amp; Ad Services
              </p>
              <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-[#202124] md:text-5xl">
                Media Buying, Coding &amp; Growth.{" "}
                <span className="text-[#5F6368] pointer-coarse:hidden">
                  Drag or Scroll.
                </span>
                <span className="hidden text-[#5F6368] pointer-coarse:inline">
                  Swipe to Browse.
                </span>
              </h1>
            </div>

            <a
              href="#all-divisions"
              className="pointer-events-auto mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-[#DADCE0] bg-white px-4 py-2 text-xs font-semibold text-[#202124] shadow-2xs transition hover:border-[#1A73E8] hover:text-[#1A73E8] md:mt-0"
            >
              Browse All 12 Divisions
              <ArrowDown className="h-3.5 w-3.5 text-[#1A73E8]" strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </ArcGallery>
      </div>

      {/* Interactive 12-Division Filter & Search Catalog */}
      <div
        id="all-divisions"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 md:py-16"
      >
        <div className="card-google rounded-2xl p-5 md:p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5F6368]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search all ${TOTAL_SUB_SERVICES} services (Meta Ads, Google Ads, TikTok, Next.js, Shopify, SaaS, 1688, AI)...`}
                aria-label="Search all services across 12 divisions"
                className="w-full rounded-full border border-[#DADCE0] bg-[#F8F9FA] py-3 pl-10 pr-10 text-sm text-[#202124] placeholder:text-[#5F6368] focus:border-[#1A73E8] focus:bg-white focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#5F6368] hover:text-[#202124]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 text-xs text-[#5F6368]">
              <span className="rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3.5 py-2 font-mono font-semibold text-[#1A73E8]">
                {filteredDivisions.length} / {SERVICE_DIVISIONS.length} Divisions
              </span>
            </div>
          </div>

          <div
            className="mt-5 flex flex-wrap gap-2 border-t border-[#E8EAED] pt-5"
            role="tablist"
            aria-label="Filter by service division"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                selectedCategory === "all"
                  ? "border-[#1A73E8] bg-[#1A73E8] text-white"
                  : "border-[#DADCE0] bg-[#F8F9FA] text-[#5F6368] hover:border-[#1A73E8] hover:text-[#202124]"
              }`}
            >
              All 12 Divisions ({TOTAL_SUB_SERVICES})
            </button>

            {SERVICE_DIVISIONS.map((division) => {
              const active = selectedCategory === division.id;
              return (
                <button
                  key={division.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(division.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                    active
                      ? "border-[#1A73E8] bg-[#1A73E8] text-white"
                      : "border-[#DADCE0] bg-[#F8F9FA] text-[#5F6368] hover:border-[#1A73E8] hover:text-[#202124]"
                  }`}
                >
                  <span className="font-mono opacity-80">{division.number}</span>
                  <span>{division.shortTitle}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Divisions List */}
        <div className="mt-10 space-y-8">
          {filteredDivisions.length === 0 ? (
            <div className="card-google rounded-2xl p-12 text-center">
              <p className="text-base font-semibold text-[#202124]">
                No service capabilities matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 rounded-full bg-[#1A73E8] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#1557B0]"
              >
                Show All 12 Divisions
              </button>
            </div>
          ) : (
            filteredDivisions.map((division) => (
              <section
                key={division.id}
                id={division.id}
                className="card-google scroll-mt-24 rounded-2xl p-6 md:p-8"
              >
                <div className="flex flex-col justify-between gap-6 border-b border-[#E8EAED] pb-6 md:flex-row md:items-center">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D2E3FC] bg-[#E8F0FE]">
                      <ServiceIcon name={division.icon} className="h-6 w-6 text-[#1A73E8]" />
                    </span>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#1A73E8]">
                          DIVISION {division.number}
                        </span>
                        <span className="rounded-full border border-[#CEEAD6] bg-[#E6F4EA] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#188038]">
                          {division.subServices.length} Capabilities
                        </span>
                      </div>
                      <h2 className="mt-1 text-2xl font-bold text-[#202124]">
                        {division.title}
                      </h2>
                      <p className="mt-1.5 max-w-3xl text-sm text-[#5F6368]">
                        {division.tagline}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/about?service=${encodeURIComponent(division.title)}#contact`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1557B0]"
                  >
                    Request Scope
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {division.subServices.map((sub) => (
                    <Link
                      key={sub}
                      href={`/about?service=${encodeURIComponent(division.title)}&capability=${encodeURIComponent(sub)}#contact`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[#DADCE0] bg-[#F8F9FA] px-4 py-3 text-sm text-[#202124] transition hover:border-[#1A73E8] hover:bg-[#E8F0FE]/40"
                    >
                      <span className="flex items-center gap-2.5">
                        <CheckCircle2
                          className="h-4 w-4 shrink-0 text-[#188038]"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className="font-medium text-[#202124] group-hover:text-[#1A73E8]">
                          {sub}
                        </span>
                      </span>
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-[#1A73E8] opacity-0 transition group-hover:opacity-100"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </Link>
                  ))}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
