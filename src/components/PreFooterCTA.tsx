"use client";

import { useRef, type MouseEvent } from "react";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { BRAND } from "@/data/studio";

export function PreFooterCTA() {
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 220, damping: 18 });
  const y = useSpring(rawY, { stiffness: 220, damping: 18 });

  function handleMove(e: MouseEvent<HTMLAnchorElement>) {
    if (!buttonRef.current) return;
    const rect = buttonRef.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.18);
    rawY.set(dy * 0.18);
  }

  function handleLeave() {
    rawX.set(0);
    rawY.set(0);
  }

  return (
    <section className="relative overflow-hidden bg-black hairline-t py-28 sm:py-36 lg:py-44">
      {/* Subtle cobalt editorial ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none opacity-45"
        style={{
          background:
            "radial-gradient(circle at 50% 100%, rgba(59,130,246,0.22), transparent 55%)",
        }}
      />
      <div className="absolute inset-0 editorial-grain opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 text-center space-y-10">
        <p className="micro-label text-[#60A5FA]">Start Your Next Sprint</p>

        <h2
          className="font-display font-extrabold uppercase tracking-[-0.04em] leading-[0.94] text-white max-w-5xl mx-auto"
          style={{ fontSize: "clamp(2.8rem, 7.5vw, 6.8rem)" }}
        >
          Ready to scale
          <br />
          what&apos;s next?
        </h2>

        <p className="text-base sm:text-lg text-[#D1D1D6] max-w-xl mx-auto leading-relaxed">
          Book a focused strategy call or assemble your exact Launch Price scope
          in minutes with tailored work guidance.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <motion.div style={{ x, y }}>
            <Link
              ref={buttonRef}
              onMouseMove={handleMove}
              onMouseLeave={handleLeave}
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-8 py-4 text-sm font-bold uppercase tracking-[0.1em] transition-colors"
            >
              <span>Book a Strategy Call</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          <Link
            href="/services#quote-builder"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#3B82F6] bg-white/5 hover:bg-white/10 px-7 py-4 text-sm font-semibold text-white transition-colors"
          >
            Build a Quote &amp; Guidance
          </Link>
        </div>

        <div className="pt-4">
          <a
            href={`mailto:${BRAND.email}`}
            className="inline-flex items-center gap-2 text-sm text-[#8E8E93] hover:text-white transition-colors"
          >
            <Mail className="w-4 h-4 text-[#3B82F6]" />
            <span>{BRAND.email}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
