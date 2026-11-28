"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import Lenis from "lenis";
import { useReducedMotion } from "framer-motion";

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  resize: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: () => {},
  resize: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export interface SmoothScrollProviderProps {
  children: React.ReactNode;
  wrapperRef?: React.RefObject<HTMLElement | null>;
  contentRef?: React.RefObject<HTMLElement | null>;
  /** Changes (e.g. activeFile or viewMode) trigger scroll reset & dimension sync */
  resetKey?: string;
}

/**
 * Integrates Lenis momentum scrolling on either a nested scroll container
 * (IDE editor pane) or the document window (standalone routes).
 * Automatically disables under prefers-reduced-motion and cleans up RAF loops.
 */
export function SmoothScrollProvider({
  children,
  wrapperRef,
  contentRef,
  resetKey,
}: SmoothScrollProviderProps) {
  const prefersReducedMotion = useReducedMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReducedMotion) {
      return;
    }

    const isContainerMode = Boolean(wrapperRef);
    const wrapperEl = wrapperRef?.current;
    const contentEl = contentRef?.current;

    if (isContainerMode && !wrapperEl) {
      return;
    }

    const instance = new Lenis({
      ...(wrapperEl
        ? {
            wrapper: wrapperEl,
            content: contentEl ?? (wrapperEl.firstElementChild as HTMLElement | undefined),
          }
        : {}),
      duration: 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      allowNestedScroll: true,
      autoResize: true,
      respectReducedMotion: true,
    });

    lenisRef.current = instance;

    const raf = (time: number) => {
      instance.raf(time);
      rafRef.current = requestAnimationFrame(raf);
    };

    rafRef.current = requestAnimationFrame(raf);

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      instance.destroy();
      lenisRef.current = null;
    };
  }, [contentRef, prefersReducedMotion, wrapperRef, resetKey]);

  useEffect(() => {
    if (!resetKey) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
    } else if (wrapperRef?.current) {
      wrapperRef.current.scrollTop = 0;
    }
  }, [resetKey, wrapperRef]);

  const scrollToTop = useCallback(
    (immediate = false) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate });
      } else if (wrapperRef?.current) {
        wrapperRef.current.scrollTo({
          top: 0,
          behavior: immediate ? "auto" : "smooth",
        });
      } else if (typeof window !== "undefined") {
        window.scrollTo({
          top: 0,
          behavior: immediate ? "auto" : "smooth",
        });
      }
    },
    [wrapperRef],
  );

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, resize }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
