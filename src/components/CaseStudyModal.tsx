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
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md overflow-y-auto p-4 sm:p-8 flex items-start sm:items-center justify-center"
        >
          <motion.article
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-lg border border-white/15 bg-[#141311] overflow-hidden my-auto"
          >
            {/* Header bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#141311]/95 backdrop-blur-md hairline-b gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#9E988F]">
                <span className="text-[#EAE8E4] font-mono uppercase tracking-[0.12em]">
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
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 hover:border-white px-3.5 py-1.5 text-xs font-medium text-white transition-colors"
                  >
                    <span>{project.liveLabel || "Visit Live"}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 rounded-full border border-white/15 hover:border-white text-white transition-colors cursor-pointer"
                  aria-label="Close case study"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Browser Media Preview */}
            <div className="bg-[#0A0908] hairline-b">
              <div className="relative aspect-[16/9] max-h-[380px] w-full overflow-hidden">
                {project.previewVideo ? (
                  <video
                    src={project.previewVideo}
                    poster={project.previewImage}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover opacity-90"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={project.previewImage}
                    alt={project.previewAlt}
                    className="w-full h-full object-cover opacity-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#141311] via-transparent to-black/25" />
              </div>
            </div>

            {/* Case Study Details */}
            <div className="p-6 sm:p-8 space-y-8">
              <div className="space-y-3">
                <div className="flex flex-wrap gap-3 text-xs font-mono text-[#9E988F]">
                  {project.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </div>
                <h2 className="font-display font-bold text-2xl sm:text-4xl text-white tracking-tight">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#EAE8E4] leading-relaxed">
                  {project.overview}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-5 hairline-t">
                <div className="space-y-4">
                  <div>
                    <p className="micro-label mb-1.5">Challenge</p>
                    <p className="text-sm text-[#EAE8E4]/85 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                  <div>
                    <p className="micro-label mb-1.5">Solution &amp; Strategy</p>
                    <p className="text-sm text-[#EAE8E4]/85 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <p className="micro-label mb-2">Execution Scope</p>
                    <ul className="space-y-1.5 text-sm text-[#EAE8E4]/85">
                      {project.scope.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#EAE8E4] mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <p className="micro-label mb-2">Deliverables</p>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((d) => (
                        <span
                          key={d}
                          className="rounded border border-white/15 bg-[#191715] px-3 py-1 text-xs text-white"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Related Services Quick-Add to /cart */}
              <div className="rounded-lg border border-white/15 bg-[#191715] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="micro-label text-white">
                      Build Something Similar
                    </p>
                    <p className="text-xs text-[#9E988F] mt-1">
                      Add matching services to your shopping cart or request a
                      custom proposal.
                    </p>
                  </div>
                  <Link
                    href={`/cart?add=${project.featuredServiceId}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#EAE8E4] hover:text-white underline underline-offset-4"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Pre-select in /cart</span>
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
                        className={`text-left rounded border p-3 transition-colors cursor-pointer ${
                          added
                            ? "border-white bg-white/10"
                            : "border-white/10 bg-[#0A0908]/60 hover:border-white/35"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-medium text-white">
                            {svc.name}
                          </span>
                          {added ? (
                            <Check className="w-3.5 h-3.5 text-white shrink-0" />
                          ) : (
                            <Plus className="w-3.5 h-3.5 text-white/60 shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] font-mono text-[#9E988F] mt-1.5">
                          {formatServicePrice(svc, currency)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <Link
                  href={`/contact?project=${encodeURIComponent(project.title)}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 hover:border-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
                >
                  <span>Inquire on /contact</span>
                </Link>
                <Link
                  href={`/cart?add=${project.featuredServiceId}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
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
