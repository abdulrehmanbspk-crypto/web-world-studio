"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { IMPACT_METRICS, TECH_STACK } from "@/data/studio";

function AnimatedCounter({
  value,
  suffix,
}: {
  value: number;
  suffix: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ImpactStrip() {
  const repeated = [...TECH_STACK, ...TECH_STACK];

  return (
    <section className="bg-black hairline-t overflow-hidden">
      {/* Typographic metrics bar */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`${idx > 0 ? "lg:pl-10" : ""} ${idx < 3 ? "lg:pr-8" : ""} space-y-2`}
            >
              <p
                className="font-display font-extrabold tracking-[-0.04em] text-white"
                style={{ fontSize: "clamp(2.5rem, 5vw, 4.25rem)" }}
              >
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="text-sm font-medium text-white">{metric.label}</p>
              <p className="text-xs text-[#8E8E93]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Monochrome Partner / Tech Stack Marquee */}
      <div className="hairline-t hairline-b bg-[#050507] py-6">
        <div className="animate-marquee items-center">
          {repeated.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex items-center gap-12 pr-12 shrink-0"
            >
              <span className="font-display font-semibold text-base sm:text-lg tracking-[0.06em] uppercase text-white/40 hover:text-white transition-colors select-none">
                {brand}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
