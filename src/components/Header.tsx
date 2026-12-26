"use client";

import { useEffect, useRef, useState } from "react";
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
import { LiveGlobalClocks } from "@/components/LiveGlobalClocks";
import { StudioLogo } from "@/components/StudioLogo";
import { useTheme } from "@/components/ThemeContext";
import { CONTACT_CONFIG } from "@/config/contact";
import { MEDIA } from "@/data/media";
import { SERVICE_CATEGORIES } from "@/data/services";
import { TEAM_GROUP_IMAGE } from "@/data/studio";

interface MenuItem {
  index: string;
  label: string;
  href: string;
  eyebrow: string;
  summary: string;
  cta: string;
  previewImage: string;
  previewAlt: string;
}

const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Capabilities", href: "/capabilities" },
  { label: "About", href: "/about" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

const MENU_ITEMS: MenuItem[] = [
  {
    index: "01",
    label: "Home",
    href: "/",
    eyebrow: "Global Digital Agency",
    summary:
      "Web engineering, Shopify commerce systems, and performance media buying aligned under one accountable team.",
    cta: "Return to Home",
    previewImage: MEDIA.hero.image,
    previewAlt: "Aerial night skyline representing global digital brands",
  },
  {
    index: "02",
    label: "Work",
    href: "/work",
    eyebrow: "Selected Case Studies",
    summary:
      "Explore real storefronts, paid acquisition frameworks, marketplace architectures, and our flagship platform.",
    cta: "Browse Portfolio",
    previewImage: MEDIA.cinemaReels[0].image,
    previewAlt: "Selected architectural and digital portfolio preview",
  },
  {
    index: "03",
    label: "Services",
    href: "/services",
    eyebrow: "Transparent PKR / USD Catalog",
    summary:
      "31+ fixed Launch Price services ready to add directly to your cart plus custom enterprise builds.",
    cta: "View Launch Prices",
    previewImage: MEDIA.capabilities.ecommerce.image,
    previewAlt: "E-commerce and web services preview",
  },
  {
    index: "04",
    label: "Capabilities",
    href: "/capabilities",
    eyebrow: "Integrated Disciplines",
    summary:
      "Full-stack Next.js engineering, Shopify CRO, brand UI/UX, Meta/Google/TikTok ads, and AI automation.",
    cta: "Explore Capabilities",
    previewImage: MEDIA.capabilities.webEngineering.image,
    previewAlt: "Software engineer building modern Next.js applications",
  },
  {
    index: "05",
    label: "About",
    href: "/about",
    eyebrow: "Leadership & Operating Model",
    summary:
      "Meet founder Abdul Rehman and the multidisciplinary core team running global sprints 24/7 from Wah Cantt HQ.",
    cta: "Meet the Team",
    previewImage: TEAM_GROUP_IMAGE,
    previewAlt: "Web World Studio founder and core team",
  },
  {
    index: "06",
    label: "Insights",
    href: "/insights",
    eyebrow: "Playbooks & Dispatches",
    summary:
      "Practical field notes on page speed, server-side attribution, and launching cross-border brands.",
    cta: "Read Articles",
    previewImage: MEDIA.insights.conversionArchitecture.image,
    previewAlt: "Architectural glass facade representing growth clarity",
  },
  {
    index: "07",
    label: "Contact",
    href: "/contact",
    eyebrow: "Direct Studio Desk",
    summary:
      "Book a discovery call, send a brief, or connect across New York, London, Dubai, and Wah Cantt time zones.",
    cta: "Start a Project",
    previewImage: MEDIA.studio.collaboration.image,
    previewAlt: "Modern executive studio meeting room",
  },
  {
    index: "08",
    label: "Get a Quote",
    href: "/quote",
    eyebrow: "Custom Multi-Service Builder",
    summary:
      "Combine multiple services and products into one tailored proposal with milestone pricing and timeline.",
    cta: "Build Custom Quote",
    previewImage: MEDIA.capabilities.mediaBuying.image,
    previewAlt: "Strategy planning and custom proposal review",
  },
  {
    index: "09",
    label: "Cart & Order",
    href: "/cart",
    eyebrow: "Direct Order Checkout",
    summary:
      "Review selected Launch Price services and proceed directly with transparent PKR / USD payment rails.",
    cta: "Open Shopping Cart",
    previewImage: MEDIA.capabilities.brandDesign.image,
    previewAlt: "Minimalist studio workspace and cart order flow",
  },
];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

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
    lastScrollY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const delta = y - lastScrollY.current;
      if (y < 120) {
        setHeaderHidden(false);
      } else if (delta > 10 && y > 180) {
        setHeaderHidden(true);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }
      lastScrollY.current = y;
    };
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

  const activePreview =
    MENU_ITEMS.find((item) => item.href === hoveredHref) ||
    MENU_ITEMS.find(
      (item) =>
        item.href === pathname ||
        (item.href !== "/" && pathname?.startsWith(`${item.href}/`))
    ) ||
    MENU_ITEMS[1];

  return (
    <>
      <header
        onFocusCapture={() => setHeaderHidden(false)}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ease-out ${
          headerHidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled || menuOpen
            ? isLight
              ? "bg-white/92 backdrop-blur-md border-b border-black/10"
              : "bg-[#0A0908]/92 backdrop-blur-md border-b border-white/10"
            : isLight
              ? "bg-gradient-to-b from-white/88 via-white/45 to-transparent border-b border-transparent"
              : "bg-gradient-to-b from-black/78 via-black/38 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between gap-3">
          {/* Kinetic Swiss-Editorial Moving Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0"
            aria-label="Web World Studio home"
            onClick={() => setMenuOpen(false)}
          >
            <StudioLogo markSize={34} />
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
                      className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[var(--accent)]"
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

      {/* Full-Screen Editorial Mega Menu with Hover Preview & Live Global Clocks */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="wws-mega-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0A0908] pt-24 pb-10 overflow-y-auto"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 min-h-[calc(100vh-8.5rem)] flex flex-col justify-between gap-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
                {/* Left: Numbered Oversized Links */}
                <div className="lg:col-span-6 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <p className="micro-label">Directory</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#9E988F]">
                      Hover to preview
                    </p>
                  </div>
                  <nav aria-label="Mega menu primary" className="flex flex-col">
                    {MENU_ITEMS.map((item, idx) => {
                      const isCurrent =
                        item.href === pathname ||
                        (item.href !== "/" &&
                          pathname?.startsWith(`${item.href}/`));
                      return (
                        <motion.div
                          key={item.href}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.02 * idx,
                            duration: 0.32,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="hairline-b"
                        >
                          <Link
                            href={item.href}
                            onMouseEnter={() => setHoveredHref(item.href)}
                            onFocus={() => setHoveredHref(item.href)}
                            onClick={() => setMenuOpen(false)}
                            className="group flex items-center justify-between py-2.5 sm:py-3"
                          >
                            <span className="flex items-baseline gap-4">
                              <span
                                className={`font-mono text-[11px] transition-colors ${
                                  isCurrent
                                    ? "text-[var(--accent)]"
                                    : "text-[#9E988F] group-hover:text-[var(--accent)]"
                                }`}
                              >
                                {item.index}
                              </span>
                              <span
                                className={`font-display font-semibold tracking-[-0.02em] text-2xl sm:text-4xl transition-all group-hover:translate-x-2 ${
                                  isCurrent
                                    ? "text-white"
                                    : "text-[#EAE8E4] group-hover:text-white"
                                }`}
                              >
                                {item.label}
                              </span>
                            </span>
                            <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors shrink-0" />
                          </Link>
                        </motion.div>
                      );
                    })}
                  </nav>
                </div>

                {/* Right: Live Editorial Preview Card + Discipline Links + Live Global Clocks */}
                <div className="lg:col-span-6 lg:pl-10 lg:hairline-l flex flex-col gap-8">
                  {/* Dynamic Hover Preview Card */}
                  <div className="hidden sm:block">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePreview.href}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="relative isolate rounded-xl overflow-hidden border border-white/15 bg-black aspect-[16/9] on-dark-media"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={activePreview.previewImage}
                          alt={activePreview.previewAlt}
                          className={`w-full h-full object-cover opacity-80 ${
                            activePreview.href === "/about"
                              ? "object-top"
                              : "object-center"
                          }`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
                        <div className="absolute inset-x-0 bottom-0 p-6 space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B06A]">
                            {activePreview.eyebrow}
                          </p>
                          <p className="font-display font-bold text-2xl text-white tracking-tight">
                            {activePreview.label}
                          </p>
                          <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-lg">
                            {activePreview.summary}
                          </p>
                          <Link
                            href={activePreview.href}
                            onClick={() => setMenuOpen(false)}
                            className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white underline underline-offset-4 hover:text-[#EAE8E4]"
                          >
                            <span>{activePreview.cta}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </Link>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Quick Service Disciplines */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="micro-label">Service Disciplines</p>
                      <Link
                        href="/quote"
                        onClick={() => setMenuOpen(false)}
                        className="text-xs font-medium text-[#EAE8E4] underline underline-offset-4 hover:text-white"
                      >
                        Request Custom Quote →
                      </Link>
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
                      {SERVICE_CATEGORIES.map((cat) => (
                        <li key={cat.id}>
                          <Link
                            href={`/services?category=${cat.id}`}
                            onClick={() => setMenuOpen(false)}
                            className="group flex items-center justify-between gap-2 py-1.5 text-xs sm:text-sm text-[#9E988F] hover:text-white transition-colors"
                          >
                            <span className="flex items-baseline gap-2.5 truncate">
                              <span className="font-mono text-[10px] opacity-60">
                                {cat.index}
                              </span>
                              <span className="truncate">{cat.title}</span>
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Live Global Desk Clocks */}
                  <div className="hairline-t pt-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="micro-label">Live Studio Desks</p>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#9E988F]">
                        24/7 Remote Overlap
                      </span>
                    </div>
                    <LiveGlobalClocks variant="compact" />
                  </div>
                </div>
              </div>

              {/* Bottom Utility Bar */}
              <div className="hairline-t pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#9E988F]">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={`mailto:${CONTACT_CONFIG.email}`}
                    className="text-white hover:underline underline-offset-4 font-medium"
                  >
                    {CONTACT_CONFIG.email}
                  </a>
                  <span className="hidden md:inline text-[#9E988F]/60">•</span>
                  <span className="hidden md:inline font-mono text-[11px]">
                    100% Ownership • 50/50 Milestones
                  </span>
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
