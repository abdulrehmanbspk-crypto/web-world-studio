"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const mobileOpen = openPathname === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[#DADCE0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
        <Link
          href="/"
          className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#202124] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A73E8] sm:text-xl"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#DADCE0] bg-[#F8F9FA] text-xs font-extrabold text-[#1A73E8] shadow-2xs transition group-hover:border-[#1A73E8]"
            aria-hidden="true"
          >
            W
          </span>
          <span className="font-display">
            Web World <span className="text-[#1A73E8]">Studio</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1A73E8] ${
                  active
                    ? "font-semibold text-[#1A73E8]"
                    : "text-[#5F6368] hover:text-[#202124]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/about#contact"
            className="hidden items-center gap-1.5 rounded-full bg-[#1A73E8] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#1557B0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8] sm:inline-flex"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenPathname(mobileOpen ? null : pathname)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#DADCE0] bg-[#F8F9FA] text-[#202124] transition hover:border-[#1A73E8] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#DADCE0] bg-white px-6 pb-6 pt-4 md:hidden"
        >
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenPathname(null)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-[#E8F0FE] font-semibold text-[#1A73E8]"
                      : "text-[#5F6368] hover:bg-[#F8F9FA] hover:text-[#202124]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/about#contact"
              onClick={() => setOpenPathname(null)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1A73E8] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1557B0]"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
