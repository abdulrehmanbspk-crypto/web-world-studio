"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Plus, X } from "lucide-react";
import { useCart } from "@/components/CartContext";
import { formatServicePrice, getServiceById } from "@/data/services";
import type { CaseStudy } from "@/types/studio";

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ study, onClose }: CaseStudyModalProps) {
  const { addItem, hasItem, currency, openDrawer } = useCart();

  useEffect(() => {
    if (!study) return;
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
  }, [study, onClose]);

  return (
    <AnimatePresence>
      {study && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${study.title} case study`}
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
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#0B0B0D]/90 backdrop-blur-md hairline-b">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E8E93]">
                <span className="text-white font-medium">{study.client}</span>
                <span>•</span>
                <span>{study.market}</span>
                <span>•</span>
                <span>{study.year}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full border border-white/15 hover:border-white/40 text-white transition-colors cursor-pointer"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Hero Media */}
            <div className="relative aspect-[16/9] max-h-[380px] w-full bg-black overflow-hidden">
              {study.media.video ? (
                <video
                  src={study.media.video}
                  poster={study.media.image}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover opacity-85"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={study.media.image}
                  alt={study.media.alt}
                  className="w-full h-full object-cover opacity-90"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-black/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {study.categories.map((cat) => (
                      <span
                        key={cat}
                        className="rounded-full border border-white/20 bg-black/60 backdrop-blur-sm px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-white"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
                    {study.title}
                  </h2>
                </div>
                <div className="shrink-0 rounded-xl border border-[#3B82F6]/40 bg-black/80 px-4 py-2.5 text-left sm:text-right">
                  <p className="font-display font-extrabold text-2xl text-white">
                    {study.metric}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#60A5FA]">
                    {study.metricLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 space-y-8">
              {/* Secondary Metrics */}
              <div className="grid grid-cols-3 gap-4 pb-6 hairline-b">
                {study.secondaryMetrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display font-bold text-lg sm:text-2xl text-white">
                      {m.value}
                    </p>
                    <p className="text-xs text-[#8E8E93] mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>

              {/* Challenge / Approach / Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="micro-label mb-2 text-[#60A5FA]">Challenge</p>
                  <p className="text-sm text-[#D1D1D6] leading-relaxed">
                    {study.challenge}
                  </p>
                </div>
                <div>
                  <p className="micro-label mb-2 text-[#60A5FA]">Approach</p>
                  <p className="text-sm text-[#D1D1D6] leading-relaxed">
                    {study.approach}
                  </p>
                </div>
                <div>
                  <p className="micro-label mb-2 text-[#60A5FA]">Outcome</p>
                  <p className="text-sm text-[#D1D1D6] leading-relaxed">
                    {study.outcome}
                  </p>
                </div>
              </div>

              {/* Stack */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="micro-label mr-2">Stack:</span>
                {study.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-[#111114] px-3 py-1 text-xs text-[#D1D1D6]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Matching Services Quick Add */}
              {study.relatedServiceIds.length > 0 && (
                <div className="rounded-xl border border-white/10 bg-[#111114] p-5 space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="micro-label text-white">
                        Build something similar
                      </p>
                      <p className="text-xs text-[#8E8E93] mt-1">
                        Add the Launch price services behind this engagement to
                        your quote cart.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        openDrawer();
                      }}
                      className="text-xs font-medium text-[#60A5FA] hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      Open cart →
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {study.relatedServiceIds.map((sid) => {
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
              )}

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-[11px] text-[#8E8E93]">
                  Illustrative studio showcase architecture reflecting Web World
                  Studio engagements.
                </p>
                <div className="flex items-center gap-3">
                  <Link
                    href="/services#quote-builder"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
                  >
                    <span>Start Similar Project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
