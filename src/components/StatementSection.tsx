"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function StatementSection() {
  return (
    <section
      id="positioning"
      className="light-dark-band bg-[#EAE8E4] text-[#191715] py-24 sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-3 space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#68655F]">
              Our Model
            </p>
            <p className="text-sm text-[#68655F] max-w-[220px] leading-relaxed">
              One multidisciplinary studio. Zero agency handoff friction.
            </p>
          </div>

          <div className="lg:col-span-9 space-y-12">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-semibold tracking-[-0.03em] leading-[1.08] text-[#191715]"
              style={{ fontSize: "clamp(1.9rem, 4vw, 3.5rem)" }}
            >
              We replace fragmented vendors by uniting{" "}
              <span className="text-[#68655F]">custom web engineering,</span>{" "}
              <span className="text-[#68655F]">conversion design,</span> and{" "}
              <span className="underline accent-underline-band underline-offset-8">
                performance media buying
              </span>{" "}
              under one accountable team.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 hairline-dark-t"
            >
              {[
                {
                  num: "01",
                  title: "Web & App Engineering",
                  desc: "Next.js sites, Shopify stores, marketplaces, and custom web apps architected for real mobile speed.",
                },
                {
                  num: "02",
                  title: "Brand & Conversion UX",
                  desc: "Clear identities and modular Figma systems crafted to build immediate buyer confidence.",
                },
                {
                  num: "03",
                  title: "Paid Media & Retention",
                  desc: "Full-funnel Meta, Google & TikTok acquisition paired with tracking hygiene, SEO, and automated flows.",
                },
              ].map((pillar) => (
                <div key={pillar.num} className="space-y-2.5">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] accent-on-band">
                    {pillar.num}
                  </p>
                  <h3 className="font-display font-bold text-lg text-[#191715]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#4A4742] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </motion.div>

            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#191715] hover:underline underline-offset-4"
              >
                <span>Meet the Founder &amp; Core Team</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
