"use client";

import { CONTACT_CONFIG } from "@/config/contact";
import { trackEvent } from "@/lib/analytics";

export function FloatingWhatsApp() {
  return (
    <a
      href={CONTACT_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent.contactWhatsApp()}
      aria-label={`Chat on WhatsApp (${CONTACT_CONFIG.phoneDisplay})`}
      title={`WhatsApp ${CONTACT_CONFIG.phoneDisplay}`}
      className="fixed bottom-6 right-5 sm:right-7 z-40 group inline-flex items-center gap-2.5 rounded-full bg-[#0B0B0D]/90 backdrop-blur-md border border-white/15 hover:border-[#25D366]/70 shadow-[0_8px_32px_rgba(0,0,0,0.65)] pl-2.5 pr-3.5 sm:pr-4 py-2 transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* Original WhatsApp Icon SVG */}
      <span className="w-9 h-9 rounded-full bg-[#25D366] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(37,211,102,0.35)]">
        <svg
          viewBox="0 0 32 32"
          className="w-5 h-5 fill-white"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.6 4.47 1.72 6.41L3.1 29.06l6.82-1.78A12.76 12.76 0 0 0 16.01 28.8c7.07 0 12.8-5.73 12.8-12.8S23.08 3.2 16.01 3.2zm0 23.43c-1.91 0-3.79-.52-5.43-1.5l-.39-.23-4.05 1.06 1.08-3.95-.25-.41a10.6 10.6 0 0 1-1.63-5.6c0-5.86 4.77-10.63 10.65-10.63 5.87 0 10.64 4.77 10.64 10.63 0 5.87-4.77 10.63-10.62 10.63zm5.84-7.97c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.51-.16-.72.16-.21.32-.83 1.05-1.01 1.26-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6-.96-.85-1.6-1.91-1.79-2.23-.19-.32-.02-.49.14-.65.15-.15.32-.38.48-.56.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.74-.99-2.38-.26-.63-.53-.54-.72-.55h-.62c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67s1.15 3.1 1.31 3.31c.16.21 2.26 3.45 5.47 4.83.76.33 1.36.53 1.82.68.77.24 1.46.21 2.01.13.61-.09 1.9-.78 2.17-1.53.27-.75.27-1.39.19-1.53-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </span>
      <span className="hidden sm:flex flex-col text-left leading-tight">
        <span className="text-[10px] uppercase tracking-[0.14em] text-[#8E8E93] group-hover:text-[#25D366] transition-colors">
          WhatsApp
        </span>
        <span className="text-xs font-medium text-white">Chat Now</span>
      </span>
    </a>
  );
}

