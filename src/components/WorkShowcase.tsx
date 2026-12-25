"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import { CASE_STUDIES } from "@/data/studio";
import type { CaseStudy } from "@/types/studio";

interface WorkCardProps {
  study: CaseStudy;
  index: number;
  onSelect: (s: CaseStudy) => void;
}

function WorkCard({ study, index, onSelect }: WorkCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  const isWide = study.layout === "wide";

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onClick={() => onSelect(study)}
      className={`group relative text-left overflow-hidden rounded-2xl border border-white/10 bg-[#111114] cursor-pointer focus-visible:outline-[#3B82F6] ${
        isWide
          ? "lg:col-span-8 aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:h-[520px]"
          : "lg:col-span-4 aspect-[4/5] sm:aspect-[4/4] lg:aspect-auto lg:h-[520px]"
      }`}
    >
      {/* Background Photo */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={study.media.image}
        alt={study.media.alt}
        loading="lazy"
        className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out ${
          hovered ? "scale-105" : "scale-100"
        }`}
      />

      {/* Hover-to-play looping video */}
      {study.media.video && (
        <video
          ref={videoRef}
          src={study.media.video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
            hovered ? "opacity-90" : "opacity-0"
          }`}
        />
      )}

      {/* Dark gradient scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-black/25 transition-opacity duration-500 group-hover:via-black/25" />

      {/* Top metadata row */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {study.categories.slice(0, 2).map((cat) => (
              <span
                key={cat}
                className="rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-white/95"
              >
                {cat}
              </span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3B82F6]/40 bg-black/70 backdrop-blur-md px-3 py-1 text-xs font-mono font-medium text-white shrink-0">
            {study.media.video && (
              <Play
                className={`w-2.5 h-2.5 transition-colors ${
                  hovered
                    ? "fill-[#3B82F6] text-[#3B82F6]"
                    : "fill-white/70 text-white/70"
                }`}
              />
            )}
            <span>{study.metric}</span>
          </span>
        </div>

        {/* Bottom title row */}
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#D1D1D6]/80">
              {study.market} • {study.year}
            </p>
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight leading-tight group-hover:text-white">
              {study.title}
            </h3>
            <p className="text-sm text-[#D1D1D6]/85 line-clamp-2 hidden sm:block">
              {study.summary}
            </p>
          </div>

          <span className="shrink-0 w-11 h-11 rounded-full border border-white/25 bg-black/50 backdrop-blur-md group-hover:bg-[#3B82F6] group-hover:border-[#3B82F6] flex items-center justify-center transition-all">
            <ArrowUpRight className="w-5 h-5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </div>
    </motion.button>
  );
}

interface WorkShowcaseProps {
  showHeader?: boolean;
  showFilters?: boolean;
}

export function WorkShowcase({
  showHeader = true,
  showFilters = false,
}: WorkShowcaseProps) {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const filterTags = [
    "All",
    "Performance Ads",
    "Shopify E-Commerce",
    "Custom Web App",
    "UI/UX",
    "AI Automation",
  ];

  const filtered =
    activeFilter === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((cs) =>
          cs.categories.some((c) =>
            c.toLowerCase().includes(activeFilter.split(" ")[0].toLowerCase())
          )
        );

  return (
    <section className="bg-black hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">Selected Work</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
              >
                Proof engineered
                <br className="hidden sm:inline" /> for conversion.
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#3B82F6] hover:bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors self-start sm:self-end"
            >
              <span>View All Work</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        {showFilters && (
          <div className="flex flex-wrap gap-2">
            {filterTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  activeFilter === tag
                    ? "bg-white text-black"
                    : "border border-white/15 bg-[#0B0B0D] text-[#D1D1D6] hover:border-white/40 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Asymmetrical 12-col monks-style editorial grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {filtered.map((study, idx) => (
            <WorkCard
              key={study.id}
              study={study}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal study={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
