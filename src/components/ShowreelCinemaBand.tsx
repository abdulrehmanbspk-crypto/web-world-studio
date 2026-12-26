"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { MEDIA } from "@/data/media";

/**
 * Full-bleed eye-catching secondary cinema showcase band.
 * Isolated on its own opaque stacking layer so video contrast stays 100% rich
 * without fighting the global CodeBackground behind surrounding sections.
 */
export function ShowreelCinemaBand() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const activeReel = MEDIA.cinemaReels[activeIdx] ?? MEDIA.cinemaReels[0];

  useEffect(() => {
    if (!modalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalOpen]);

  return (
    <>
      <section
        aria-label="Studio Cinema Showcase"
        className="relative isolate w-full overflow-hidden bg-black min-h-[62vh] sm:min-h-[76vh] lg:min-h-[82vh] flex flex-col justify-between on-dark-media"
      >
        {/* Crisp 100% vivid looping background video */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeReel.id}
            initial={{ opacity: 0.35, scale: 1.03 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <video
              key={activeReel.video}
              src={activeReel.video}
              poster={activeReel.image}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="w-full h-full object-cover opacity-90"
              aria-hidden="true"
            />
          </motion.div>
        </AnimatePresence>

        {/* Subtle editorial top & bottom legibility scrim only (leaves center bright & vivid) */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/15 to-black/55 pointer-events-none" />

        {/* Top bar */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-10 sm:pt-14 flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent-force">
            <span className="h-1.5 w-1.5 rotate-45 bg-[#D4B06A]" />
            <span>Showreel • {activeReel.index} / 03</span>
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-black/45 backdrop-blur-md hover:bg-white hover:text-[#191715] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors cursor-pointer"
          >
            <Play className="w-3 h-3 fill-current" />
            <span>Expand Reel</span>
          </button>
        </div>

        {/* Bottom monumental statement & reel switcher */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pb-10 sm:pb-14 pt-20 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <p className="text-xs sm:text-sm text-white/80 tracking-[0.02em]">
                {activeReel.caption}
              </p>
              <h2
                className="font-display font-bold tracking-[-0.035em] leading-[0.98] text-white"
                style={{ fontSize: "clamp(2rem, 5.2vw, 4.5rem)" }}
              >
                {activeReel.title}.
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full bg-white text-[#191715] hover:bg-[#EAE8E4] px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.1em] transition-colors shrink-0 self-start lg:self-end"
            >
              <span>Explore Case Studies</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Interactive reel selector tabs (scrollable cleanly on mobile) */}
          <div className="flex items-center gap-3 overflow-x-auto pb-1 border-t border-white/20 pt-5">
            {MEDIA.cinemaReels.map((reel, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`shrink-0 text-left flex items-center gap-2.5 rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-white text-[#191715]"
                      : "border border-white/25 bg-black/40 text-white/85 hover:border-white hover:text-white"
                  }`}
                >
                  <span className="font-mono text-[10px] opacity-75">
                    {reel.index}
                  </span>
                  <span>{reel.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Fullscreen Reel Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeReel.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 on-dark-media"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl rounded-lg overflow-hidden border border-white/20 bg-black"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                  {activeReel.index} — {activeReel.title}
                </span>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-2 rounded-full border border-white/25 hover:border-white text-white transition-colors cursor-pointer"
                  aria-label="Close reel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative aspect-video bg-black">
                <video
                  src={activeReel.video}
                  poster={activeReel.image}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
