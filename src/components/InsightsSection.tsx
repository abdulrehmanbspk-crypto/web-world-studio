"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { INSIGHTS } from "@/data/studio";

export function InsightsSection({ showHeader = true }: { showHeader?: boolean }) {
  return (
    <section className="bg-[#0A0908] hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">On Our Minds</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2rem, 4.5vw, 3.8rem)" }}
              >
                Perspectives on engineering &amp; growth.
              </h2>
            </div>

            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[#EAE8E4] hover:text-white transition-colors self-start sm:self-end"
            >
              <span>All Insights</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between space-y-5"
            >
              <div className="space-y-5">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#141311] border border-white/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={article.media.image}
                    alt={article.media.alt}
                    loading="lazy"
                    className="w-full h-full object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="space-y-2.5">
                  <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.12em] text-[#9E988F]">
                    <span className="text-[var(--accent)]">{article.category}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-white leading-snug group-hover:underline decoration-white/35 underline-offset-4">
                    {article.title}
                  </h3>
                  <p className="text-sm text-[#9E988F] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-4 hairline-t flex items-center justify-between text-xs font-medium uppercase tracking-[0.12em] text-[#EAE8E4]/80 group-hover:text-white">
                <span>Read Article</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
