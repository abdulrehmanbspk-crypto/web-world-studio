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
      className="bg-[#191715] hairline-t py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="micro-label">Capabilities</p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
              style={{ fontSize: "clamp(2.2rem, 4.8vw, 4rem)" }}
            >
              What we do best.
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-6 py-3 text-sm font-semibold transition-colors self-start lg:self-end"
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
                            ? "text-[var(--accent)]"
                            : "text-[#9E988F] group-hover:text-[var(--accent)]"
                        }`}
                      >
                        {pillar.index}
                      </span>
                      <div className="space-y-1.5">
                        <h3
                          className={`font-display font-bold text-xl sm:text-3xl tracking-tight transition-colors ${
                            isOpen
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {pillar.title}
                        </h3>
                        <p className="text-sm text-[#9E988F]">
                          {pillar.summary}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`mt-1 shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
                        isOpen
                          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)] rotate-45"
                          : "border-white/20 text-white/70 group-hover:border-[var(--accent-border)]"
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
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-8 pl-9 sm:pl-12 pr-2 space-y-5">
                          <p className="text-sm sm:text-base text-[#EAE8E4]/85 leading-relaxed max-w-2xl">
                            {pillar.description}
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-[#EAE8E4]/85">
                            {pillar.highlights.map((h) => (
                              <li key={h} className="flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rotate-45 bg-[var(--accent)] mt-1.5 shrink-0" />
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap items-center gap-5 pt-2">
                            <Link
                              href={`/services?category=${pillar.targetCategory}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white underline underline-offset-4 hover:text-[#EAE8E4]"
                            >
                              <span>View Launch Prices</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                            <Link
                              href="/capabilities"
                              className="text-xs text-[#9E988F] hover:text-white transition-colors"
                            >
                              Full capabilities →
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

          {/* Sticky Real Studio Photography / Motion Preview */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="relative aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5] rounded-lg overflow-hidden border border-white/15 bg-[#141311]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePillar.id}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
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
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908] via-[#0A0908]/25 to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 space-y-4 on-dark-media">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent-force">
                  Discipline {activePillar.index}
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
                      <p className="text-[11px] uppercase tracking-[0.12em] text-[#9E988F] mt-0.5">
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
