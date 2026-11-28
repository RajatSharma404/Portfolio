"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";

export interface MarqueeItem {
  label: string;
  category?: string;
}

/**
 * Architectural horizontal tech ticker with seamless duplication and hover pause.
 * Collapses to a static wrapped flex row under prefers-reduced-motion.
 */
export function TechMarquee({
  items,
  className = "",
}: {
  items: MarqueeItem[];
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        {items.map((item) => (
          <span
            key={item.label}
            className="inline-flex items-center gap-2 rounded-md border border-(--border) bg-black/25 px-3 py-1.5 text-xs font-mono text-(--text-main)"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
            <span>{item.label}</span>
          </span>
        ))}
      </div>
    );
  }

  return (
    <div
      className={`marquee-wrapper group relative overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}
    >
      <div className="marquee-track flex w-max gap-3 group-hover:[animation-play-state:paused]">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex shrink-0 items-center gap-3" aria-hidden={dup === 1}>
            {items.map((item) => (
              <span
                key={`${dup}-${item.label}`}
                className="inline-flex items-center gap-2 rounded-md border border-(--border) bg-black/30 px-3 py-1.5 text-xs font-mono text-(--text-main) transition-colors hover:border-(--accent)/50"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                <span>{item.label}</span>
                {item.category && (
                  <span className="text-[10px] text-(--text-muted)">
                    · {item.category}
                  </span>
                )}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
