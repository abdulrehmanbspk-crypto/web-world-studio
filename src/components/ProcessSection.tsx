"use client";

import { motion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/studio";

export function ProcessSection() {
  return (
    <section className="light-dark-band bg-[#EAE8E4] text-[#191715] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#68655F]">
              How We Work
            </p>
            <h2
              className="font-display font-bold tracking-[-0.03em] text-[#191715] leading-[1.03]"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
            >
              Structured sprints from brief to live launch.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm sm:text-base text-[#4A4742] leading-relaxed">
            Clear milestones, transparent deliverables, and direct coordination
            keep every project moving cleanly without agency guesswork.
          </p>
        </div>

        {/* Clean hairline editorial columns instead of boxed SaaS cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 pt-8 hairline-dark-t">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.index}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between gap-6 pb-6 lg:pb-0 lg:pr-4 border-b lg:border-b-0 border-[#191715]/15"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between text-xs font-mono text-[#68655F]">
                  <span className="accent-on-band font-semibold">{step.index}</span>
                  <span>{step.duration}</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#191715] tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-[#4A4742] leading-relaxed">
                  {step.summary}
                </p>
              </div>

              <ul className="space-y-2 pt-4 hairline-dark-t text-xs text-[#191715]/85">
                {step.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rotate-45 accent-dot-band mt-1.5 shrink-0" />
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
