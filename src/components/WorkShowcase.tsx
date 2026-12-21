import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Layers } from "lucide-react";
import type { CaseStudyItem } from "@/data/agency";

interface WorkShowcaseProps {
  studies: CaseStudyItem[];
}

export function WorkShowcase({ studies }: WorkShowcaseProps) {
  return (
    <div className="space-y-8">
      {studies.map((study) => (
        <article
          key={study.id}
          id={study.slug}
          className={`card-google scroll-mt-24 rounded-2xl p-6 md:p-10 ${
            study.id === "CS-01" ? "ring-1 ring-[#1A73E8]/25" : ""
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EAED] pb-5">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-[#D2E3FC] bg-[#E8F0FE] px-3 py-1 font-mono text-xs font-bold text-[#1A73E8]">
                {study.id}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-[#202124]">
                {study.division}
              </span>
              <span className="text-xs text-[#5F6368]">• {study.region}</span>
            </div>

            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#DADCE0] bg-[#F8F9FA] px-3.5 py-1.5 text-xs font-semibold text-[#1A73E8] transition hover:border-[#1A73E8]"
              >
                Visit Live Storefront
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#202124] md:text-3xl">
                {study.title}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5F6368]">
                {study.summary}
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                    Challenge Identified
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#202124]">
                    {study.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-[#CEEAD6] bg-[#E6F4EA]/60 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#188038]">
                    Engineered Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#202124]">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#5F6368]">
                  <Layers className="h-3.5 w-3.5 text-[#1A73E8]" strokeWidth={1.5} aria-hidden="true" />
                  Stack:
                </span>
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#DADCE0] bg-[#F8F9FA] px-2.5 py-1 text-xs font-medium text-[#5F6368]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#DADCE0] bg-[#F8F9FA]">
                <Image
                  src={study.image}
                  alt={`${study.id} — ${study.title}`}
                  width={1000}
                  height={1000}
                  className="h-auto w-full object-cover"
                />
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                {study.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#DADCE0] bg-[#F8F9FA] p-4 transition hover:border-[#1A73E8]"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5F6368]">
                      {metric.label}
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-[#1A73E8]">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/about#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1A73E8] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1557B0]"
              >
                Request Similar Architecture
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
