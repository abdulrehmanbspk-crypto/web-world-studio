"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/studio";

export function InsightsSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="bg-[#0B0B0D] hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">Insights / Perspectives</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
              >
                Notes on code,
                <br />
                creative &amp; growth.
              </h2>
            </div>

            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#60A5FA] transition-colors self-start sm:self-end"
            >
              <span>Read All Insights</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHTS.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] overflow-hidden hover:border-white/30 transition-colors"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.media.image}
                    alt={article.media.alt}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-85 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-black/25" />
                  <span className="absolute top-4 left-4 rounded-full border border-white/20 bg-black/65 backdrop-blur-md px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-white">
                    {article.category}
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-mono text-[#8E8E93]">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white leading-snug group-hover:text-[#60A5FA] transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#8E8E93] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-white/80 group-hover:text-white">
                <span>Read Article</span>
                <ArrowUpRight className="w-4 h-4 text-[#3B82F6] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
