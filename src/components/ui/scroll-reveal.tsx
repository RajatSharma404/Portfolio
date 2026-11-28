"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "framer-motion";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export interface ScrollRevealProps extends Omit<HTMLMotionProps<"div">, "initial" | "whileInView" | "viewport"> {
  children: React.ReactNode;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/**
 * GPU-composited scroll-triggered reveal wrapper (animates transform + opacity only).
 * Falls back immediately to static rendering when prefers-reduced-motion is active.
 */
export function ScrollReveal({
  children,
  direction = "up",
  distance = 22,
  delay = 0,
  duration = 0.52,
  className,
  ...rest
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const offset =
    direction === "up"
      ? { y: distance, x: 0 }
      : direction === "down"
        ? { y: -distance, x: 0 }
        : direction === "left"
          ? { x: distance, y: 0 }
          : direction === "right"
            ? { x: -distance, y: 0 }
            : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration,
        delay,
        ease: ARCHITECTURAL_EASE,
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
  initialDelay?: number;
  inView?: boolean;
}

/**
 * Coordinates staggered entrance across child StaggerItem elements.
 */
export function StaggerContainer({
  children,
  className,
  staggerDelay = 0.06,
  initialDelay = 0.04,
  inView = true,
}: StaggerContainerProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: initialDelay,
      },
    },
  };

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      {...(inView
        ? {
            whileInView: "visible",
            viewport: { once: true, amount: "some" },
          }
        : { animate: "visible" })}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  distance = 16,
}: {
  children: React.ReactNode;
  className?: string;
  distance?: number;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const itemVariants = {
    hidden: { opacity: 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: ARCHITECTURAL_EASE,
      },
    },
  };

  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}
