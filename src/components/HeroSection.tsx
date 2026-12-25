"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Play, X } from "lucide-react";
import { MEDIA } from "@/data/media";
import { BRAND } from "@/data/studio";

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
      <section className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col justify-end">
        {/* Background looping showreel video + crisp poster fallback */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={MEDIA.hero.image}
            className="w-full h-full object-cover opacity-55 scale-[1.02]"
            aria-hidden="true"
          >
            <source src={MEDIA.hero.video} type="video/mp4" />
          </video>
          {/* Editorial gradient vignettes for effortless legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
          {/* Subtle cobalt studio light wash */}
          <div
            className="absolute inset-0 opacity-30 pointer-events-none"
            style={{
              background:
                "radial-gradient(circle at 78% 28%, rgba(59,130,246,0.28), transparent 45%)",
            }}
          />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-10 sm:pb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-black/50 backdrop-blur-md px-4 py-2"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3B82F6] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3B82F6]" />
            </span>
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/90">
              {BRAND.statusBadge}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-extrabold uppercase text-white tracking-[-0.04em] leading-[0.92] max-w-[14ch]"
            style={{ fontSize: "clamp(3.2rem, 8vw, 7.5rem)" }}
          >
            Engineering
            <br />
            Digital
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#60A5FA]">
              Success.
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 sm:mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-xl space-y-7">
              <p className="text-base sm:text-lg lg:text-[19px] text-[#D1D1D6] leading-relaxed">
                {BRAND.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-7 py-3.5 text-sm font-semibold tracking-[0.01em] transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-black/40 backdrop-blur-md hover:border-[#3B82F6] hover:bg-white/10 text-white px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-white/15 group-hover:bg-[#3B82F6] flex items-center justify-center transition-colors">
                    <Play className="w-3 h-3 fill-white text-white ml-0.5" />
                  </span>
                  <span>Watch Showreel</span>
                </button>

                <Link
                  href="/services"
                  className="text-sm font-medium text-[#D1D1D6] hover:text-[#60A5FA] underline underline-offset-4 decoration-white/25 hover:decoration-[#3B82F6] transition-colors px-2 py-2"
                >
                  Launch Prices (PKR / USD)
                </Link>
              </div>
            </div>

            {/* Bottom Scroll Indicator */}
            <a
              href="#positioning"
              className="group inline-flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#8E8E93] hover:text-white transition-colors self-start lg:self-end"
            >
              <span>Scroll to explore</span>
              <span className="w-9 h-9 rounded-full border border-white/15 group-hover:border-[#3B82F6] flex items-center justify-center transition-colors">
                <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Sleek Showreel Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Web World Studio Showreel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            onClick={() => setShowreelOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl overflow-hidden border border-white/15 bg-[#0B0B0D]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[#3B82F6]" />
                  <span className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                    Web World Studio — 2026 Showreel
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  className="p-2 rounded-full border border-white/15 hover:border-white/40 text-white transition-colors cursor-pointer"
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
