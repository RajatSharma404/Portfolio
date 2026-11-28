"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, GitBranch, Layers } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { projectItems, type ProjectCategory, type ProjectItem } from "@/content/site-data";
import { GlowCard } from "@/components/ui/glow-card";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { TextScramble } from "@/components/ui/text-scramble";

function ProjectCard({
  project,
  stars,
  isLoading,
  onOpenDetails,
}: {
  project: ProjectItem;
  stars?: number;
  isLoading?: boolean;
  onOpenDetails: (project: ProjectItem) => void;
}) {
  const demoLink =
    project.live && project.live !== project.github ? project.live : null;
  const isVenture =
    project.category === "Venture" ||
    (project.categories && project.categories.includes("Venture"));

  return (
    <GlowCard
      as="article"
      featured={isVenture}
      onClick={() => onOpenDetails(project)}
      data-cursor-label="INSPECT ↗"
      className="h-full cursor-pointer rounded-2xl p-5"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="display-font text-xl font-bold text-(--text-main) group-hover:text-(--accent) transition-colors">
              <TextScramble text={project.title} trigger="hover" duration={360} />
            </h3>
            {isVenture && (
              <span className="rounded border border-(--accent)/45 bg-(--accent)/12 px-2 py-0.5 text-[10px] font-mono font-bold tracking-wider text-(--accent)">
                VENTURE
              </span>
            )}
          </div>
          <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-(--text-muted) font-mono">
            {(project.categories ?? [project.category]).join(" · ")}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {project.metricBadge && (
            <span className="rounded border border-(--border) bg-black/35 px-2 py-0.5 text-[10px] font-mono text-(--accent)">
              {project.metricBadge}
            </span>
          )}
          {isLoading ? (
            <span className="h-5 w-10 animate-pulse rounded bg-white/10" />
          ) : typeof stars === "number" && stars > 0 ? (
            <span className="text-[11px] bg-(--accent)/12 border border-(--accent)/35 rounded px-2 py-0.5 text-(--accent) font-mono">
              ★ {stars > 999 ? (stars / 1000).toFixed(1) + "k" : stars}
            </span>
          ) : null}
        </div>
      </div>

      <p className="mt-3 text-xs md:text-sm text-(--text-muted) leading-relaxed">
        {project.description}
      </p>

      {/* Architecture Pipeline Strip */}
      {project.architectureFlow && project.architectureFlow.length > 0 && (
        <div className="mt-3.5 rounded-xl border border-(--border) bg-black/30 p-3">
          <p className="text-[9px] uppercase tracking-[0.22em] text-(--text-muted) font-mono mb-2">
            System Flow &amp; Impact
          </p>
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-(--text-main) mb-2">
            {project.architectureFlow.map((node, idx) => (
              <React.Fragment key={node}>
                <span className="rounded border border-(--border) bg-(--bg-sidebar) px-1.5 py-0.5 group-hover:border-(--accent)/35 transition-colors">
                  {node}
                </span>
                {idx < project.architectureFlow!.length - 1 && (
                  <span className="text-(--accent)">→</span>
                )}
              </React.Fragment>
            ))}
          </div>
          <p className="text-xs text-(--text-main)/85 leading-relaxed">
            {project.impact}
          </p>
        </div>
      )}

      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-(--border) bg-black/25 px-2 py-0.5 text-[11px] font-mono text-(--text-main)/90"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-2 pt-3.5 border-t border-(--border) text-xs">
        <div className="flex gap-2">
          <button
            type="button"
            className="rounded-lg border border-(--border) bg-black/30 px-3 py-1.5 text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors"
            onClick={(event) => {
              event.stopPropagation();
              onOpenDetails(project);
            }}
            aria-label={`Open details for ${project.title}`}
          >
            Inspect
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-(--border) px-3 py-1.5 text-(--text-muted) hover:text-(--text-main) hover:border-white/25 transition-colors inline-flex items-center gap-1"
            aria-label={`${project.title} source code`}
            onClick={(event) => event.stopPropagation()}
          >
            <GitBranch size={12} />
            <span>Source</span>
          </a>
        </div>

        {demoLink ? (
          <a
            href={demoLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-(--accent)/45 bg-(--accent)/12 px-3 py-1.5 text-(--accent) hover:bg-(--accent)/22 transition-colors inline-flex items-center gap-1 font-medium font-mono"
            aria-label={`${project.title} live demo`}
            onClick={(event) => event.stopPropagation()}
          >
            <span>Live Demo</span>
            <ExternalLink size={12} />
          </a>
        ) : (
          <span className="rounded-lg border border-(--border) px-2.5 py-1 text-(--text-muted) text-[11px] font-mono">
            Repo / Local
          </span>
        )}
      </div>
    </GlowCard>
  );
}

export function ProjectsSection() {
  const reduceMotion = useReducedMotion();
  const {
    filteredProjects,
    projectFilter,
    setProjectFilter,
    githubRepoStars,
    githubStatsLoading,
    setSelectedProject,
  } = useWorkspace();

  const categories: Array<ProjectCategory | "All"> = [
    "All",
    "AI",
    "Python",
    "Systems",
    "Web",
    "Venture",
    "Productivity",
  ];

  return (
    <div className="px-5 py-5 md:px-8 space-y-5">
      <ScrollReveal>
        <section className="section-card panel-sheen rounded-2xl p-6 md:p-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-(--accent) font-mono flex items-center gap-1.5">
            <Layers size={12} />
            <span>Featured Engineering &amp; Ventures</span>
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h2 className="display-font text-3xl text-(--text-main) md:text-4xl font-bold">
              Flagship Projects
            </h2>
            <span className="rounded-md border border-(--border) bg-black/30 px-3 py-1 text-xs text-(--text-main) font-mono tabular-nums">
              {filteredProjects.length} / {projectItems.length} systems indexed
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm text-(--text-muted) leading-relaxed">
            Retrieval-grounded Python AI pipelines, real-time collaborative systems, WebAssembly evaluators, and production web tooling. Click any card to inspect architecture highlights.
          </p>

          {/* Category Filters with Shared Sliding Indicator */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {categories.map((category) => {
              const isActive = projectFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`relative rounded-lg px-3 py-1.5 text-xs font-mono transition-colors ${
                    isActive
                      ? "text-[#0e0e11] font-semibold"
                      : "border border-(--border) bg-black/25 text-(--text-muted) hover:text-(--text-main) hover:border-white/20"
                  }`}
                  onClick={() => setProjectFilter(category)}
                  aria-pressed={isActive}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 380, damping: 30 }
                      }
                      className="absolute inset-0 rounded-lg bg-(--accent)"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* Projects Grid */}
      <StaggerContainer
        key={projectFilter}
        inView={false}
        staggerDelay={0.05}
        className="grid gap-4 md:grid-cols-2"
      >
        {filteredProjects.map((project) => (
          <StaggerItem key={project.slug}>
            <ProjectCard
              project={project}
              stars={
                githubRepoStars[
                  project.github.split("/").pop()?.toLowerCase() ?? ""
                ] ?? (project.slug === "dsa-tracker" ? 17 : undefined)
              }
              isLoading={githubStatsLoading}
              onOpenDetails={setSelectedProject}
            />
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
