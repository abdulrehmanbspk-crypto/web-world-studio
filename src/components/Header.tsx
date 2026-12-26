"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  Moon,
  ShoppingCart,
  Sun,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
import { useTheme } from "@/components/ThemeContext";
import { CONTACT_CONFIG } from "@/config/contact";
import { SERVICE_CATEGORIES } from "@/data/services";
import { BRAND, GLOBAL_HUBS } from "@/data/studio";

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const menuOpen = openForPath === pathname;
  const setMenuOpen = (next: boolean | ((v: boolean) => boolean)) => {
    setOpenForPath((prev) => {
      const current = prev === pathname;
      const shouldOpen = typeof next === "function" ? next(current) : next;
      return shouldOpen ? pathname : null;
    });
  };
  const { totals, hydrated } = useCart();
  const { theme, toggleTheme, hydrated: themeHydrated } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const itemCount = hydrated ? totals.totalItems : 0;
  const isLight = themeHydrated && theme === "light";

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? isLight
              ? "bg-white/92 backdrop-blur-md border-b border-black/10"
              : "bg-[#0A0908]/92 backdrop-blur-md border-b border-white/10"
            : isLight
              ? "bg-gradient-to-b from-white/85 via-white/40 to-transparent border-b border-transparent"
              : "bg-gradient-to-b from-black/75 via-black/35 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3">
          {/* Clean Studio Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Web World Studio home"
          >
            <span className="font-display font-extrabold tracking-tight text-white text-lg">
              {BRAND.shortMark}
            </span>
            <span className="h-3.5 w-px bg-white/25 hidden sm:inline-block" />
            <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAE8E4]/80 group-hover:text-white transition-colors">
              Web World Studio
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname?.startsWith(`${link.href}/`));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-[13px] tracking-[0.02em] transition-colors relative py-1 ${
                    active
                      ? "text-white font-medium"
                      : "text-[#EAE8E4]/70 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#EAE8E4]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle, Quote (sm+), Cart (/cart), Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                isLight ? "Switch to dark theme" : "Switch to white theme"
              }
              title={isLight ? "Switch to dark theme" : "Switch to white theme"}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/20 w-9 h-9 md:w-auto md:px-3 text-[11px] font-medium uppercase tracking-[0.12em] text-[#EAE8E4] hover:border-white hover:text-white transition-colors cursor-pointer"
            >
              {isLight ? (
                <>
                  <Moon className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden md:inline">White</span>
                </>
              )}
            </button>

            <Link
              href="/quote"
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full border px-3.5 h-9 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                pathname === "/quote"
                  ? "border-white bg-[#EAE8E4] text-[#191715]"
                  : "border-white/20 text-[#EAE8E4] hover:border-white hover:text-white"
              }`}
            >
              <span className="hidden md:inline">Get a Quote</span>
              <span className="md:hidden">Quote</span>
            </Link>

            <Link
              href="/cart"
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 sm:px-3 h-9 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors ${
                pathname === "/cart"
                  ? "border-white bg-[#EAE8E4] text-[#191715]"
                  : "border-white/20 text-[#EAE8E4] hover:border-white hover:text-white"
              }`}
              aria-label={`Shopping cart (${itemCount} items)`}
            >
              <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              <span className="font-mono text-[11px] opacity-80">
                ({itemCount})
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#EAE8E4] text-[#191715] hover:bg-white px-3.5 sm:px-4 h-9 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
              aria-expanded={menuOpen}
              aria-controls="wws-mega-menu"
              aria-label={menuOpen ? "Close menu" : "Open full-screen menu"}
            >
              <span>{menuOpen ? "Close" : "Menu"}</span>
              {menuOpen ? (
                <X className="w-3.5 h-3.5" />
              ) : (
                <Menu className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Monks-Style Editorial Mega Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="wws-mega-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0908] pt-24 pb-10 overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 min-h-[calc(100vh-8.5rem)] flex flex-col justify-between gap-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                {/* Oversized Links */}
                <div className="lg:col-span-7 flex flex-col">
                  <p className="micro-label mb-5">Navigation</p>
                  <nav aria-label="Mega menu primary" className="flex flex-col">
                    {[
                      { label: "Home", href: "/" },
                      ...NAV_LINKS,
                      { label: "Get a Quote", href: "/quote" },
                      { label: "Cart & Order", href: "/cart" },
                    ].map((item, idx) => (
                      <motion.div
                        key={item.href}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.025 * idx,
                          duration: 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="hairline-b"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center justify-between py-3.5 sm:py-4"
                        >
                          <span className="font-display font-semibold tracking-tight text-3xl sm:text-5xl text-[#EAE8E4] group-hover:text-white group-hover:translate-x-2 transition-all">
                            {item.label}
                          </span>
                          <ArrowUpRight className="w-6 h-6 text-white/30 group-hover:text-white transition-colors" />
                        </Link>
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Quick Services & Studio Locations */}
                <div className="lg:col-span-5 lg:pl-12 lg:hairline-l flex flex-col justify-between gap-10">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <p className="micro-label">Service Disciplines</p>
                      <Link
                        href="/quote"
                        onClick={() => setMenuOpen(false)}
                        className="text-xs font-medium text-[#EAE8E4] underline underline-offset-4 hover:text-white"
                      >
                        Request Quote →
                      </Link>
                    </div>
                    <ul className="space-y-3">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/services?category=${cat.id}`}
                            onClick={() => setMenuOpen(false)}
                            className="group flex items-baseline justify-between gap-4 py-1.5 text-sm text-[#9E988F] hover:text-white transition-colors"
                          >
                            <span className="flex items-baseline gap-3">
                              <span className="font-mono text-[11px] opacity-60">
                                {cat.index}
                              </span>
                              <span>{cat.title}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="hairline-t pt-8">
                    <p className="micro-label mb-4">Studio &amp; Markets</p>
                    <div className="grid grid-cols-2 gap-4">
                      {GLOBAL_HUBS.map((hub) => (
                        <div key={hub.city}>
                          <p className="text-sm font-medium text-white">
                            {hub.city}
                          </p>
                          <p className="text-xs text-[#9E988F]">{hub.region}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="hairline-t pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9E988F]">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="text-white hover:underline underline-offset-4 font-medium"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                  <button
                    type="button"
                    onClick={toggleTheme}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-3 py-1.5 text-[11px] uppercase tracking-[0.12em] text-white hover:border-white cursor-pointer"
                  >
                    {isLight ? (
                      <>
                        <Moon className="w-3 h-3" />
                        <span>Switch to Dark</span>
                      </>
                    ) : (
                      <>
                        <Sun className="w-3 h-3" />
                        <span>Switch to White</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-5">
                  {CONTACT_CONFIG.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
