import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-6 py-28 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#1A73E8]">
        Error 404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#202124] md:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5F6368]">
        The requested route does not exist. Return to Web World Studio to inspect all 12 divisions, pricing, and case studies.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1557B0]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
