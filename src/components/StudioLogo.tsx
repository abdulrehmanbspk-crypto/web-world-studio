"use client";

import { CONTACT_CONFIG } from "@/config/contact";

interface StudioMarkProps {
  size?: number;
  className?: string;
}

/**
 * Kinetic Swiss-editorial geometric monogram for Web World Studio.
 * Precision grid-aligned bars gently modulate on an architectural cubic-bezier
 * curve while a single sapphire signal node glides along the baseline track.
 * Uses currentColor so it flips cleanly across Dark & White modes.
 */
export function StudioMark({ size = 34, className = "" }: StudioMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={`wws-logo-mark shrink-0 ${className}`}
    >
      {/* Subtle hairline architectural frame */}
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="7"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
        className="wws-logo-frame"
      />
      {/* Corner registration ticks */}
      <path
        d="M1 8V5a4 4 0 0 1 4-4h3M32 1h3a4 4 0 0 1 4 4v3M39 32v3a4 4 0 0 1-4 4h-3M8 39H5a4 4 0 0 1-4-4v-3"
        stroke="currentColor"
        strokeOpacity="0.58"
        strokeWidth="1.25"
        strokeLinecap="round"
        className="wws-logo-ticks"
      />

      {/* Modular kinetic W-bars */}
      <g fill="currentColor">
        <rect
          x="8.5"
          y="10.5"
          width="3.6"
          height="14.5"
          rx="1.8"
          className="wws-bar wws-bar-1"
        />
        <rect
          x="14.2"
          y="14"
          width="3.4"
          height="11"
          rx="1.7"
          className="wws-bar wws-bar-2"
        />
        <rect
          x="19.8"
          y="10.5"
          width="3.6"
          height="14.5"
          rx="1.8"
          className="wws-bar wws-bar-3"
        />
        <rect
          x="25.5"
          y="14"
          width="3.4"
          height="11"
          rx="1.7"
          className="wws-bar wws-bar-4"
        />
      </g>

      {/* Baseline rail + moving signal node */}
      <line
        x1="8.5"
        y1="30.2"
        x2="31.5"
        y2="30.2"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle
        cx="11.5"
        cy="30.2"
        r="2.4"
        fill="#2861C5"
        className="wws-signal-node"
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
  markSize = 34,
  showWordmark = true,
  showFullOnMobile = false,
  showTagline = false,
  className = "",
}: StudioLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 group ${className}`}>
      <StudioMark size={markSize} className="text-white" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="flex items-center gap-2.5">
            <span className="font-display font-extrabold tracking-[-0.03em] text-white text-[15px] sm:text-[17px]">
              {CONTACT_CONFIG.shortMark}
            </span>
            <span
              className={`h-3.5 w-px bg-white/25 ${
                showFullOnMobile ? "inline-block" : "hidden sm:inline-block"
              }`}
            />
            <span
              className={`text-[11px] font-medium uppercase tracking-[0.2em] text-[#EAE8E4]/85 group-hover:text-white transition-colors whitespace-nowrap ${
                showFullOnMobile ? "inline-block" : "hidden sm:inline-block"
              }`}
            >
              {CONTACT_CONFIG.brandName}
            </span>
          </span>
          {showTagline && (
            <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9E988F]">
              Global Digital Agency • EST / GMT / GST / PKT
            </span>
          )}
        </span>
      )}
    </span>
  );
}

export default StudioLogo;
