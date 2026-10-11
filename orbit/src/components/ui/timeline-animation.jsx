"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export function TimelineContent({
  as = "div",
  animationNum = 0,
  timelineRef,
  customVariants,
  className = "",
  children,
  ...props
}) {
  const localRef = useRef(null);
  const targetRef = timelineRef || localRef;
  const isInView = useInView(targetRef, { once: true, margin: "-60px" });

  const defaultVariants = {
    visible: (i = 0) => ({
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
  const Component = motion[as] || motion.div;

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
