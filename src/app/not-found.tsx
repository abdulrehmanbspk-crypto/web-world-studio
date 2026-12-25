import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="bg-hero-glow flex min-h-[70vh] items-center justify-center px-6 py-24 text-center text-white">
      <div className="max-w-lg">
        <p className="text-xs font-semibold tracking-widest text-blue-400 uppercase">
          404 &middot; Page Not Found
        </p>
        <h1 className="display-tight mt-3 text-4xl font-bold text-white sm:text-5xl">
          This route does not exist.
        </h1>
        <p className="mt-4 text-base text-slate-300">
          Return to the Web Word Studio homepage or submit a project brief through our proposal desk.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
          >
            Back to Home
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/quote"
            className="rounded-full border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
          >
            Request a Proposal
          </Link>
        </div>
      </div>
    </section>
  );
}
