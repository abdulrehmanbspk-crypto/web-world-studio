"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, Quote } from "lucide-react";
import { FAQ_ITEMS } from "@/data/studio";
import { AGENCY_TRUST_STANDARDS, TESTIMONIALS } from "@/data/testimonials";

export function TestimonialsFaqSection() {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-[#191715] hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-24">
        {/* Why Brands Trust Web World Studio */}
        <div className="space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">Agency Standards</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.6rem)" }}
              >
                Why brands trust Web World Studio.
              </h2>
            </div>
            <p className="text-sm text-[#9E988F] max-w-md leading-relaxed">
              Every engagement runs on clear ownership, milestone delivery, and
              accountability from Wah Cantt to global markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pt-8 hairline-t">
            {AGENCY_TRUST_STANDARDS.map((item) => (
              <div key={item.index} className="space-y-3.5">
                <span className="font-mono text-xs text-[var(--accent)]">
                  {item.index}
                </span>
                <h3 className="font-display font-bold text-xl text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-[#EAE8E4]/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {TESTIMONIALS.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
              {TESTIMONIALS.map((t) => (
                <figure
                  key={t.id}
                  className="border border-white/15 bg-[#141311] p-7 flex flex-col justify-between gap-6 rounded-lg"
                >
                  <div className="space-y-4">
                    <Quote className="w-5 h-5 text-[#EAE8E4]" />
                    <blockquote className="text-base text-white leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </blockquote>
                  </div>
                  <figcaption className="pt-4 hairline-t flex items-center justify-between gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-white">{t.author}</p>
                      <p className="text-[#9E988F]">
                        {t.role}, {t.company}
                      </p>
                    </div>
                    <span className="text-[#9E988F] uppercase tracking-[0.12em]">
                      {t.market}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {/* Walkthrough CTA */}
          <div className="hairline-t hairline-b py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-[#EAE8E4]">
              Want to review private campaign dashboards or live case studies?{" "}
              <span className="text-white font-semibold">
                Request a walkthrough.
              </span>
            </p>
            <Link
              href="/contact?topic=walkthrough"
              className="group inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors shrink-0 self-start sm:self-auto"
            >
              <span>Request Walkthrough</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div
          id="faq"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-4"
        >
          <div className="lg:col-span-4 space-y-3">
            <p className="micro-label">FAQ</p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight leading-tight">
              Clear answers before we kick off.
            </h2>
            <p className="text-sm text-[#9E988F] leading-relaxed">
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
                      <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#9E988F]">
                        {item.category}
                      </span>
                      <h3 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-[#EAE8E4] transition-colors">
                        {item.question}
                      </h3>
                    </div>
                    <span className="shrink-0 w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:border-white transition-colors">
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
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
                        <p className="pb-6 pr-10 text-sm text-[#EAE8E4]/80 leading-relaxed">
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
