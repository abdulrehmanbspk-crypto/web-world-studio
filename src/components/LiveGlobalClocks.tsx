"use client";

import { useSyncExternalStore } from "react";

interface ClockDesk {
  city: string;
  regionLabel: string;
  code: string;
  timeZone: string;
  note: string;
  isHQ?: boolean;
}

const CLOCK_DESKS: ClockDesk[] = [
  {
    city: "New York",
    regionLabel: "United States",
    code: "EST / EDT",
    timeZone: "America/New_York",
    note: "Client overlap & US LLC / SaaS desk",
  },
  {
    city: "London",
    regionLabel: "United Kingdom",
    code: "GMT / BST",
    timeZone: "Europe/London",
    note: "UK & EU engineering coverage",
  },
  {
    city: "Dubai",
    regionLabel: "UAE • KSA • Oman",
    code: "GST",
    timeZone: "Asia/Dubai",
    note: "GCC commerce & paid social desk",
  },
  {
    city: "Wah Cantt",
    regionLabel: "HQ • Pakistan",
    code: "PKT",
    timeZone: "Asia/Karachi",
    note: "Physical studio 12 PM – 12 AM PKT",
    isHQ: true,
  },
];

let currentMinuteTick = Math.floor(Date.now() / 30000);
const listeners = new Set<() => void>();
let intervalId: number | null = null;

function subscribe(callback: () => void) {
  listeners.add(callback);
  if (typeof window !== "undefined" && intervalId === null) {
    intervalId = window.setInterval(() => {
      const next = Math.floor(Date.now() / 30000);
      if (next !== currentMinuteTick) {
        currentMinuteTick = next;
        listeners.forEach((cb) => cb());
      }
    }, 10000);
  }
  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && intervalId !== null) {
      window.clearInterval(intervalId);
      intervalId = null;
    }
  };
}

function getSnapshot() {
  return currentMinuteTick;
}

function getServerSnapshot() {
  return -1;
}

function formatDeskTime(timeZone: string, tick: number) {
  if (tick < 0) {
    return { time: "--:--", status: "24/7 Remote", isPhysicalOpen: false, isBusinessHours: false };
  }
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(now);

  const hour24 = Number(
    new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      hour12: false,
    }).format(now)
  );

  // Wah Cantt HQ physical studio meetings: 12:00 PM – 12:00 AM PKT (hours 12..23)
  if (timeZone === "Asia/Karachi") {
    const isPhysicalOpen = hour24 >= 12 && hour24 <= 23;
    return {
      time,
      status: isPhysicalOpen ? "Studio Open" : "Remote 24/7",
      isPhysicalOpen,
      isBusinessHours: isPhysicalOpen,
    };
  }

  // Regional business-hour awareness for US, UK, GCC
  const isBusinessHours = hour24 >= 9 && hour24 < 18;
  return {
    time,
    status: isBusinessHours ? "Peak Overlap" : "Remote 24/7",
    isPhysicalOpen: false,
    isBusinessHours,
  };
}

interface LiveGlobalClocksProps {
  variant?: "compact" | "grid";
  className?: string;
}

/**
 * Live world clocks synced to real IANA time zones.
 * Uses aria-live="off" so screen readers are never interrupted by time ticks.
 */
export function LiveGlobalClocks({
  variant = "compact",
  className = "",
}: LiveGlobalClocksProps) {
  const tick = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  if (variant === "grid") {
    return (
      <div
        aria-label="Live global operating times"
        aria-live="off"
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}
      >
        {CLOCK_DESKS.map((desk) => {
          const { time, status, isPhysicalOpen, isBusinessHours } =
            formatDeskTime(desk.timeZone, tick);
          const highlight = isPhysicalOpen || isBusinessHours;

          return (
            <div
              key={desk.city}
              className="rounded-lg border border-white/10 bg-[#141311] p-5 sm:p-6 flex flex-col justify-between gap-5 hover:border-white/25 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-display font-bold text-lg text-white leading-tight">
                    {desk.city}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9E988F] mt-0.5">
                    {desk.regionLabel}
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#9E988F] shrink-0">
                  {desk.code}
                </span>
              </div>

              <p
                suppressHydrationWarning
                className="font-mono text-2xl sm:text-3xl font-medium tracking-tight text-white tabular-nums"
              >
                {time}
              </p>

              <div className="pt-3 hairline-t space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em]">
                  <span className="relative flex h-2 w-2 shrink-0">
                    {highlight && (
                      <span
                        className={`wws-live-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                          isPhysicalOpen ? "bg-emerald-400" : "bg-[var(--accent)]"
                        }`}
                      />
                    )}
                    <span
                      className={`relative inline-flex rounded-full h-2 w-2 ${
                        isPhysicalOpen
                          ? "bg-emerald-400"
                          : isBusinessHours
                            ? "bg-[var(--accent)]"
                            : "bg-white/40"
                      }`}
                    />
                  </span>
                  <span
                    className={
                      isPhysicalOpen ? "text-emerald-200" : "text-[#EAE8E4]"
                    }
                  >
                    {status}
                  </span>
                </div>
                <p className="text-xs text-[#9E988F] leading-snug">
                  {desk.note}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div
      aria-label="Live studio clocks"
      aria-live="off"
      className={`grid grid-cols-2 sm:grid-cols-4 gap-3 ${className}`}
    >
      {CLOCK_DESKS.map((desk) => {
        const { time, isPhysicalOpen, isBusinessHours } = formatDeskTime(
          desk.timeZone,
          tick
        );
        return (
          <div
            key={desk.city}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 space-y-1"
          >
            <div className="flex items-center justify-between gap-1.5">
              <span className="text-[11px] font-medium text-white truncate">
                {desk.city}
              </span>
              <span
                className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                  isPhysicalOpen
                    ? "bg-emerald-400"
                    : isBusinessHours
                      ? "bg-[var(--accent)]"
                      : "bg-white/35"
                }`}
                title={
                  isPhysicalOpen
                    ? "Studio open for physical meetings"
                    : "24/7 remote desk active"
                }
              />
            </div>
            <p
              suppressHydrationWarning
              className="font-mono text-xs sm:text-[13px] text-[#EAE8E4] tabular-nums"
            >
              {time}
            </p>
          </div>
        );
      })}
    </div>
  );
}
