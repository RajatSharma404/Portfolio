"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, X } from "lucide-react";
import {
  useWorkspace,
  files,
  extIcon,
  extColor,
} from "@/context/workspace-context";
import { ExtensionsPanel } from "./extensions-panel";
import { GitPanel } from "./git-panel";
import { SearchPanel } from "./search-panel";

function SidebarBody() {
  const {
    activeSidebarTab,
    folderOpen,
    setFolderOpen,
    activeFile,
    openFile,
  } = useWorkspace();

  return (
    <div className="flex-1 overflow-hidden">
      {activeSidebarTab === "search" && <SearchPanel />}
      {activeSidebarTab === "git" && <GitPanel />}
      {activeSidebarTab === "extensions" && <ExtensionsPanel />}

      {activeSidebarTab === "explorer" && (
        <div className="scroll-thin h-full overflow-y-auto p-3 text-sm">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-(--text-muted) px-1 font-mono">
            PORTFOLIO
          </p>

          {(["src", "public", "config"] as const).map((folder) => (
            <div key={folder} className="mb-1">
              <button
                aria-label={`Toggle folder ${folder}`}
                className="flex w-full items-center gap-1.5 py-1 px-1 text-left text-xs font-semibold text-white/90 hover:bg-white/5 rounded transition-colors"
                onClick={() =>
                  setFolderOpen((prev) => ({
                    ...prev,
                    [folder]: !prev[folder],
                  }))
                }
              >
                <motion.span
                  animate={{ rotate: folderOpen[folder] ? 90 : 0 }}
                  transition={{ duration: 0.15 }}
                  className="text-white/60"
                >
                  <ChevronRight size={13} />
                </motion.span>
                <span>{folder}</span>
              </button>

              <AnimatePresence>
                {folderOpen[folder] && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                    className="overflow-hidden pl-3"
                  >
                    {files
                      .filter((file) => file.folder === folder)
                      .map((file) => {
                        const isActive = activeFile === file.id;
                        return (
                          <button
                            key={file.id}
                            aria-label={`Open ${file.name}`}
                            onClick={() => openFile(file.id)}
                            className={`flex w-full items-center gap-2 rounded px-2 py-1 text-left text-xs transition-all ${
                              isActive
                                ? "bg-(--line-highlight) text-white font-medium shadow-xs"
                                : "text-[#cccccc] hover:bg-white/5 hover:text-white hover:translate-x-0.5"
                            }`}
                          >
                            <span
                              className={`w-7 text-[10px] font-mono font-bold ${extColor(
                                file.ext,
                              )}`}
                            >
                              {extIcon(file.ext)}
                            </span>
                            <span className="truncate">{file.name}</span>
                          </button>
                        );
                      })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function ExplorerPanel() {
  const {
    sidebarOpen,
    setSidebarOpen,
    mobileSidebar,
    setMobileSidebar,
    activeSidebarTab,
  } = useWorkspace();

  const getTitle = () => {
    switch (activeSidebarTab) {
      case "search":
        return "Search";
      case "git":
        return "Source Control";
      case "extensions":
        return "Extensions: Marketplace";
      default:
        return "Explorer";
    }
  };

  return (
    <>
      {/* Desktop persistent collapsible sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.aside
            data-lenis-prevent
            className="hidden md:flex w-72 border-r border-(--border) bg-(--bg-sidebar) select-none flex-col overflow-hidden shrink-0"
            initial={{ width: 0, opacity: 0.5 }}
            animate={{ width: 288, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label={getTitle()}
          >
            <div className="flex items-center justify-between border-b border-(--border) px-3 py-2 text-xs uppercase tracking-wide text-(--text-muted) bg-(--bg-tabbar)">
              <span className="font-semibold text-(--text-main)">{getTitle()}</span>
              <button
                aria-label="Close sidebar"
                onClick={() => setSidebarOpen(false)}
                className="p-0.5 rounded hover:bg-white/10 text-(--text-muted) hover:text-(--text-main) transition-colors"
              >
                <X size={14} />
              </button>
            </div>
            <SidebarBody />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Mobile overlay sidebar (only opens when user taps hamburger) */}
      <AnimatePresence>
        {mobileSidebar && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileSidebar(false)}
          >
            <motion.aside
              data-lenis-prevent
              className="flex h-full w-72 border-r border-(--border) bg-(--bg-sidebar) select-none flex-col overflow-hidden shadow-2xl"
              initial={{ x: -288 }}
              animate={{ x: 0 }}
              exit={{ x: -288 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              aria-label={getTitle()}
            >
              <div className="flex items-center justify-between border-b border-(--border) px-3 py-2.5 text-xs uppercase tracking-wide text-(--text-muted) bg-(--bg-tabbar)">
                <span className="font-semibold text-(--text-main)">{getTitle()}</span>
                <button
                  aria-label="Close mobile sidebar"
                  onClick={() => setMobileSidebar(false)}
                  className="p-1 rounded hover:bg-white/10 text-(--text-muted) hover:text-(--text-main) transition-colors"
                >
                  <X size={14} />
                </button>
              </div>
              <SidebarBody />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
