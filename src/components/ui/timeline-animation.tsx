"use client";

import type { ComponentPropsWithoutRef, ReactNode, RefObject } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";

const MOTION_TAGS = {
  div: motion.div,
  span: motion.span,
  a: motion.a,
  button: motion.button,
  figure: motion.figure,
  h1: motion.h1,
  h2: motion.h2,
  p: motion.p,
  section: motion.section,
  article: motion.article,
} as const;

export type TimelineTag = keyof typeof MOTION_TAGS;

const DEFAULT_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: -16,
    filter: "blur(8px)",
  },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      delay: Math.min(i * 0.08, 0.72),
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export type TimelineContentProps<T extends TimelineTag = "div"> = {
  as?: T;
  animationNum: number;
  timelineRef: RefObject<HTMLElement | null>;
  customVariants?: Variants;
  once?: boolean;
  className?: string;
  children?: ReactNode;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "children" | "className" | "onAnimationStart" | "onDrag" | "onDragEnd" | "onDragStart"
>;

export function TimelineContent<T extends TimelineTag = "div">({
  as,
  animationNum,
  timelineRef,
  customVariants = DEFAULT_VARIANTS,
  once = true,
  className,
  children,
  ...rest
}: TimelineContentProps<T>) {
  const isInView = useInView(timelineRef, { once, amount: 0.15 });
  const prefersReducedMotion = useReducedMotion();
  const tag = (as ?? "div") as TimelineTag;
  const MotionTag = MOTION_TAGS[tag] as typeof motion.div;

  if (prefersReducedMotion) {
    const props = rest as Record<string, unknown>;
    return (
      <MotionTag
        className={className}
        initial={false}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        {...props}
      >
        {children}
      </MotionTag>
    );
  }

  const props = rest as Record<string, unknown>;
  return (
    <MotionTag
      className={className}
      custom={animationNum}
      variants={customVariants}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
