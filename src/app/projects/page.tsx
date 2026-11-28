import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, GitBranch } from "lucide-react";
import { projectItems } from "@/content/site-data";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";

export const metadata: Metadata = {
  title: "Projects | Rajat Sharma",
  description: "Explore detailed pages for featured Python, AI Systems, and Full-Stack projects by Rajat Sharma.",
};

export default function ProjectsIndexPage() {
  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <main className="min-h-screen bg-(--bg-main) px-4 py-12 text-(--text-main) md:px-8">
        <section className="mx-auto w-full max-w-5xl space-y-8">
          <ScrollReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-(--border) pb-6">
              <div>
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-(--accent) hover:underline mb-3"
                >
                  <ArrowLeft size={13} />
                  <span>Back to IDE Workspace</span>
                </Link>
                <h1 className="display-font text-4xl md:text-5xl font-bold text-(--text-main)">
                  Projects &amp; Systems
                </h1>
                <p className="mt-3 max-w-2xl text-sm md:text-base text-(--text-muted)">
                  Retrieval-grounded Python AI pipelines, collaborative cloud architecture canvases, and full-stack platforms.
                </p>
              </div>
              <span className="rounded-md border border-(--border) bg-black/30 px-3 py-1.5 text-xs font-mono text-(--text-main)">
                {projectItems.length} Projects Indexed
              </span>
            </div>
          </ScrollReveal>

          <StaggerContainer className="grid gap-4 md:grid-cols-2">
            {projectItems.map((project) => (
              <StaggerItem key={project.slug}>
                <GlowCard
                  as="article"
                  featured={project.featured}
                  data-cursor-label="OPEN ↗"
                  className="h-full rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[10px] uppercase tracking-[0.2em] text-(--accent) font-mono">
                        {(project.categories ?? [project.category]).join(" · ")}
                      </p>
                      {project.metricBadge && (
                        <span className="rounded border border-(--border) bg-black/35 px-2 py-0.5 text-[10px] font-mono text-(--text-main)">
                          {project.metricBadge}
                        </span>
                      )}
                    </div>
                    <h2 className="display-font mt-2 text-2xl font-bold text-(--text-main)">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm text-(--text-muted) leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-4 border-t border-(--border) text-xs font-mono">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="rounded-lg border border-(--accent) bg-(--accent) px-3.5 py-1.5 font-semibold text-[#0e0e11] hover:brightness-105 transition-all inline-flex items-center gap-1"
                    >
                      <span>Open Details</span>
                      <ArrowUpRight size={12} />
                    </Link>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-(--border) bg-black/30 px-3 py-1.5 text-(--text-main) hover:border-(--accent)/50 transition-colors inline-flex items-center gap-1"
                    >
                      <GitBranch size={12} />
                      <span>Source</span>
                    </a>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>
      </main>
    </SmoothScrollProvider>
  );
}
