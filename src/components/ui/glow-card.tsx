"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface GlowCardProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  as?: "article" | "div" | "section";
  featured?: boolean;
}

/**
 * Precision cursor-tracking hairline glow card.
 * Updates CSS custom properties (--mx, --my) directly via RAF — zero React re-renders.
 * Uses active theme tokens instead of hardcoded neon AI-slop gradients.
 */
export function GlowCard({
  children,
  as: Tag = "article",
  featured = false,
  className = "",
  ...rest
}: GlowCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const pendingCoords = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => {
      mq.removeEventListener("change", update);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const enabled = finePointer && !prefersReducedMotion;

  const handleMouseEnter = () => {
    if (!enabled || !cardRef.current) return;
    rectRef.current = cardRef.current.getBoundingClientRect();
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (!enabled || !cardRef.current) return;
    const rect =
      rectRef.current ?? cardRef.current.getBoundingClientRect();
    pendingCoords.current = {
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    };

    if (rafRef.current === null) {
      rafRef.current = requestAnimationFrame(() => {
        if (cardRef.current && pendingCoords.current) {
          cardRef.current.style.setProperty("--mx", `${pendingCoords.current.x}px`);
          cardRef.current.style.setProperty("--my", `${pendingCoords.current.y}px`);
        }
        rafRef.current = null;
      });
    }
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
  };

  return (
    <Tag
      ref={cardRef as React.RefObject<never>}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glow-card group relative overflow-hidden ${
        featured ? "glow-card-featured" : ""
      } ${className}`}
      {...rest}
    >
      {/* Subtle theme-driven surface sheen */}
      {enabled && (
        <div
          aria-hidden="true"
          className="glow-card-spotlight pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      )}
      <div className="relative z-10">{children}</div>
    </Tag>
  );
}
