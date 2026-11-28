"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Subtle desktop-only radial spotlight following the pointer over the editor viewport.
 * Direct DOM variable updates inside requestAnimationFrame (zero re-renders).
 */
export function CursorSpotlight({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const prefersReducedMotion = useReducedMotion();
  const layerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) return;
    const mq = window.matchMedia("(pointer: fine)");
    if (!mq.matches) return;

    const container = containerRef.current;
    const layer = layerRef.current;
    if (!container || !layer) return;

    let rafId: number | null = null;
    let latestX = 0;
    let latestY = 0;
    let cachedRect = container.getBoundingClientRect();

    const updateRect = () => {
      cachedRect = container.getBoundingClientRect();
    };

    const handleMove = (e: MouseEvent) => {
      latestX = e.clientX - cachedRect.left;
      latestY = e.clientY - cachedRect.top + container.scrollTop;
      if (rafId === null) {
        rafId = requestAnimationFrame(() => {
          layer.style.setProperty("--spot-x", `${latestX}px`);
          layer.style.setProperty("--spot-y", `${latestY}px`);
          layer.style.opacity = "1";
          rafId = null;
        });
      }
    };

    const handleLeave = () => {
      layer.style.opacity = "0";
    };

    container.addEventListener("mousemove", handleMove, { passive: true });
    container.addEventListener("mouseleave", handleLeave);
    window.addEventListener("resize", updateRect, { passive: true });

    return () => {
      container.removeEventListener("mousemove", handleMove);
      container.removeEventListener("mouseleave", handleLeave);
      window.removeEventListener("resize", updateRect);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [containerRef, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500"
      style={{
        background:
          "radial-gradient(520px circle at var(--spot-x, 50%) var(--spot-y, 20%), color-mix(in srgb, var(--accent) 8%, transparent), transparent 72%)",
      }}
    />
  );
}
