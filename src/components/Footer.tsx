import Link from "next/link";
import { SERVICES_DATA } from "@/data/services";
import { SITE_BRAND } from "@/data/agency";
import { BrandMark } from "@/components/Navbar";

const SOCIAL_ITEMS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.38 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.46 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3.01 14.33 3.01C11.9 3.01 10.24 4.49 10.24 7.21V9.6H7.5V12.8H10.24V21H13.5Z" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M19.59 6.69A4.83 4.83 0 0 1 16.07 3H13V15.4A2.89 2.89 0 1 1 10.11 12.5C10.42 12.5 10.72 12.55 11 12.64V9.5A5.95 5.95 0 1 0 16.1 15.4V9.13A7.82 7.82 0 0 0 20.67 10.6V7.5A4.85 4.85 0 0 1 19.59 6.69Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
      </svg>
    ),
  },
  {
    label: "GitHub",
    href: "https://github.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.59 2 12.25C2 16.78 4.87 20.62 8.84 21.97C9.34 22.07 9.52 21.75 9.52 21.48C9.52 21.24 9.51 20.43 9.51 19.57C7 20.04 6.35 18.93 6.15 18.35C6.04 18.06 5.55 17.17 5.12 16.93C4.77 16.74 4.27 16.27 5.11 16.26C5.9 16.25 6.46 17 6.65 17.31C7.55 18.87 8.99 18.43 9.56 18.16C9.65 17.49 9.91 17.04 10.2 16.78C7.98 16.52 5.66 15.64 5.66 11.73C5.66 10.62 6.05 9.7 6.68 8.99C6.58 8.73 6.23 7.67 6.78 6.25C6.78 6.25 7.62 5.98 9.53 7.3C10.33 7.07 11.17 6.96 12.01 6.96C12.85 6.96 13.69 7.07 14.49 7.3C16.4 5.97 17.24 6.25 17.24 6.25C17.79 7.67 17.44 8.73 17.34 8.99C17.97 9.7 18.36 10.61 18.36 11.73C18.36 15.65 16.03 16.52 13.81 16.78C14.18 17.1 14.5 17.72 14.5 18.69C14.5 20.07 14.49 21.18 14.49 21.48C14.49 21.75 14.67 22.08 15.17 21.97C19.13 20.62 22 16.77 22 12.25C22 6.59 17.52 2 12 2Z" />
      </svg>
    ),
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0A0D14] text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Col 1: Brand */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3 text-white">
              <BrandMark />
              <span className="text-base font-semibold tracking-tight">
                {SITE_BRAND.name}
              </span>
            </Link>
            <p className="display-tight mt-4 text-lg font-medium text-white">
              {SITE_BRAND.tagline}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
              Full-service digital product, performance marketing, and global payment partner for brands scaling across the UK and UAE.
            </p>
            <p className="mt-6 text-xs text-slate-500">
              &copy; 2026 {SITE_BRAND.name}. All rights reserved.
            </p>
          </div>

          {/* Col 2: Services (All 7) */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Markets & Focus */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Markets &amp; Focus
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about#markets"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  United Kingdom
                </Link>
              </li>
              <li>
                <Link
                  href="/about#markets"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  United Arab Emirates
                </Link>
              </li>
              <li>
                <Link
                  href="/services/payment-gateways-seller-accounts"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  International Payments
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Company */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/work"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Work
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/quote"
                  className="font-medium text-blue-300 transition-colors hover:text-white"
                >
                  Request a Proposal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Social Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500">
            webwordstudio.com &middot; Project inquiries handled via{" "}
            <Link href="/quote" className="text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-white">
              Proposal Intake
            </Link>
          </p>

          <div className="flex flex-wrap items-center gap-2.5">
            {SOCIAL_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-[#2563EB]/60 hover:bg-[#1E3A8A]/40 hover:text-white"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
