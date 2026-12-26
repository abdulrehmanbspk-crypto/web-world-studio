"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { CaseStudyModal } from "@/components/CaseStudyModal";
import {
  PORTFOLIO_FILTERS,
  PORTFOLIO_PROJECTS,
  type PortfolioFilter,
  type PortfolioProject,
} from "@/data/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
  index: number;
  onSelect: (p: PortfolioProject) => void;
}

function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
  const isWide = project.layout === "wide";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group rounded-2xl border border-white/10 bg-[#0B0B0D] hover:border-white/25 overflow-hidden flex flex-col justify-between transition-colors ${
        isWide ? "lg:col-span-7" : "lg:col-span-5"
      }`}
    >
      {/* Sleek Dark Browser/Device Preview Frame */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left cursor-pointer focus-visible:outline-[#3B82F6]"
      >
        <div className="p-4 sm:p-5 bg-[#050507] hairline-b">
          <div className="relative rounded-xl overflow-hidden border border-white/10 bg-[#070709] aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.previewImage}
              alt={project.previewAlt}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </button>

      {/* Card Content */}
      <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#60A5FA]">
              {project.primaryCategoryLabel}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-white/80 hover:text-[#60A5FA] transition-colors"
              >
                <span>{project.liveLabel || "Live Site"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left block w-full cursor-pointer group/title"
          >
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight group-hover/title:text-[#60A5FA] transition-colors">
              {project.title}
            </h3>
            <p className="text-sm text-[#D1D1D6] mt-2 leading-relaxed">
              {project.overview}
            </p>
          </button>

          {/* Concise Challenge -> Solution */}
          <div className="rounded-xl border border-white/10 bg-[#111114] p-4 space-y-2 text-xs">
            <p className="text-[#8E8E93] leading-relaxed">
              <strong className="text-white">Challenge → Solution:</strong>{" "}
              {project.solution}
            </p>
          </div>

          {/* Tech / Channel Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-black/50 px-3 py-1 text-[11px] text-[#D1D1D6]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <span>View Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#3B82F6]" />
          </button>

          <Link
            href={`/cart?add=${project.featuredServiceId}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-4 py-2 text-xs font-semibold transition-colors"
          >
            <span>Build Something Similar</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

interface WorkShowcaseProps {
  showHeader?: boolean;
  showFilters?: boolean;
}

export function WorkShowcase({
  showHeader = true,
  showFilters = true,
}: WorkShowcaseProps) {
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [activeFilter, setActiveFilter] = useState<PortfolioFilter>("All");

  const filtered =
    activeFilter === "All"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.categories.includes(activeFilter));

  return (
    <section className="bg-black hairline-t py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">Projects &amp; Portfolio</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.02]"
                style={{ fontSize: "clamp(2.2rem, 5vw, 4.2rem)" }}
              >
                Real builds shipped
                <br className="hidden sm:inline" /> across code &amp; media.
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#3B82F6] hover:bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition-colors self-start sm:self-end"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        {showFilters && (
          <div className="flex flex-wrap gap-2">
            {PORTFOLIO_FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                  activeFilter === tag
                    ? "bg-white text-black"
                    : "border border-white/15 bg-[#0B0B0D] text-[#D1D1D6] hover:border-white/40 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

        {/* Asymmetrical 12-col editorial portfolio grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <CaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
