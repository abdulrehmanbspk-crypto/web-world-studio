"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Play, X } from "lucide-react";
import { MEDIA } from "@/data/media";
import { BRAND } from "@/data/studio";

/**
 * Hero combines the live global CodeBackground (clean & unobstructed behind copy/margins)
 * with a crisp, 100%-vivid front cinema video showcase (isolated so video never muddies).
 */
export function HeroSection() {
  const [showreelOpen, setShowreelOpen] = useState(false);

  useEffect(() => {
    if (!showreelOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowreelOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [showreelOpen]);

  return (
    <>
      <section className="relative min-h-[100svh] w-full bg-transparent pt-28 sm:pt-36 pb-14 sm:pb-20 flex flex-col justify-between gap-10 sm:gap-12">
        {/* Top Editorial Hero Copy — floats cleanly over GlobalCodeBackground */}
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-6 sm:space-y-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="micro-label inline-flex items-center gap-2.5"
          >
            <span className="h-1.5 w-1.5 rotate-45 bg-[var(--accent)] shrink-0" />
            <span>Web World Studio — {BRAND.statusBadge}</span>
          </motion.p>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 font-display font-bold text-white tracking-[-0.038em] leading-[0.96]"
              style={{ fontSize: "clamp(2.45rem, 6.4vw, 6rem)" }}
            >
              Transforming brands for the digital economy.
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 space-y-5"
            >
              <p className="text-sm sm:text-base text-[#EAE8E4]/90 leading-relaxed">
                {BRAND.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-6 py-3 text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-white px-5 py-3 text-xs sm:text-sm font-medium text-white transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Reel</span>
                </button>
              </div>

              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#9E988F]">
                100% Ownership • PKR / USD Pricing • 24/7 EST / GMT / GST / PKT
              </p>
            </motion.div>
          </div>
        </div>

        {/* Big Video Showcase #1 — 100% crisp, vivid front cinema reel stage */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-[1440px] px-4 sm:px-8 lg:px-12"
        >
          <div className="relative isolate rounded-lg sm:rounded-xl overflow-hidden border border-white/15 bg-black aspect-[16/10] sm:aspect-[21/9] shadow-2xl on-dark-media group">
            <video
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={MEDIA.hero.image}
              className="w-full h-full object-cover opacity-95 transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              aria-hidden="true"
            >
              <source src={MEDIA.hero.video} type="video/mp4" />
            </video>

            {/* Crisp bottom strip only — center of the cinema video stays 100% vivid */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-7 flex items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80">
                  Featured Reel • 2026
                </p>
                <p className="font-display font-semibold text-sm sm:text-xl text-white">
                  Web Engineering, E-Commerce &amp; Performance Media
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#191715] hover:bg-[#EAE8E4] px-4 sm:px-5 py-2 sm:py-2.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span className="hidden sm:inline">Play Full Reel</span>
                  <span className="sm:hidden">Play</span>
                </button>
                <a
                  href="#positioning"
                  aria-label="Scroll down"
                  className="hidden sm:flex w-9 h-9 rounded-full border border-white/35 bg-black/40 backdrop-blur-sm hover:border-white items-center justify-center text-white transition-colors"
                >
                  <ArrowDown className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Fullscreen Studio Reel Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Web World Studio Reel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 on-dark-media"
            onClick={() => setShowreelOpen(false)}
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
                  Web World Studio — Studio Reel
                </span>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  className="p-2 rounded-full border border-white/25 hover:border-white text-white transition-colors cursor-pointer"
                  aria-label="Close showreel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="relative aspect-video bg-black">
                <video
                  src={MEDIA.showreel.video}
                  poster={MEDIA.showreel.image}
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
