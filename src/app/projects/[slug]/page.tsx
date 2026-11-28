import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, GitBranch } from "lucide-react";
import { projectItems } from "@/content/site-data";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll-provider";
import { CustomCursor } from "@/components/ui/custom-cursor";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";
import { MagneticButton } from "@/components/ui/magnetic-button";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const findProject = (slug: string) =>
  projectItems.find((project) => project.slug === slug);

export async function generateStaticParams() {
  return projectItems.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Rajat Sharma`,
    description: project.description,
    openGraph: {
      title: `${project.title} | Rajat Sharma`,
      description: project.impact,
      type: "article",
      url: `https://portfolio-chi-self-31.vercel.app/projects/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | Rajat Sharma`,
      description: project.description,
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  const demoLink =
    project.live && project.live !== project.github ? project.live : null;

  return (
    <SmoothScrollProvider>
      <CustomCursor />
      <main className="min-h-screen bg-(--bg-main) px-4 py-12 text-(--text-main) md:px-8">
        <div className="mx-auto w-full max-w-4xl space-y-6">
          <ScrollReveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-(--accent) hover:underline"
            >
              <ArrowLeft size={13} />
              <span>All Projects</span>
            </Link>
          </ScrollReveal>

          <ScrollReveal delay={0.05}>
            <GlowCard as="article" featured className="rounded-2xl p-6 md:p-8">
              <div className="space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-(--accent) font-mono">
                      {(project.categories ?? [project.category]).join(" · ")}
                    </p>
                    {project.metricBadge && (
                      <span className="rounded border border-(--accent)/35 bg-(--accent)/10 px-2.5 py-0.5 text-xs font-mono text-(--accent)">
                        {project.metricBadge}
                      </span>
                    )}
                  </div>
                  <h1 className="display-font mt-2.5 text-3xl md:text-5xl font-bold text-(--text-main)">
                    {project.title}
                  </h1>
                  <p className="mt-4 text-base text-(--text-muted) leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {project.architectureFlow && project.architectureFlow.length > 0 && (
                  <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                    <h2 className="text-[10px] uppercase tracking-[0.24em] text-(--accent) font-mono mb-2.5">
                      System Flow
                    </h2>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-(--text-main)">
                      {project.architectureFlow.map((node, idx) => (
                        <React.Fragment key={node}>
                          <span className="rounded-md border border-(--border) bg-(--bg-sidebar) px-2.5 py-1">
                            {node}
                          </span>
                          {idx < project.architectureFlow!.length - 1 && (
                            <span className="text-(--accent)">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                  <h2 className="text-[10px] uppercase tracking-[0.24em] text-(--accent) font-mono mb-1.5">
                    Benchmark &amp; Engineering Impact
                  </h2>
                  <p className="text-sm text-(--text-main) leading-relaxed">
                    {project.impact}
                  </p>
                </div>

                <section>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-(--text-muted) font-mono">
                    Key Highlights
                  </h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-(--text-muted)">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section>
                  <h2 className="text-xs uppercase tracking-[0.2em] text-(--text-muted) font-mono">
                    Tech Stack
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-(--border) bg-black/25 px-3 py-1 text-xs font-mono text-(--text-main)"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                <div className="pt-4 border-t border-(--border) flex flex-wrap items-center gap-3 text-xs font-mono">
                  <MagneticButton strength={0.2}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-(--accent) bg-(--accent) px-4 py-2 font-semibold text-[#0e0e11] hover:brightness-105 transition-all"
                    >
                      <GitBranch size={13} />
                      <span>View Source</span>
                    </a>
                  </MagneticButton>
                  {demoLink && (
                    <a
                      href={demoLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-black/30 px-4 py-2 text-(--text-main) hover:border-(--accent)/50 transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>Open Live Demo</span>
                    </a>
                  )}
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) px-4 py-2 text-(--text-muted) hover:text-(--text-main) transition-colors"
                  >
                    Back to IDE Portfolio
                  </Link>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>
        </div>
      </main>
    </SmoothScrollProvider>
  );
}
