"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function StatementSection() {
  return (
    <section
      id="positioning"
      className="bg-black hairline-t py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-3 space-y-3">
            <p className="micro-label">Our Model</p>
            <p className="text-sm text-[#8E8E93] max-w-[220px]">
              One integrated studio. Zero agency handoff friction.
            </p>
          </div>

          <div className="lg:col-span-9 space-y-10">
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-white"
              style={{ fontSize: "clamp(1.85rem, 4.1vw, 3.6rem)" }}
            >
              We replace fragmented vendors by uniting{" "}
              <span className="text-white/45">custom engineering,</span>{" "}
              <span className="text-white/45">conversion design,</span> and{" "}
              <span className="text-[#60A5FA]">
                performance media buying
              </span>{" "}
              (Meta, Google &amp; TikTok) under one accountable roof.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 hairline-t"
            >
              {[
                {
                  label: "01 / Build",
                  title: "Sub-Second Web & Apps",
                  desc: "Next.js, Shopify, WooCommerce, and API integrations architected for real mobile conversion.",
                },
                {
                  label: "02 / Brand",
                  title: "Editorial UI/UX Systems",
                  desc: "Sharp identities and modular interfaces built to command trust on the very first scroll.",
                },
                {
                  label: "03 / Scale",
                  title: "Paid Media & Retention",
                  desc: "Full-funnel ads, server-side CAPI tracking, SEO, and automated email/WhatsApp lifecycle flows.",
                },
              ].map((pillar) => (
                <div key={pillar.label} className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#60A5FA]">
                    {pillar.label}
                  </p>
                  <h3 className="text-lg font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#8E8E93] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </motion.div>

            <div className="pt-2">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#60A5FA] transition-colors"
              >
                <span>How Web World Studio operates</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
