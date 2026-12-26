"use client";

import { CONTACT_CONFIG } from "@/config/contact";

interface StudioMarkProps {
  size?: number;
  className?: string;
  staticMode?: boolean;
}

/**
 * Iconic chamfered architectural WWS monogram emblem.
 * Features a faceted seal frame, continuous precision-mitered W geometry,
 * inlaid champagne-gold center chevron sheen, subtle orbital meridian ("World"),
 * and floating keystone diamond crown. Uses currentColor + CSS --accent so it
 * adapts flawlessly across Dark Obsidian and Light Alabaster themes.
 */
export function StudioMark({
  size = 36,
  className = "",
  staticMode = false,
}: StudioMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={`wws-logo-mark shrink-0 ${staticMode ? "wws-logo-static" : ""} ${className}`}
    >
      {/* Chamfered outer architectural seal */}
      <path
        d="M11 3H37L45 11V37L37 45H11L3 37V11L11 3Z"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="1.25"
        className="wws-logo-frame"
      />

      {/* Corner registration accents */}
      <path
        d="M15 3H11L3 11V15M33 3H37L45 11V15M45 33V37L37 45H33M15 45H11L3 37V33"
        stroke="var(--accent)"
        strokeOpacity="0.72"
        strokeWidth="1.5"
        strokeLinecap="square"
        className="wws-logo-ticks"
      />

      {/* Subtle orbital meridian representing global reach */}
      <ellipse
        cx="24"
        cy="26"
        rx="16.5"
        ry="5.5"
        stroke="var(--accent)"
        strokeOpacity="0.24"
        strokeWidth="1"
        className="wws-meridian"
      />

      {/* Primary sculpted mitered W monogram */}
      <path
        d="M10.5 17L17.3 35L24 19L30.7 35L37.5 17"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className="wws-monogram-primary"
      />

      {/* Inlaid champagne-gold kinetic sweep along inner chevron */}
      <path
        d="M17.3 35L24 19L30.7 35"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeLinecap="square"
        strokeLinejoin="miter"
        strokeDasharray="44"
        className="wws-monogram-sheen"
      />

      {/* Floating keystone crown diamond */}
      <polygon
        points="24,8 27,11 24,14 21,11"
        fill="var(--accent)"
        className="wws-apex-diamond"
      />
    </svg>
  );
}

interface StudioLogoProps {
  markSize?: number;
  showWordmark?: boolean;
  showFullOnMobile?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function StudioLogo({
  markSize = 36,
  showWordmark = true,
  showFullOnMobile = false,
  showTagline = false,
  className = "",
}: StudioLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3.5 group ${className}`}>
      <StudioMark size={markSize} className="text-white" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="flex items-center gap-2.5">
            <span className="font-display font-extrabold tracking-[-0.02em] text-white text-[15px] sm:text-[17px]">
              {CONTACT_CONFIG.shortMark}
            </span>
            <span
              className={`h-3.5 w-px bg-[var(--accent-border)] ${
                showFullOnMobile ? "inline-block" : "hidden sm:inline-block"
              }`}
            />
            <span
              className={`text-[11px] font-medium uppercase tracking-[0.22em] text-[#EAE8E4]/90 group-hover:text-white transition-colors whitespace-nowrap ${
                showFullOnMobile ? "inline-block" : "hidden sm:inline-block"
              }`}
            >
              {CONTACT_CONFIG.brandName}
            </span>
          </span>
          {showTagline && (
            <span className="mt-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent)]">
              Global Digital Agency • EST / GMT / GST / PKT
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export default StudioLogo;
