"use client";

import React, { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Terminal } from "lucide-react";

const BOOT_LINES = [
  { tag: "init", text: "mounting rajat-sharma/portfolio workspace...", status: "OK" },
  { tag: "py/ai", text: "indexing graphrag · notebooklm-lite · pradite...", status: "READY" },
  { tag: "ui", text: "binding keymap · lenis · theme tokens...", status: "ONLINE" },
];

type BootSnapshot = {
  visible: boolean;
  step: number;
};

const SERVER_SNAPSHOT: BootSnapshot = { visible: false, step: 0 };

let currentSnapshot: BootSnapshot = { visible: false, step: 0 };
let initialized = false;
let timers: number[] = [];
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

function clearBootTimers() {
  for (const id of timers) {
    window.clearTimeout(id);
  }
  timers = [];
}

function startBootCycle() {
  if (typeof window === "undefined") return;
  clearBootTimers();
  currentSnapshot = { visible: true, step: 0 };
  emit();

  timers = [
    window.setTimeout(() => {
      currentSnapshot = { visible: true, step: 1 };
      emit();
    }, 200),
    window.setTimeout(() => {
      currentSnapshot = { visible: true, step: 2 };
      emit();
    }, 440),
    window.setTimeout(() => {
      currentSnapshot = { visible: true, step: 3 };
      emit();
    }, 700),
    window.setTimeout(() => {
      dismissBoot();
    }, 1120),
  ];
}

export function dismissBoot() {
  if (typeof window !== "undefined") {
    clearBootTimers();
    try {
      window.sessionStorage.setItem("portfolio-booted", "1");
    } catch {
      // Ignore storage restrictions
    }
  }
  if (currentSnapshot.visible) {
    currentSnapshot = { visible: false, step: 3 };
    emit();
  }
}

function ensureInitialized() {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  let alreadyBooted = false;
  try {
    alreadyBooted = window.sessionStorage.getItem("portfolio-booted") === "1";
  } catch {
    alreadyBooted = false;
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!alreadyBooted && !reduced) {
    startBootCycle();
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function getSnapshot(): BootSnapshot {
  return currentSnapshot;
}

function getServerSnapshot(): BootSnapshot {
  return SERVER_SNAPSHOT;
}

export interface BootSequenceProps {
  replayNonce?: number;
}

/**
 * Snappy, authentic VS Code / Linux workspace initialization screen.
 * Driven by useSyncExternalStore + effect initialization so React 19 hydration stays warning-free.
 */
export function BootSequence({ replayNonce = 0 }: BootSequenceProps) {
  const prefersReducedMotion = useReducedMotion();
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    ensureInitialized();
  }, []);

  useEffect(() => {
    if (replayNonce > 0 && !prefersReducedMotion) {
      startBootCycle();
    }
  }, [replayNonce, prefersReducedMotion]);

  useEffect(() => {
    if (!snapshot.visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        dismissBoot();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [snapshot.visible]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {snapshot.visible && (
        <motion.div
          key="vscode-boot-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.01 }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          onClick={dismissBoot}
          role="status"
          aria-label="Initializing portfolio workspace"
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#0e0e10]/96 px-4 backdrop-blur-sm select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-xl border border-white/10 bg-[#161619] p-5 shadow-2xl font-mono"
          >
            {/* Header strip */}
            <div className="flex items-center justify-between border-b border-white/8 pb-3 text-xs">
              <div className="flex items-center gap-2 text-[#f4f4f2]">
                <Terminal size={14} className="text-(--accent)" />
                <span className="font-semibold tracking-tight">
                  rajat-sharma : workspace-init
                </span>
              </div>
              <button
                type="button"
                onClick={dismissBoot}
                className="rounded border border-white/12 bg-white/5 px-2 py-0.5 text-[10px] text-white/65 hover:bg-white/10 hover:text-white transition-colors"
              >
                Skip [Esc]
              </button>
            </div>

            {/* Staggered terminal lines */}
            <div className="mt-4 space-y-2 text-xs">
              {BOOT_LINES.map((line, idx) => {
                const active = snapshot.step >= idx;
                return (
                  <motion.div
                    key={line.tag}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{
                      opacity: active ? 1 : 0.2,
                      x: active ? 0 : -6,
                    }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-(--accent) shrink-0">
                        [{line.tag}]
                      </span>
                      <span className="truncate text-[#d4d4d8]">
                        {line.text}
                      </span>
                    </div>
                    <span
                      className={`shrink-0 text-[10px] font-semibold ${
                        snapshot.step > idx ? "text-emerald-400" : "text-white/35"
                      }`}
                    >
                      {snapshot.step > idx ? line.status : "..."}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Minimal hairline progress bar */}
            <div className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.02, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-(--accent)"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
