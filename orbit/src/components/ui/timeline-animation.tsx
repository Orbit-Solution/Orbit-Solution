"use client";

import React, { useRef, ElementType } from "react";
import { motion, useInView, Variants } from "framer-motion";

export interface TimelineContentProps extends React.HTMLAttributes<HTMLElement> {
  as?: ElementType;
  animationNum?: number;
  timelineRef?: React.RefObject<HTMLElement | null>;
  customVariants?: Variants;
  className?: string;
  children?: React.ReactNode;
}

export function TimelineContent({
  as = "div",
  animationNum = 0,
  timelineRef,
  customVariants,
  className = "",
  children,
  ...props
}: TimelineContentProps) {
  const localRef = useRef<HTMLElement>(null);
  const targetRef = timelineRef || localRef;
  const isInView = useInView(targetRef as React.RefObject<HTMLElement>, { once: true, margin: "-60px" });

  const defaultVariants: Variants = {
    visible: (i: number = 0) => ({
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        delay: i * 0.15,
        duration: 0.5,
      },
    }),
    hidden: {
      filter: "blur(10px)",
      y: -20,
      opacity: 0,
    },
  };

  const variants = customVariants || defaultVariants;
  const Component = (motion as any)[as as string] || motion.div;

  return (
    <Component
      ref={timelineRef ? undefined : localRef}
      custom={animationNum}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}

export default TimelineContent;
