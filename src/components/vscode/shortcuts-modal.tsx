"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Keyboard } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";

export function ShortcutsModal() {
  const { shortcutHelpOpen, setShortcutHelpOpen } = useWorkspace();

  const shortcuts = [
    { key: "Ctrl + P", desc: "Open Command Palette / Go to file" },
    { key: "Ctrl + B", desc: "Toggle Explorer Sidebar" },
    { key: "Ctrl + `", desc: "Toggle Integrated Terminal" },
    { key: "Ctrl + Shift + P", desc: "Open Theme Switcher" },
    { key: "Ctrl + Shift + C", desc: "Toggle Rajat's Copilot" },
    { key: "?", desc: "Show this Keyboard Shortcuts panel" },
    { key: "Escape", desc: "Close any open dialog / overlay" },
  ];

  return (
    <AnimatePresence>
      {shortcutHelpOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShortcutHelpOpen(false)}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Keyboard Shortcuts"
        >
          <motion.section
            className="w-full max-w-md rounded-2xl border border-(--border) bg-(--bg-main) p-6 shadow-2xl overflow-hidden"
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-(--border) pb-3">
              <div className="flex items-center gap-2">
                <Keyboard size={18} className="text-(--accent)" />
                <h3 className="display-font text-xl font-bold text-(--text-main)">
                  Keyboard Shortcuts
                </h3>
              </div>
              <button
                aria-label="Close shortcuts dialog"
                className="p-1 rounded hover:bg-white/10 text-(--text-muted) hover:text-(--text-main) transition-colors"
                onClick={() => setShortcutHelpOpen(false)}
              >
                <X size={16} />
              </button>
            </div>

            <ul className="mt-4 space-y-2 text-xs text-(--text-main)">
              {shortcuts.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between p-2 rounded-lg bg-black/30 border border-(--border)"
                >
                  <span className="text-(--text-muted)">{item.desc}</span>
                  <kbd className="rounded-md border border-(--border) bg-(--bg-sidebar) px-2 py-1 font-mono text-[11px] text-(--accent) font-semibold">
                    {item.key}
                  </kbd>
                </li>
              ))}
            </ul>

            <button
              className="mt-5 w-full rounded-lg border border-(--border) bg-black/30 py-2 text-xs font-mono font-semibold text-(--text-main) hover:border-(--accent)/50 transition-colors"
              onClick={() => setShortcutHelpOpen(false)}
            >
              Close Shortcuts
            </button>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
