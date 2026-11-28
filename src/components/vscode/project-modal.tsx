"use client";

import React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ExternalLink, GitBranch, X, ArrowUpRight } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";

export function ProjectModal() {
  const { selectedProject, setSelectedProject } = useWorkspace();
  const prefersReducedMotion = useReducedMotion();

  const demoLink =
    selectedProject?.live && selectedProject.live !== selectedProject.github
      ? selectedProject.live
      : null;

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label="Project details dialog"
        >
          <motion.article
            className="w-full max-w-2xl rounded-2xl border border-(--border) bg-(--bg-main) p-6 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto scroll-thin"
            initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-(--border) pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-(--accent) font-mono">
                    {(
                      selectedProject.categories ?? [selectedProject.category]
                    ).join(" · ")}
                  </p>
                  {selectedProject.metricBadge && (
                    <span className="rounded border border-(--border) bg-black/35 px-2 py-0.5 text-[10px] font-mono text-(--text-main)">
                      {selectedProject.metricBadge}
                    </span>
                  )}
                </div>
                <h3 className="display-font mt-1.5 text-2xl md:text-3xl font-bold text-(--text-main)">
                  {selectedProject.title}
                </h3>
                <p className="mt-2 text-sm text-(--text-muted) leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>
              <button
                type="button"
                className="p-1.5 rounded-lg border border-(--border) hover:bg-white/10 text-(--text-muted) hover:text-(--text-main) transition-colors"
                onClick={() => setSelectedProject(null)}
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </div>

            {/* Architecture Flow */}
            {selectedProject.architectureFlow && selectedProject.architectureFlow.length > 0 && (
              <div className="mt-4 rounded-xl border border-(--border) bg-black/30 p-3.5">
                <p className="text-[10px] uppercase tracking-[0.22em] text-(--text-muted) font-mono mb-2">
                  Pipeline Topology
                </p>
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-(--text-main)">
                  {selectedProject.architectureFlow.map((node, idx) => (
                    <React.Fragment key={node}>
                      <span className="rounded border border-(--border) bg-(--bg-sidebar) px-2 py-0.5">
                        {node}
                      </span>
                      {idx < selectedProject.architectureFlow!.length - 1 && (
                        <span className="text-(--accent)">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Impact / Problem solved */}
            <div className="mt-4 rounded-xl bg-black/30 border border-(--border) p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-(--accent) font-mono">
                Impact &amp; Engineering Benchmark
              </p>
              <p className="mt-1 text-xs md:text-sm text-(--text-main) leading-relaxed">
                {selectedProject.impact}
              </p>
            </div>

            {/* Tech Stack Chips */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {selectedProject.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-(--border) bg-black/25 px-2.5 py-1 text-xs text-(--text-main) font-mono"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Key Highlights */}
            <div className="mt-4">
              <p className="text-[10px] uppercase tracking-wider text-(--text-muted) font-mono mb-2">
                Key Highlights
              </p>
              <ul className="list-disc space-y-1.5 pl-5 text-xs md:text-sm text-(--text-muted)">
                {selectedProject.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-(--border) text-xs font-mono">
              <Link
                href={`/projects/${selectedProject.slug}`}
                className="rounded-lg border border-(--accent) bg-(--accent) px-3.5 py-2 font-semibold text-[#0e0e11] hover:brightness-105 transition-all inline-flex items-center gap-1.5"
              >
                <span>Standalone Page</span>
                <ArrowUpRight size={13} />
              </Link>

              <a
                href={selectedProject.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-(--border) bg-black/30 px-3.5 py-2 font-medium text-(--text-main) hover:border-(--accent)/50 transition-colors inline-flex items-center gap-1.5"
              >
                <GitBranch size={13} />
                <span>View Source</span>
              </a>

              {demoLink ? (
                <a
                  href={demoLink}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-lg border border-(--accent)/45 bg-(--accent)/12 px-3.5 py-2 font-medium text-(--accent) hover:bg-(--accent)/22 transition-colors inline-flex items-center gap-1.5"
                >
                  <ExternalLink size={13} />
                  <span>Live Demo</span>
                </a>
              ) : (
                <span className="rounded-lg border border-(--border) px-3 py-2 text-(--text-muted)">
                  Local / Repo Only
                </span>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
