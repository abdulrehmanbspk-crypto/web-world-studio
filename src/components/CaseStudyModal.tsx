"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Plus,
  ShoppingCart,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import type { PortfolioProject } from "@/data/portfolio";
import { formatServicePrice, getServiceById } from "@/data/services";

interface CaseStudyModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { addItem, hasItem, currency } = useCart();

  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md overflow-y-auto p-4 sm:p-8 flex items-start sm:items-center justify-center"
        >
          <motion.article
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0B0B0D] overflow-hidden my-auto"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0B0B0D]/95 backdrop-blur-md hairline-b gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8E93]">
                <span className="text-[#60A5FA] font-mono uppercase tracking-[0.12em]">
                  {project.primaryCategoryLabel}
                </span>
                <span>•</span>
                <span className="text-white font-medium">
                  {project.clientLabel}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/15 hover:border-[#3B82F6] px-3.5 py-1.5 text-xs font-medium text-white transition-colors"
                  >
                    <span>{project.liveLabel || "Visit Live"}</span>
                    <ExternalLink className="w-3 h-3 text-[#60A5FA]" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full border border-white/15 hover:border-white/40 text-white transition-colors cursor-pointer"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Browser UI Preview Frame */}
            <div className="bg-[#050507] p-4 sm:p-6 hairline-b">
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#070709]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  className="w-full h-auto block"
                />
              </div>
            </div>

            {/* Case Study Details */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-[#111114] px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-[#D1D1D6]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#D1D1D6] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              {/* Challenge -> Solution + Scope + Deliverables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 hairline-t">
                <div className="space-y-4">
                  <div>
                    <p className="micro-label mb-1.5 text-[#60A5FA]">
                      Challenge
                    </p>
                    <p className="text-sm text-[#D1D1D6] leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="micro-label mb-1.5 text-[#60A5FA]">
                      Solution &amp; Strategy
                    </p>
                    <p className="text-sm text-[#D1D1D6] leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="micro-label mb-2 text-[#60A5FA]">
                      Execution Scope
                    </p>
                    <ul className="space-y-1.5 text-sm text-[#D1D1D6]">
                      {project.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#3B82F6] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="micro-label mb-2 text-[#60A5FA]">
                      Deliverables
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded-lg border border-white/10 bg-[#111114] px-3 py-1.5 text-xs text-white"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Services Quick-Add to /cart */}
              <div className="rounded-xl border border-white/10 bg-[#111114] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="micro-label text-white">
                      Build Something Similar
                    </p>
                    <p className="text-xs text-[#8E8E93] mt-1">
                      Add matching services to your shopping cart or request a
                      custom proposal.
                    </p>
                  </div>
                  <Link
                    href={`/cart?add=${project.featuredServiceId}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60A5FA] hover:text-white transition-colors"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Pre-select in /cart →</span>
                  </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.relatedServiceIds.map((sid) => {
                    const svc = getServiceById(sid);
                    if (!svc) return null;
                    const added = hasItem(svc.id);
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => addItem(svc.id)}
                        className={`text-left rounded-lg border p-3 transition-colors cursor-pointer ${
                          added
                            ? "border-[#3B82F6] bg-[#3B82F6]/10"
                            : "border-white/10 bg-black/50 hover:border-white/30"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-medium text-white">
                            {svc.name}
                          </span>
                          {added ? (
                            <Check className="w-3.5 h-3.5 text-[#60A5FA] shrink-0" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 text-white/60 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-[#8E8E93] mt-1.5">
                          {formatServicePrice(svc, currency)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <Link
                  href={`/contact?project=${encodeURIComponent(project.title)}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-[#3B82F6] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  <span>Inquire on /contact</span>
                </Link>
                <Link
                  href={`/cart?add=${project.featuredServiceId}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                >
                  <span>Build Something Similar</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
