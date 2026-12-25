"use client";

import { useId, useRef, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Sparkles } from "lucide-react";
import type { Variants } from "framer-motion";
import { TimelineContent } from "@/components/ui/timeline-animation";
import { VerticalCutReveal } from "@/components/ui/vertical-cut-reveal";

export interface AboutSocialLink {
  label: string;
  href: string;
  icon: ReactNode;
}

export interface AboutInlineStat {
  value: string;
  label: string;
}

export interface AboutSection3Props {
  eyebrow?: string;
  headingAs?: "h1" | "h2";
  headline?: string;
  paragraphs?: string[];
  imageSrc?: string;
  imageAlt?: string;
  mediaSlotTitle?: string;
  mediaSlotHint?: string;
  inlineStats?: AboutInlineStat[];
  highlightStat?: { value: string; label: string };
  highlightSubStat?: { value: string; label: string };
  brandMarkText?: string;
  brandSubtitle?: string;
  ctaPrompt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  socialLinks?: AboutSocialLink[];
  className?: string;
}

const DEFAULT_SOCIAL_LINKS: AboutSocialLink[] = [
  {
    label: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3.01 14.33 3.01C11.9 3.01 10.24 4.49 10.24 7.21V9.6H7.5V12.8H10.24V21H13.5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.9" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
      </svg>
    ),
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.38 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.46 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z" />
      </svg>
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
        <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
      </svg>
    ),
  },
];

const DEFAULT_INLINE_STATS: AboutInlineStat[] = [
  { value: "UK & UAE", label: "primary markets" },
  { value: "$90–$1.2K", label: "transparent scopes" },
];

const DEFAULT_PARAGRAPHS = [
  "Ambitious founders rarely stall from lack of ideas—they lose momentum juggling separate web contractors, slow designers, disconnected ad buyers, and broken checkout compliance.",
  "At Web Word Studio, your web engineering, UI/UX design, paid acquisition, lifecycle email flows, and international payment rails move together inside one coordinated sprint.",
];

export default function AboutSection3({
  eyebrow = "WHO WE ARE",
  headingAs = "h2",
  headline = "One Execution Unit Built for Measurable Growth.",
  paragraphs = DEFAULT_PARAGRAPHS,
  imageSrc,
  imageAlt = "Web Word Studio agency leadership and workspace",
  mediaSlotTitle = "Agency Leadership & Workspace Photo Slot",
  mediaSlotHint = "Reserved inverted-cutout frame for verified studio & team photography.",
  inlineStats = DEFAULT_INLINE_STATS,
  highlightStat = { value: "7 Core", label: "services" },
  highlightSubStat = { value: "100%", label: "human execution" },
  brandMarkText = "WWS",
  brandSubtitle = "Web Word Studio | UK & UAE Digital Agency",
  ctaPrompt = "Ready to align design, engineering, ads, and payments under one team?",
  ctaLabel = "LET'S COLLABORATE",
  ctaHref = "/quote",
  socialLinks = DEFAULT_SOCIAL_LINKS,
  className = "",
}: AboutSection3Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const uniqueId = useId().replace(/:/g, "");
  const clipId = `clip-inverted-${uniqueId}`;
  const gradId = `wws-grad-${uniqueId}`;

  const revealVariants: Variants = {
    hidden: {
      filter: "blur(8px)",
      y: -14,
      opacity: 0,
    },
    visible: (i: number) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: Math.min(i * 0.08, 0.72),
        duration: 0.48,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const scaleVariants: Variants = {
    hidden: {
      filter: "blur(8px)",
      opacity: 0,
    },
    visible: (i: number) => ({
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: Math.min(i * 0.08, 0.45),
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  const HeadingTag = headingAs;

  return (
    <section
      ref={sectionRef}
      className={`bg-white px-6 py-16 text-[#111827] lg:px-8 lg:py-24 ${className}`}
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Notched Visual Frame */}
        <div className="relative">
          {/* Header row: stacks above SVG on mobile, floats inside top-left notch on lg+ */}
          <div className="mb-4 flex items-center justify-between gap-4 lg:absolute lg:top-1.5 lg:left-0 lg:z-10 lg:mb-0 lg:w-[82%] lg:pr-4">
            <div className="flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 text-[#1E3A8A]"
                strokeWidth={1.8}
                aria-hidden="true"
              />
              <TimelineContent
                as="span"
                animationNum={0}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="text-xs font-semibold tracking-widest text-[#4B5563] uppercase"
              >
                {eyebrow}
              </TimelineContent>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3">
              {socialLinks.map((social, idx) => (
                <TimelineContent
                  key={social.label}
                  as="a"
                  animationNum={idx}
                  timelineRef={sectionRef}
                  customVariants={revealVariants}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F3F4F6] text-[#111827] transition-colors hover:border-[#1E3A8A]/40 hover:bg-[#1E3A8A] hover:text-white"
                >
                  {social.icon}
                </TimelineContent>
              ))}
            </div>
          </div>

          {/* Inverted-Corner Clipped Showcase Frame */}
          <TimelineContent
            as="figure"
            animationNum={2}
            timelineRef={sectionRef}
            customVariants={scaleVariants}
            className="relative"
          >
            <svg
              className="block h-auto w-full"
              viewBox="0 0 100 40"
              role="img"
              aria-label={imageSrc ? imageAlt : mediaSlotTitle}
            >
              <defs>
                <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                  <path d="M0.0998072 1H0.422076H0.749756C0.767072 1 0.774207 0.961783 0.77561 0.942675V0.807325C0.777053 0.743631 0.791844 0.731953 0.799059 0.734076H0.969813C0.996268 0.730255 1.00088 0.693206 0.999875 0.675159V0.0700637C0.999875 0.0254777 0.985045 0.00477707 0.977629 0H0.902473C0.854975 0 0.890448 0.138535 0.850165 0.138535H0.0204424C0.00408849 0.142357 0 0.180467 0 0.199045V0.410828C0 0.449045 0.0136283 0.46603 0.0204424 0.469745H0.0523086C0.0696245 0.471019 0.0735527 0.497877 0.0733523 0.511146V0.915605C0.0723903 0.983121 0.090588 1 0.0998072 1Z" />
                </clipPath>
                <radialGradient id={gradId} cx="78%" cy="24%" r="72%">
                  <stop offset="0%" stopColor="#1E3A8A" stopOpacity="0.95" />
                  <stop offset="52%" stopColor="#0F172A" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#0A0D14" stopOpacity="1" />
                </radialGradient>
              </defs>

              {imageSrc ? (
                <image
                  clipPath={`url(#${clipId})`}
                  preserveAspectRatio="xMidYMid slice"
                  width="100"
                  height="40"
                  href={imageSrc}
                />
              ) : (
                <g clipPath={`url(#${clipId})`}>
                  <rect width="100" height="40" fill={`url(#${gradId})`} />
                  <circle cx="18" cy="34" r="14" fill="#F97316" fillOpacity="0.16" />
                  <circle cx="84" cy="10" r="16" fill="#2563EB" fillOpacity="0.22" />
                  {/* Subtle editorial architectural lines */}
                  <line x1="0" y1="14" x2="100" y2="14" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.15" />
                  <line x1="0" y1="27" x2="100" y2="27" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.15" />
                  <line x1="25" y1="0" x2="25" y2="40" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.15" />
                  <line x1="50" y1="0" x2="50" y2="40" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.15" />
                  <line x1="75" y1="0" x2="75" y2="40" stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="0.15" />
                </g>
              )}
            </svg>

            {/* Centered editorial slot label when no real photo is supplied */}
            {!imageSrc && (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-blue-200 backdrop-blur-sm sm:h-11 sm:w-11">
                  <Camera className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="mt-2.5 text-xs font-semibold text-white sm:text-sm">
                  {mediaSlotTitle}
                </p>
                <p className="mt-1 hidden max-w-sm text-xs text-slate-300/90 sm:block">
                  {mediaSlotHint}
                </p>
              </div>
            )}

            {/* Floating Bottom-Right Cutout Stat (Desktop sits cleanly inside SVG notch) */}
            <div className="mt-4 flex flex-row-reverse items-center justify-between gap-4 lg:absolute lg:right-0 lg:bottom-0 lg:mt-0 lg:w-[21%] lg:flex-col lg:items-end lg:justify-end lg:pb-1">
              <TimelineContent
                as="div"
                animationNum={4}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="flex items-baseline gap-2"
              >
                <span className="display-tight text-2xl font-bold text-[#1E3A8A] sm:text-3xl xl:text-4xl">
                  {highlightStat.value}
                </span>
                <span className="text-xs font-semibold tracking-wider text-[#4B5563] uppercase sm:text-sm">
                  {highlightStat.label}
                </span>
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={5}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="flex items-center gap-1.5 text-xs sm:text-sm"
              >
                <span className="font-bold text-[#1E3A8A]">
                  {highlightSubStat.value}
                </span>
                <span className="text-[#4B5563]">{highlightSubStat.label}</span>
              </TimelineContent>
            </div>
          </TimelineContent>

          {/* Bottom-Left Inline Stats Strip */}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#E5E7EB] pb-6 text-xs sm:text-sm lg:mt-4 lg:pr-[24%]">
            {inlineStats.map((stat, idx) => (
              <TimelineContent
                key={stat.label}
                as="div"
                animationNum={3 + idx}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="flex items-center gap-2"
              >
                <span className="font-bold text-[#1E3A8A]">{stat.value}</span>
                <span className="text-[#4B5563]">{stat.label}</span>
                {idx < inlineStats.length - 1 && (
                  <span className="ml-2 text-[#CBD5E1]" aria-hidden="true">
                    |
                  </span>
                )}
              </TimelineContent>
            ))}
          </div>
        </div>

        {/* Main Content Split */}
        <div className="mt-10 grid gap-10 md:grid-cols-3 lg:gap-12">
          <div className="md:col-span-2">
            <HeadingTag className="display-tight mb-7 text-3xl leading-[1.08] font-bold text-[#111827] sm:text-4xl lg:text-5xl">
              <VerticalCutReveal
                splitBy="words"
                staggerDuration={0.055}
                staggerFrom="first"
                reverse={true}
                transition={{
                  type: "spring",
                  stiffness: 240,
                  damping: 28,
                  delay: 0.2,
                }}
              >
                {headline}
              </VerticalCutReveal>
            </HeadingTag>

            <div className="grid gap-6 text-[#4B5563] sm:grid-cols-2 lg:gap-8">
              {paragraphs.map((text, idx) => (
                <TimelineContent
                  key={text}
                  as="p"
                  animationNum={6 + idx}
                  timelineRef={sectionRef}
                  customVariants={revealVariants}
                  className="text-sm leading-relaxed sm:text-base"
                >
                  {text}
                </TimelineContent>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between md:col-span-1 md:items-end md:text-right">
            <div>
              <TimelineContent
                as="div"
                animationNum={7}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="display-tight text-2xl font-bold text-[#1E3A8A]"
              >
                {brandMarkText}
              </TimelineContent>
              <TimelineContent
                as="div"
                animationNum={8}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="mt-1 text-sm text-[#4B5563]"
              >
                {brandSubtitle}
              </TimelineContent>
            </div>

            <div className="mt-8 md:mt-10">
              <TimelineContent
                as="p"
                animationNum={9}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="mb-5 max-w-xs text-sm font-medium leading-relaxed text-[#111827] md:ml-auto"
              >
                {ctaPrompt}
              </TimelineContent>

              <TimelineContent
                as="div"
                animationNum={10}
                timelineRef={sectionRef}
                customVariants={revealVariants}
                className="flex md:justify-end"
              >
                <Link
                  href={ctaHref}
                  className="group inline-flex w-fit items-center gap-2 rounded-full bg-[#0A0D14] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:gap-3 hover:bg-[#1E3A8A]"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </TimelineContent>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
