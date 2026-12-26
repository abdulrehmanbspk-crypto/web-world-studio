import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0A0908] flex items-center justify-center px-5 py-32">
      <div className="max-w-xl text-center space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#EAE8E4]">
          404 / Route Not Found
        </p>
        <h1 className="font-display font-extrabold text-5xl sm:text-7xl tracking-tight text-white">
          Off the grid.
        </h1>
        <p className="text-sm sm:text-base text-[#9E988F] leading-relaxed">
          The page you are looking for doesn&apos;t exist or moved. Jump back to
          the studio home or browse our Launch price services.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white hover:text-[#191715] px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 hover:border-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors"
          >
            <span>Services &amp; Prices</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
