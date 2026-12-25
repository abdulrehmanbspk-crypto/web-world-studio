"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import {
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  type InsightCategory,
} from "@/data/agency";

export function InsightsGrid() {
  const [activeCategory, setActiveCategory] = useState<InsightCategory>("All");

  const items =
    activeCategory === "All"
      ? INSIGHT_ARTICLES
      : INSIGHT_ARTICLES.filter((article) => article.category === activeCategory);

  return (
    <div>
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter insights by topic"
        className="flex flex-wrap items-center gap-2.5"
      >
        {INSIGHT_CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active
                  ? "bg-[#1E3A8A] text-white"
                  : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1E3A8A]/40 hover:text-[#111827]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Articles Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {items.map((article) => (
          <article
            key={article.slug}
            className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A8A]/35 hover:shadow-xl hover:shadow-slate-900/[0.05]"
          >
            <div>
              {/* Framed Editorial Slot */}
              <div className="relative flex aspect-[16/9] flex-col justify-between border-b border-[#E5E7EB] bg-gradient-to-br from-[#0A0D14] via-[#111827] to-[#1E3A8A] p-6 text-white">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-wide text-blue-100 uppercase">
                    {article.category}
                  </span>
                  <FileText className="h-4 w-4 text-slate-400" />
                </div>
                <p className="text-xs font-medium text-slate-300">
                  {article.slotLabel}
                </p>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-3 text-xs font-medium text-[#4B5563]">
                  <span>{article.publishedLabel}</span>
                  <span>&bull;</span>
                  <span>{article.readTime}</span>
                </div>
                <h2 className="display-tight mt-3 text-xl font-semibold text-[#111827] transition-colors group-hover:text-[#1E3A8A]">
                  {article.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                  {article.excerpt}
                </p>
              </div>
            </div>

            <div className="border-t border-[#E5E7EB] px-6 py-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] transition-colors hover:text-[#2563EB]"
              >
                Discuss this topic
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
