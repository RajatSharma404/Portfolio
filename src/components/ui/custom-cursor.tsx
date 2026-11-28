"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

type CursorVariant = "default" | "pointer" | "badge" | "code" | "hidden";

function resolveCursorState(target: HTMLElement | null): {
  variant: CursorVariant;
  label: string;
} {
  if (!target) {
    return { variant: "default", label: "" };
  }

  // Hide gracefully over native text fields, select controls, and PDF iframes
  if (
    target.closest(
      'input, textarea, select, iframe, [contenteditable="true"], [data-cursor="native"]',
    )
  ) {
    return { variant: "hidden", label: "" };
  }

  const badgeHost = target.closest<HTMLElement>("[data-cursor-label]");
  if (badgeHost) {
    return {
      variant: "badge",
      label: badgeHost.getAttribute("data-cursor-label") ?? "VIEW",
    };
  }

  if (target.closest('[data-cursor="code"]')) {
    return { variant: "code", label: "" };
  }

  if (
    target.closest(
      'a, button, [role="button"], [role="tab"], [data-cursor="magnetic"]',
    )
  ) {
    return { variant: "pointer", label: "" };
  }

  return { variant: "default", label: "" };
}

/**
 * Precision IDE custom cursor with contextual morphing.
 * Strictly active ONLY on fine-pointer desktops when reduced motion is disabled.
 * Zero React re-renders on pointer movement (MotionValues + Spring physics).
 */
export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const [badgeLabel, setBadgeLabel] = useState<string>("");
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.25 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.25 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(mq.matches && !prefersReducedMotion);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.removeAttribute("data-custom-cursor");
      return;
    }

    document.documentElement.setAttribute("data-custom-cursor", "active");

    let currentVariant: CursorVariant = "default";
    let currentLabel = "";
    let rafId = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const applyTarget = (target: HTMLElement | null) => {
      const next = resolveCursorState(target);
      if (next.variant !== currentVariant) {
        currentVariant = next.variant;
        setVariant(next.variant);
      }
      if (next.label !== currentLabel) {
        currentLabel = next.label;
        setBadgeLabel(next.label);
      }
    };

    const handleMove = (event: MouseEvent) => {
      lastPosRef.current = { x: event.clientX, y: event.clientY };
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      applyTarget(event.target as HTMLElement | null);
    };

    // Re-evaluate what sits under the stationary pointer when clicks open modals/tabs
    const handleClickRefresh = () => {
      cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
      const syncUnderPointer = () => {
        const pos = lastPosRef.current;
        if (!pos) return;
        const el = document.elementFromPoint(pos.x, pos.y) as HTMLElement | null;
        applyTarget(el);
      };
      rafId = requestAnimationFrame(syncUnderPointer);
      timerId = setTimeout(syncUnderPointer, 80);
    };

    const handleLeave = () => {
      currentVariant = "hidden";
      currentLabel = "";
      setVariant("hidden");
      setBadgeLabel("");
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("click", handleClickRefresh, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      cancelAnimationFrame(rafId);
      if (timerId) clearTimeout(timerId);
      document.documentElement.removeAttribute("data-custom-cursor");
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("click", handleClickRefresh);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isHidden = variant === "hidden";
  const isBadge = variant === "badge";
  const isPointer = variant === "pointer";
  const isCode = variant === "code";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing Spring Ring / I-Beam */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHidden || isBadge ? 0 : 1,
          width: isCode ? 3 : isPointer ? 34 : 24,
          height: isCode ? 20 : isPointer ? 34 : 24,
          borderRadius: isCode ? 2 : 999,
          scale: isHidden ? 0.6 : 1,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute top-0 left-0 will-transform ${
          isCode
            ? "bg-(--accent)"
            : isPointer
              ? "border border-(--accent)/80 bg-(--accent)/10"
              : "border border-white/35 bg-transparent"
        }`}
      />

      {/* Compact Floating Badge Pill (GPU scale/opacity only, never stretches width:auto) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isBadge && !isHidden ? 1 : 0,
          scale: isBadge && !isHidden ? 1 : 0.78,
        }}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute top-0 left-0 inline-flex h-[26px] w-max items-center justify-center rounded-full border border-(--accent)/75 bg-[#141416]/95 px-2.5 text-[10px] font-mono font-semibold tracking-wider whitespace-nowrap text-(--accent) shadow-lg backdrop-blur-sm will-transform"
      >
        {badgeLabel}
      </motion.div>

      {/* Instant Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: isHidden || isBadge || isCode ? 0 : 1,
          scale: isPointer ? 0.7 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-(--accent) will-transform"
      />
    </div>
  );
}
