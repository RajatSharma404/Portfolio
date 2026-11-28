"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

const GLYPHS = "01_/<>{}[]#*+=-";

export interface TextScrambleProps {
  text: string;
  trigger?: "mount" | "hover" | "both";
  delay?: number;
  duration?: number;
  className?: string;
  as?: "span" | "p" | "div";
}

/**
 * Precision glyph-decrypt text animation using requestAnimationFrame.
 * Respects prefers-reduced-motion and renders real SSR text without synchronous effect setState.
 */
export function TextScramble({
  text,
  trigger = "mount",
  delay = 0,
  duration = 560,
  className,
  as: Tag = "span",
}: TextScrambleProps) {
  const prefersReducedMotion = useReducedMotion();
  const [scrambledText, setScrambledText] = useState<string | null>(null);
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  const runScramble = useCallback(() => {
    if (prefersReducedMotion) return;

    stopAnimation();
    const startTime = performance.now();
    const length = text.length;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const revealedCount = Math.floor(progress * length);

      if (progress >= 1) {
        setScrambledText(null);
        rafRef.current = null;
        return;
      }

      let next = "";
      for (let i = 0; i < length; i++) {
        const char = text[i];
        if (char === " " || char === "·" || char === "/") {
          next += char;
        } else if (i < revealedCount) {
          next += char;
        } else {
          const glyphIndex = Math.floor(
            ((elapsed * 0.08 + i * 3.7) % GLYPHS.length + GLYPHS.length) %
              GLYPHS.length,
          );
          next += GLYPHS[glyphIndex];
        }
      }

      setScrambledText(next);
      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
  }, [duration, prefersReducedMotion, stopAnimation, text]);

  useEffect(() => {
    if (prefersReducedMotion || (trigger !== "mount" && trigger !== "both")) {
      return;
    }

    if (delay > 0) {
      timeoutRef.current = window.setTimeout(runScramble, delay);
    } else {
      rafRef.current = requestAnimationFrame(() => runScramble());
    }

    return stopAnimation;
  }, [delay, prefersReducedMotion, runScramble, stopAnimation, text, trigger]);

  const shouldScrambleHover = trigger === "hover" || trigger === "both";
  const output = prefersReducedMotion ? text : (scrambledText ?? text);

  return (
    <Tag
      className={className}
      aria-label={text}
      onMouseEnter={shouldScrambleHover ? runScramble : undefined}
      onFocus={shouldScrambleHover ? runScramble : undefined}
    >
      {output}
    </Tag>
  );
}
