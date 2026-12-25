"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Monitor } from "lucide-react";
import {
  CASE_STUDIES,
  WORK_CATEGORIES,
  type CaseStudyItem,
  type WorkCategory,
} from "@/data/agency";

export function CaseStudyCard({ study }: { study: CaseStudyItem }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#E5E7EB] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#1E3A8A]/35 hover:shadow-xl hover:shadow-slate-900/[0.06]">
      {/* Framed Device / Case Study Screenshot Placeholder */}
      <div className="relative border-b border-[#E5E7EB] bg-[#F3F4F6] p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-[#111827] px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
            {study.category}
          </span>
          <span className="text-xs font-medium text-[#4B5563]">
            {study.market}
          </span>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-[#E5E7EB] bg-[#F9FAFB] px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="h-2 w-2 rounded-full bg-slate-300" />
            <span className="ml-2 text-[11px] font-medium text-slate-400">
              {study.id} &middot; Preview Frame
            </span>
          </div>
          <div className="flex aspect-[16/10] flex-col items-center justify-center bg-gradient-to-br from-[#0A0D14] via-[#111827] to-[#1E3A8A] p-6 text-center text-white">
            <Monitor className="h-7 w-7 text-blue-300/80" strokeWidth={1.5} />
            <p className="mt-3 max-w-xs text-xs font-medium tracking-wide text-slate-200">
              {study.slotLabel}
            </p>
            <div className="mt-4 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2">
              <span className="display-tight block text-2xl font-bold text-white">
                {study.metricValue}
              </span>
              <span className="block text-[11px] text-slate-300">
                {study.metricLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-6 lg:p-7">
        <div>
          <h3 className="display-tight text-xl font-semibold text-[#111827] transition-colors group-hover:text-[#1E3A8A]">
            {study.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
            {study.summary}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {study.scopeTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#E5E7EB] bg-[#F3F4F6] px-2.5 py-1 text-xs font-medium text-[#1F2937]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-4">
          <span className="text-xs font-medium text-[#4B5563]">
            {study.secondaryMetric}
          </span>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1 text-sm font-semibold text-[#1E3A8A] transition-colors hover:text-[#2563EB]"
          >
            Request Similar Scope
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function WorkShowcase() {
  const [selected, setSelected] = useState<WorkCategory>("All");

  const filtered =
    selected === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((study) => study.category === selected);

  return (
    <div>
      {/* Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter case studies by discipline"
        className="flex flex-wrap items-center gap-2.5"
      >
        {WORK_CATEGORIES.map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
                active
                  ? "bg-[#1E3A8A] text-white shadow-sm"
                  : "border border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#1E3A8A]/40 hover:text-[#111827]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {filtered.map((study) => (
          <CaseStudyCard key={study.id} study={study} />
        ))}
      </div>
    </div>
  );
}
