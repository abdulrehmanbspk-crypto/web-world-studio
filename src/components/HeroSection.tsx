"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Play, X } from "lucide-react";
import { useTheme } from "@/components/ThemeContext";
import { MEDIA } from "@/data/media";
import { BRAND } from "@/data/studio";

export function HeroSection() {
  const [showreelOpen, setShowreelOpen] = useState(false);
  const { theme, hydrated } = useTheme();
  const isLight = hydrated && theme === "light";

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
      <section className="relative min-h-screen w-full overflow-hidden bg-transparent flex flex-col justify-end">
        {/* Front landing page looping studio video blended smoothly over the global CodeBackground */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          aria-hidden="true"
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={MEDIA.hero.image}
            className={`w-full h-full object-cover transition-opacity duration-500 ${
              isLight ? "opacity-[0.14]" : "opacity-[0.36]"
            }`}
          >
            <source src={MEDIA.hero.video} type="video/mp4" />
          </video>
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isLight
                ? "bg-gradient-to-t from-white/80 via-white/25 to-white/45"
                : "bg-gradient-to-t from-[#0A0908]/78 via-[#0A0908]/20 to-[#0A0908]/40"
            }`}
          />
          <div
            className={`absolute inset-0 transition-opacity duration-500 ${
              isLight
                ? "bg-gradient-to-r from-white/75 via-white/25 to-transparent"
                : "bg-gradient-to-r from-[#0A0908]/75 via-[#0A0908]/20 to-transparent"
            }`}
          />
        </div>

        {/* Main Hero Content */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-36 pb-12 sm:pb-16">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="micro-label mb-6"
          >
            Web World Studio — {BRAND.statusBadge}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="font-display font-bold text-white tracking-[-0.035em] leading-[0.95] max-w-[15ch]"
            style={{ fontSize: "clamp(3rem, 7.6vw, 7rem)" }}
          >
            Transforming brands for the digital economy.
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 pt-8 hairline-t flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-xl space-y-7">
              <p className="text-base sm:text-lg text-[#EAE8E4]/90 leading-relaxed">
                {BRAND.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-7 py-3.5 text-sm font-semibold transition-colors"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>

                <button
                  type="button"
                  onClick={() => setShowreelOpen(true)}
                  className="group inline-flex items-center gap-3 rounded-full border border-white/25 hover:border-white text-white px-6 py-3.5 text-sm font-medium transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Watch Studio Reel</span>
                </button>

                <Link
                  href="/services"
                  className="text-sm font-medium text-[#EAE8E4] hover:text-white underline underline-offset-4 decoration-current/30 hover:decoration-current transition-colors px-2 py-2"
                >
                  View Services &amp; Launch Prices
                </Link>
              </div>
            </div>

            <a
              href="#positioning"
              className="group inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.16em] text-[#9E988F] hover:text-white transition-colors self-start lg:self-end"
            >
              <span>Scroll</span>
              <span className="w-9 h-9 rounded-full border border-white/20 group-hover:border-white flex items-center justify-center transition-colors">
                <ArrowDown className="w-3.5 h-3.5" />
              </span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Studio Reel Modal */}
      <AnimatePresence>
        {showreelOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Web World Studio Reel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 on-dark-media"
            onClick={() => setShowreelOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-lg overflow-hidden border border-white/15 bg-[#141311]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/15">
                <span className="text-xs font-medium uppercase tracking-[0.16em] text-white">
                  Web World Studio — Studio Reel
                </span>
                <button
                  type="button"
                  onClick={() => setShowreelOpen(false)}
                  className="p-2 rounded-full border border-white/20 hover:border-white text-white transition-colors cursor-pointer"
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
