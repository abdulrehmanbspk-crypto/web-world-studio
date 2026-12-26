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
    const duration = 1000;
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
    <section className="bg-[#0A0908] hairline-t overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-20 sm:py-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-white/10">
          {IMPACT_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`${idx > 0 ? "lg:pl-10" : ""} ${idx < 3 ? "lg:pr-8" : ""} space-y-2`}
            >
              <p
                className="font-display font-bold tracking-[-0.04em] text-[#EAE8E4]"
                style={{ fontSize: "clamp(2.4rem, 4.8vw, 4rem)" }}
              >
                <AnimatedCounter value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="text-sm font-medium text-white">{metric.label}</p>
              <p className="text-xs text-[#9E988F]">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Monochrome Partner / Platform Marquee */}
      <div className="hairline-t hairline-b bg-[#141311] py-6">
        <div className="animate-marquee items-center">
          {repeated.map((brand, i) => (
            <div
              key={`${brand}-${i}`}
              className="flex items-center gap-12 pr-12 shrink-0"
            >
              <span className="font-display font-semibold text-sm sm:text-base tracking-[0.08em] uppercase text-[#EAE8E4]/55 hover:text-[var(--accent)] transition-colors select-none">
                {brand}
              </span>
              <span className="w-1.5 h-1.5 rotate-45 bg-[var(--accent)] opacity-70" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
