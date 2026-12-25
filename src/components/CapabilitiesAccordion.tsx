"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { CAPABILITY_PILLARS } from "@/data/studio";

export function CapabilitiesAccordion() {
  const [activeId, setActiveId] = useState<string>(CAPABILITY_PILLARS[0].id);
  const activePillar =
    CAPABILITY_PILLARS.find((p) => p.id === activeId) ?? CAPABILITY_PILLARS[0];

  return (
    <section
      id="capabilities"
      className="bg-[#0B0B0D] hairline-t py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="micro-label">Capabilities</p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
            >
              Five core pillars.
              <br />
              Built to compound.
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-6 py-3 text-sm font-semibold transition-colors self-start lg:self-end"
          >
            <span>Explore Launch Prices</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Interactive Horizontal Rows */}
          <div className="lg:col-span-7 hairline-t">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isOpen = pillar.id === activeId;
              return (
                <div
                  key={pillar.id}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  className="hairline-b transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-7 sm:py-8 flex items-start justify-between gap-6 cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-5 sm:gap-7">
                      <span
                        className={`font-mono text-xs tracking-[0.14em] transition-colors shrink-0 ${
                          isOpen
                            ? "text-[#3B82F6]"
                            : "text-[#8E8E93] group-hover:text-white"
                        }`}
                      >
                        {pillar.index} /
                      </span>
                      <div className="space-y-1.5">
                        <h3
                          className={`font-display font-bold text-xl sm:text-3xl tracking-tight transition-colors ${
                            isOpen
                              ? "text-white"
                              : "text-white/70 group-hover:text-white"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#8E8E93]">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "border-[#3B82F6] bg-[#3B82F6] text-white rotate-45"
                          : "border-white/15 text-white/70 group-hover:border-white/40"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-10 sm:pl-14 pr-2 space-y-5">
                          <p className="text-sm sm:text-base text-[#D1D1D6] leading-relaxed max-w-2xl">
                            {pillar.description}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#D1D1D6]/90">
                            {pillar.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap items-center gap-4 pt-2">
                            <Link
                              href={`/services?category=${pillar.targetCategory}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#60A5FA] hover:text-white transition-colors"
                            >
                              <span>View Launch Prices</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href="/capabilities"
                              className="text-xs text-[#8E8E93] hover:text-white transition-colors"
                            >
                              Deep-dive scope →
                            </Link>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Sticky Editorial Preview Media */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 bg-[#111114]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {activePillar.media.video ? (
                    <video
                      key={activePillar.media.video}
                      src={activePillar.media.video}
                      poster={activePillar.media.image}
                      autoPlay
                      muted
                      loop
                      playsInline
                      className="w-full h-full object-cover opacity-80"
                    />
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={activePillar.media.image}
                      alt={activePillar.media.alt}
                      className="w-full h-full object-cover opacity-85"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/20" />
                </motion.div>
              </AnimatePresence>

              {/* Overlay metric strip */}
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#60A5FA]">
                  Pillar {activePillar.index} / 05
                </span>
                <p className="font-display font-bold text-2xl text-white tracking-tight">
                  {activePillar.shortTitle}
                </p>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/15">
                  {activePillar.metrics.map((m) => (
                    <div key={m.label}>
                      <p className="font-display font-bold text-xl text-white">
                        {m.value}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#8E8E93] mt-0.5">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
