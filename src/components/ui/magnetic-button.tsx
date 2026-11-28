"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export interface MagneticButtonProps {
  children: React.ReactNode;
  strength?: number;
  innerStrength?: number;
  className?: string;
}

/**
 * Tactile spring-physics magnetic wrapper for primary CTAs.
 * Strictly disabled on coarse/touch pointers and prefers-reduced-motion.
 * Caches bounding rect on pointerenter to avoid per-frame layout thrashing.
 */
export function MagneticButton({
  children,
  strength = 0.28,
  innerStrength = 0.14,
  className,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const innerRawX = useMotionValue(0);
  const innerRawY = useMotionValue(0);

  const springConfig = { stiffness: 320, damping: 22, mass: 0.25 };
  const x = useSpring(rawX, springConfig);
  const y = useSpring(rawY, springConfig);
  const innerX = useSpring(innerRawX, springConfig);
  const innerY = useSpring(innerRawY, springConfig);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const enabled = finePointer && !prefersReducedMotion;

  const handleMouseEnter = () => {
    if (!enabled || !wrapperRef.current) return;
    rectRef.current = wrapperRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!enabled) return;
    const rect =
      rectRef.current ?? wrapperRef.current?.getBoundingClientRect() ?? null;
    if (!rect) return;

    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(offsetX * strength);
    rawY.set(offsetY * strength);
    innerRawX.set(offsetX * innerStrength);
    innerRawY.set(offsetY * innerStrength);
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
    rawX.set(0);
    rawY.set(0);
    innerRawX.set(0);
    innerRawY.set(0);
  };

  if (!enabled) {
    return <div className={className ? `inline-block ${className}` : "inline-block"}>{children}</div>;
  }

  return (
    <motion.div
      ref={wrapperRef}
      style={{ x, y }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className ? `inline-block will-transform ${className}` : "inline-block will-transform"}
      data-cursor="magnetic"
    >
      <motion.div style={{ x: innerX, y: innerY }} className="will-transform">
        {children}
      </motion.div>
    </motion.div>
  );
}
