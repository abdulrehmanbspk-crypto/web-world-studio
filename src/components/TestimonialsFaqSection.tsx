"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, Quote } from "lucide-react";
import { FAQ_ITEMS, TESTIMONIALS } from "@/data/studio";

export function TestimonialsFaqSection() {
  const [openFaq, setOpenFaq] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section className="bg-black hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-28">
        {/* Testimonials */}
        <div className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <p className="micro-label">Client Perspective</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.6rem)" }}
              >
                Built with founders
                <br />
                who measure outcomes.
              </h2>
            </div>
            <p className="text-xs text-[#8E8E93] max-w-xs">
              Selected feedback across UK, UAE, US, and Pakistan launches.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.id}
                className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-7 sm:p-8 flex flex-col justify-between gap-8"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <Quote className="w-6 h-6 text-[#3B82F6]" />
                    <span className="rounded-full border border-[#3B82F6]/35 bg-[#3B82F6]/10 px-3 py-1 text-[11px] font-mono text-[#60A5FA]">
                      {item.result}
                    </span>
                  </div>
                  <blockquote className="text-base sm:text-lg text-white leading-relaxed font-normal">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="pt-5 hairline-t flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.author}
                    </p>
                    <p className="text-xs text-[#8E8E93] mt-0.5">
                      {item.role}, {item.company}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#8E8E93]">
                    {item.market}
                  </span>
                </figcaption>
              </figure>
            ))}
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
              Questions about Launch prices, government fees, timelines, or
              ownership? Start here.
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
