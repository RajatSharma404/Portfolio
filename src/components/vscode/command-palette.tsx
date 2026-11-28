"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";

export function CommandPalette() {
  const {
    paletteOpen,
    closePalette,
    paletteQuery,
    setPaletteQuery,
    paletteIndex,
    setPaletteIndex,
    filteredPalette,
    handlePaletteSelect,
  } = useWorkspace();

  const listRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (listRef.current && filteredPalette.length > 0) {
      const activeEl = listRef.current.querySelector<HTMLElement>('[data-active="true"]');
      activeEl?.scrollIntoView({ block: "nearest" });
    }
  }, [paletteIndex, filteredPalette.length]);

  return (
    <AnimatePresence>
      {paletteOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm pt-16 px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closePalette}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Command palette overlay"
        >
          <motion.div
            initial={{ y: -15, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -15, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-2xl rounded-xl border border-(--border) bg-(--bg-main) shadow-2xl overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Search Input */}
            <div className="flex items-center gap-2 border-b border-(--border) p-3.5 bg-(--bg-sidebar)">
              <Search size={16} className="text-(--accent)" />
              <input
                aria-label="Command palette query"
                autoFocus
                value={paletteQuery}
                onChange={(e) => {
                  setPaletteQuery(e.target.value);
                  setPaletteIndex(0);
                }}
                placeholder="> Type a command or search files..."
                className="w-full border-none bg-transparent code-font text-sm text-(--text-main) placeholder:text-(--text-muted) outline-none"
              />
            </div>

            {/* Results list */}
            <div ref={listRef} className="max-h-72 overflow-y-auto p-2 text-sm scroll-thin">
              {filteredPalette.length === 0 ? (
                <p className="px-3 py-4 text-center text-xs text-(--text-muted)">
                  No matches found. Try typing a filename, section, or action.
                </p>
              ) : (
                filteredPalette.map((item, index) => (
                  <button
                    key={item.id}
                    data-active={index === paletteIndex}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                      index === paletteIndex
                        ? "bg-(--accent) text-[#0e0e11] font-semibold"
                        : "text-(--text-main) hover:bg-white/5"
                    }`}
                    onClick={() => handlePaletteSelect(item.id)}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-[10px] uppercase tracking-wider font-mono ${
                        index === paletteIndex ? "text-[#0e0e11]/75" : "text-(--text-muted)"
                      }`}
                    >
                      {item.type}
                    </span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
