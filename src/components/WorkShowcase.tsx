"use client";

import { useRef, useState } from "react";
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
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const isWide = project.layout === "wide";

  const handleEnter = () => {
    setHovered(true);
    videoRef.current?.play().catch(() => {});
  };

  const handleLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className={`group flex flex-col justify-between bg-[#141311] border border-white/10 hover:border-[var(--accent-border)] transition-colors rounded-lg overflow-hidden ${
        isWide ? "lg:col-span-7" : "lg:col-span-5"
      }`}
    >
      {/* Editorial Browser Showcase Frame */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left cursor-pointer focus-visible:outline-white"
      >
        {/* Minimalist Top Browser Bar */}
        <div className="px-4 py-2.5 bg-[#191715] hairline-b flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/10" />
          </div>
          <span className="font-mono text-[11px] text-[#9E988F] truncate">
            {project.clientLabel}
          </span>
          <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#9E988F]">
            Case Study
          </span>
        </div>

        {/* Real Editorial Photography + Hover Video Reel */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.previewImage}
            alt={project.previewAlt}
            loading="lazy"
            className={`w-full h-full object-cover transition-transform duration-700 ease-out ${
              hovered ? "scale-[1.03]" : "scale-100"
            }`}
          />
          {project.previewVideo && (
            <video
              ref={videoRef}
              src={project.previewVideo}
              muted
              loop
              playsInline
              preload="none"
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                hovered ? "opacity-85" : "opacity-0"
              }`}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
        </div>
      </button>

      {/* Editorial Metadata & Actions */}
      <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="micro-label text-[var(--accent)]">
              {project.primaryCategoryLabel}
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAE8E4]/80 hover:text-white transition-colors"
              >
                <span>{project.liveLabel || "Visit Live"}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="text-left block w-full cursor-pointer group/title"
          >
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight group-hover/title:underline decoration-white/30 underline-offset-4">
              {project.title}
            </h3>
            <p className="text-sm text-[#EAE8E4]/80 mt-2.5 leading-relaxed">
              {project.overview}
            </p>
          </button>

          <p className="text-xs text-[#9E988F] leading-relaxed pt-2 hairline-t">
            <span className="text-[#EAE8E4] font-medium">
              Challenge → Solution:{" "}
            </span>
            {project.solution}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-[#9E988F]">
            {project.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>
        </div>

        <div className="pt-4 hairline-t flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-white/85 hover:text-white transition-colors cursor-pointer"
          >
            <span>Inspect Scope</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          <Link
            href={`/cart?add=${project.featuredServiceId}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-4 py-2 text-xs font-semibold transition-colors"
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
    <section className="bg-[#0A0908] py-24 sm:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 space-y-12">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3">
              <p className="micro-label">Selected Work</p>
              <h2
                className="font-display font-bold tracking-[-0.03em] text-white leading-[1.03]"
                style={{ fontSize: "clamp(2.2rem, 4.8vw, 4rem)" }}
              >
                Projects built for real markets.
              </h2>
            </div>

            <Link
              href="/work"
              className="group inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-5 py-2.5 text-sm font-medium text-white transition-colors self-start sm:self-end"
            >
              <span>All Projects</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        {showFilters && (
          <div className="flex flex-nowrap overflow-x-auto sm:flex-wrap gap-2 pb-1 no-scrollbar">
            {PORTFOLIO_FILTERS.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  activeFilter === tag
                    ? "bg-[#EAE8E4] text-[#191715]"
                    : "border border-white/15 bg-[#141311] text-[#EAE8E4]/80 hover:border-white/40 hover:text-white"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        )}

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
