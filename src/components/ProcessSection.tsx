"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/studio";

export function ProcessSection() {
  return (
    <section className="bg-black hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="micro-label">Process</p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
            >
              Built to ship fast
              <br />
              without cutting corners.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#8E8E93] leading-relaxed">
            Clear milestones, async updates, and exact asset checklists keep
            every launch moving from brief to revenue-ready deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-white/10 bg-[#0B0B0D] p-6 sm:p-7 flex flex-col justify-between gap-8 hover:border-white/25 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.14em] text-[#60A5FA]">
                    {step.index}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#111114] px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.1em] text-[#8E8E93]">
                    {step.duration}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl text-white">
                  {step.title}
                </h3>
                <p className="text-sm text-[#8E8E93] leading-relaxed">
                  {step.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-5 hairline-t text-xs text-[#D1D1D6]">
                {step.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#3B82F6] mt-1.5 shrink-0" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
