import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PreFooterCTA } from "@/components/PreFooterCTA";
import { INSIGHTS } from "@/data/studio";

export function generateStaticParams() {
  return INSIGHTS.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) return { title: "Insight Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHTS.find((a) => a.slug === slug);
  if (!article) notFound();

  const related = INSIGHTS.filter((a) => a.slug !== article.slug);

  return (
    <div className="bg-black min-h-screen">
      <article className="pt-32 sm:pt-40 pb-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#8E8E93] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Insights</span>
          </Link>

          <header className="space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[#8E8E93]">
              <span className="rounded-full border border-[#3B82F6]/40 bg-[#3B82F6]/10 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-[#60A5FA]">
                {article.category}
              </span>
              <span>{article.date}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>

            <h1
              className="font-display font-extrabold tracking-[-0.035em] leading-[1.04] text-white"
              style={{ fontSize: "clamp(2.1rem, 5vw, 3.8rem)" }}
            >
              {article.title}
            </h1>

            <p className="text-lg sm:text-xl text-[#D1D1D6] leading-relaxed">
              {article.excerpt}
            </p>

            <div className="pt-4 hairline-t flex items-center justify-between text-xs text-[#8E8E93]">
              <div>
                <p className="text-white font-medium">{article.author.name}</p>
                <p>{article.author.role}</p>
              </div>
              <Link
                href="/services#quote-builder"
                className="text-[#60A5FA] hover:text-white transition-colors font-medium"
              >
                Need help executing? →
              </Link>
            </div>
          </header>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0B0D]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.media.image}
              alt={article.media.alt}
              className="w-full h-full object-cover opacity-90"
            />
          </div>

          <div className="space-y-10 max-w-3xl">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-white tracking-tight">
                  {section.heading}
                </h2>
                {section.body.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-base text-[#D1D1D6] leading-[1.75]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          {/* Related reads */}
          <div className="pt-14 hairline-t space-y-6">
            <p className="micro-label">Continue Reading</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/insights/${r.slug}`}
                  className="group rounded-2xl border border-white/10 bg-[#0B0B0D] hover:border-white/30 p-6 space-y-3 transition-colors"
                >
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#60A5FA]">
                    {r.category} • {r.readTime}
                  </p>
                  <h3 className="font-display font-bold text-lg text-white group-hover:text-[#60A5FA] transition-colors">
                    {r.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#8E8E93] group-hover:text-white">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <PreFooterCTA />
    </div>
  );
}
