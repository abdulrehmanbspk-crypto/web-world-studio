"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Menu,
  ShoppingCart,
  X,
} from "lucide-react";
import { useCart } from "@/components/CartContext";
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

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-black/85 backdrop-blur-md border-b border-white/10"
            : "bg-gradient-to-b from-black/80 via-black/40 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3">
          {/* Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-3 group shrink-0"
            aria-label="Web World Studio home"
          >
            <span className="font-display font-extrabold tracking-tight text-white text-lg">
              {BRAND.shortMark}
            </span>
            <span className="h-4 w-px bg-white/25 hidden sm:inline-block" />
            <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 group-hover:text-white transition-colors">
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
                  className={`text-[13px] tracking-[0.04em] transition-colors relative py-1 ${
                    active ? "text-white" : "text-[#D1D1D6]/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-0.5 left-0 right-0 h-px bg-[#3B82F6]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Get a Quote (/quote), Shopping Cart (/cart), Menu */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <Link
              href="/quote"
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                pathname === "/quote"
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-white"
                  : "border-white/20 bg-black/50 text-white hover:border-[#3B82F6] hover:bg-white/10"
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-[#60A5FA]" />
              <span className="hidden md:inline">Get a Quote</span>
              <span className="md:hidden">Quote</span>
            </Link>

            <Link
              href="/cart"
              className={`relative inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors ${
                pathname === "/cart"
                  ? "border-[#3B82F6] bg-[#3B82F6]/15 text-white"
                  : "border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-white"
              }`}
              aria-label={`Shopping cart (${itemCount} items)`}
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Cart</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-mono font-medium transition-colors ${
                  itemCount > 0
                    ? "bg-[#3B82F6] text-white"
                    : "bg-white/10 text-white/75"
                }`}
              >
                {itemCount}
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full bg-white text-black hover:bg-[#3B82F6] hover:text-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer"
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

      {/* Full-Screen Monks-Style Mega Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="wws-mega-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-black pt-24 pb-10 overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 min-h-[calc(100vh-8.5rem)] flex flex-col justify-between gap-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
                {/* Oversized Primary Links */}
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
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.03 * idx,
                          duration: 0.38,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="hairline-b"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setMenuOpen(false)}
                          className="group flex items-center justify-between py-3.5 sm:py-4"
                        >
                          <span className="font-display font-bold tracking-tight text-3xl sm:text-5xl xl:text-6xl text-white group-hover:text-[#3B82F6] transition-colors">
                            {item.label}
                          </span>
                          <ArrowUpRight className="w-6 h-6 sm:w-8 sm:h-8 text-white/30 group-hover:text-[#3B82F6] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                        </Link>
                      </motion.div>
                    ))}
                  </nav>
                </div>

                {/* Quick Services & Global Hubs */}
                <div className="lg:col-span-5 lg:pl-12 lg:border-l border-white/10 flex flex-col justify-between gap-10">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <p className="micro-label">Launch Price Catalog</p>
                      <Link
                        href="/quote"
                        onClick={() => setMenuOpen(false)}
                        className="text-xs font-medium text-[#60A5FA] hover:text-white transition-colors"
                      >
                        Custom Quote →
                      </Link>
                    </div>
                    <ul className="space-y-3">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/services?category=${cat.id}`}
                            onClick={() => setMenuOpen(false)}
                            className="group flex items-baseline justify-between gap-4 py-1.5 text-sm text-[#D1D1D6] hover:text-white transition-colors"
                          >
                            <span className="flex items-baseline gap-3">
                              <span className="font-mono text-[11px] text-[#8E8E93] group-hover:text-[#3B82F6]">
                                {cat.index}
                              </span>
                              <span>{cat.title}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-[#3B82F6] transition-opacity shrink-0" />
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
                          <p className="text-xs text-[#8E8E93]">{hub.region}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom bar inside menu */}
              <div className="hairline-t pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8E8E93]">
                <a
                  href={`mailto:${CONTACT_CONFIG.email}`}
                  className="text-white hover:text-[#60A5FA] transition-colors font-medium"
                >
                  {CONTACT_CONFIG.email}
                </a>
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
