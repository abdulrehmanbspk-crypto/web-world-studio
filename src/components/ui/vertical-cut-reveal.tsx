"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Transition,
} from "framer-motion";

export interface VerticalCutRevealProps {
  children: string;
  splitBy?: "words" | "characters" | "lines";
  staggerDuration?: number;
  staggerFrom?: "first" | "last" | "center";
  reverse?: boolean;
  transition?: Transition;
  containerClassName?: string;
  wordLevelClassName?: string;
  elementLevelClassName?: string;
  autoStart?: boolean;
}

export function VerticalCutReveal({
  children,
  splitBy = "words",
  staggerDuration = 0.06,
  staggerFrom = "first",
  reverse = false,
  transition = {
    type: "spring",
    stiffness: 240,
    damping: 28,
    delay: 0.25,
  },
  containerClassName = "",
  wordLevelClassName = "",
  elementLevelClassName = "",
  autoStart = true,
}: VerticalCutRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const prefersReducedMotion = useReducedMotion();

  const segments = useMemo(() => {
    if (splitBy === "lines") return children.split("\n");
    if (splitBy === "characters") return Array.from(children);
    return children.split(" ");
  }, [children, splitBy]);

  const getStaggerDelay = (index: number) => {
    const total = segments.length;
    if (staggerFrom === "last") return (total - 1 - index) * staggerDuration;
    if (staggerFrom === "center") {
      const center = (total - 1) / 2;
      return Math.abs(center - index) * staggerDuration;
    }
    return index * staggerDuration;
  };

  const shouldAnimate = autoStart && isInView;
  const baseDelay =
    typeof transition === "object" && transition && "delay" in transition && typeof transition.delay === "number"
      ? transition.delay
      : 0;

  if (prefersReducedMotion) {
    return (
      <span ref={ref} className={`inline ${containerClassName}`}>
        {children}
      </span>
    );
  }

  return (
    <span
      ref={ref}
      className={`inline-flex flex-wrap ${splitBy === "lines" ? "flex-col" : ""} ${containerClassName}`}
    >
      <span className="sr-only">{children}</span>
      {segments.map((segment, index) => {
        const trailingSpace =
          splitBy === "words" && index < segments.length - 1 ? "\u00A0" : "";

        return (
          <span
            key={`${segment}-${index}`}
            aria-hidden="true"
            className={`inline-flex overflow-hidden ${wordLevelClassName}`}
          >
            <motion.span
              className={`inline-block will-change-transform ${elementLevelClassName}`}
              initial={{ y: reverse ? "-105%" : "105%", opacity: 0 }}
              animate={
                shouldAnimate
                  ? { y: 0, opacity: 1 }
                  : { y: reverse ? "-105%" : "105%", opacity: 0 }
              }
              transition={{
                ...transition,
                delay: baseDelay + getStaggerDelay(index),
              }}
            >
              {segment === " " ? "\u00A0" : segment}
              {trailingSpace}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
