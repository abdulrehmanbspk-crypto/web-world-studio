"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Quote, ShieldCheck } from "lucide-react";
import { FAQ_ITEMS } from "@/data/studio";
import { AGENCY_TRUST_STANDARDS, TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsFaqSection() {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-black hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-28">
        {/* Authentic Agency Standards + Optional Real Testimonials */}
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label text-[#60A5FA]">Operating Standards</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.6rem)" }}
              >
                Why brands trust
                <br />
                Web World Studio.
              </h2>
            </div>
            <p className="text-sm text-[#8E8E93] max-w-md leading-relaxed">
              No inflated claims or vanity metrics — every engagement runs on
              clear ownership, structured milestones, and round-the-clock
              accountability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {AGENCY_TRUST_STANDARDS.map((item) => (
              <div
                key={item.index}
                className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 flex flex-col justify-between gap-6 hover:border-white/25 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#60A5FA]">
                      {item.index}
                    </span>
                    <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#8E8E93] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Renders real verified testimonials automatically if added to src/data/testimonials.ts */}
          {TESTIMONIALS.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.id}
                  className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <Quote className="w-5 h-5 text-[#3B82F6]" />
                    <blockquote className="text-base text-white leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="pt-4 hairline-t flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-white">{t.author}</p>
                      <p className="text-[#8E8E93]">
                        {t.role}, {t.company}
                      </p>
                    </div>
                    <span className="text-[#8E8E93] uppercase tracking-[0.12em]">
                      {t.market}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Walkthrough CTA */}
          <div className="rounded-2xl border border-white/10 bg-[#0B0B0D] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#D1D1D6]">
              Want to review private campaign dashboards or live case studies?{" "}
              <span className="text-white font-medium">
                Request a walkthrough.
              </span>
            </p>
            <Link
              href="/contact?topic=walkthrough"
              className="group inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Request Walkthrough</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div
          id="faq"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-20 hairline-t"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="micro-label">FAQ</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Clear answers before we kick off.
            </h2>
            <p className="text-sm text-[#8E8E93] leading-relaxed">
              Questions about Launch prices, /cart ordering, /quote proposals,
              payment methods, or ownership? Start here.
            </p>
          </div>

          <div className="lg:col-span-8 hairline-t">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div key={item.id} className="hairline-b">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? "" : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#60A5FA]">
                        {item.category}
                      </span>
                      <h3 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-[#60A5FA] transition-colors">
                        {item.question}
                      </h3>
                    </div>
                    <span className="shrink-0 w-8 h-8 rounded-full border border-white/15 flex items-center justify-center text-white/80 group-hover:border-[#3B82F6] transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5 text-[#3B82F6]" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-10 text-sm text-[#D1D1D6] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
