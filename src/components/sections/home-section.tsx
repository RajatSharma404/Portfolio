"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  GitBranch,
  Layers,
  Terminal,
} from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { projectItems } from "@/content/site-data";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { TextScramble } from "@/components/ui/text-scramble";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { GlowCard } from "@/components/ui/glow-card";
import { TechMarquee } from "@/components/ui/marquee-strip";

const ARCHITECTURAL_EASE = [0.22, 1, 0.36, 1] as const;

export function HomeSection() {
  const { openFile, setSelectedProject, runTerminalCommand, setTerminalOpen } =
    useWorkspace();
  const reduceMotion = useReducedMotion();

  const roleChips = [
    "Co-Founder @ Pradite",
    "Python & AI Systems Engineer",
    "Full-Stack (Next.js / FastAPI)",
    "160+ DSA Solved",
  ];

  const heroSignals = [
    {
      label: "VENTURE",
      value: "Co-Founder @ Pradite — Privacy-first in-browser IDE & BYOK AI workspace",
    },
    {
      label: "AI & RETRIEVAL",
      value: "Hybrid GraphRAG (0.931 Ragas · Neo4j) & NotebookLM-lite (8.2ms FTS5)",
    },
    {
      label: "EXPERIENCE",
      value: "SDE Intern @ Sparqor Technologies · Next.js 16, Go 1.25, Gemini API",
    },
    {
      label: "PROBLEM SOLVING",
      value: "160+ DSA solved · DSA Tracker Pro (17★) · National Hackathon Finalist",
    },
  ];

  const heroStats = [
    { label: "Flagship Systems", value: String(projectItems.length) },
    { label: "Ragas Benchmark", value: "0.931" },
    { label: "DSA Solved", value: "160+" },
    { label: "Response Window", value: "< 24h" },
  ];

  const marqueeTech = [
    { label: "Python 3.13", category: "Core" },
    { label: "FastAPI", category: "Backend" },
    { label: "Neo4j + Louvain", category: "GraphRAG" },
    { label: "SQLite FTS5", category: "Retrieval" },
    { label: "Ollama / Gemini", category: "LLMs" },
    { label: "TypeScript", category: "Strict" },
    { label: "Next.js 16", category: "App Router" },
    { label: "React 19", category: "UI" },
    { label: "PostgreSQL + Prisma", category: "Data" },
    { label: "Docker Compose", category: "Infra" },
    { label: "C++", category: "Algorithms" },
    { label: "Vitest / Pytest", category: "Testing" },
  ];

  const spotlightProjects = projectItems.slice(0, 4);

  const socialLinks = [
    { label: "GitHub", href: "https://github.com/RajatSharma404" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rajat-sharma-9a053128b/",
    },
    { label: "LeetCode", href: "https://leetcode.com/u/RajatSharma404/" },
    { label: "Pradite", href: "https://pradite.com" },
    { label: "Resume (PDF)", href: "/resume.pdf" },
    { label: "Email", href: "mailto:rajat.sharma.myid1@gmail.com" },
  ];

  const handleQuickCommand = (cmd: string) => {
    if (cmd === "/projects") return openFile("projects");
    if (cmd === "/skills") return openFile("skills");
    if (cmd === "/experience") return openFile("education");
    if (cmd === "/resume") return openFile("resume");
    if (cmd === "/neofetch") {
      setTerminalOpen(true);
      runTerminalCommand("neofetch");
    }
  };

  return (
    <div className="relative overflow-hidden px-5 py-6 md:px-8 md:py-8 space-y-10">
      {/* 1. HERO WORKSPACE */}
      <div className="grid gap-6 lg:grid-cols-[1.18fr_0.82fr] lg:items-start">
        <div>
          <p className="code-font text-xs uppercase tracking-[0.26em] text-(--comment)">
            <TextScramble
              text="// python · ai systems · full-stack engineering"
              trigger="mount"
              duration={620}
            />
          </p>

          {/* Masked Split-Line Hero Title */}
          <h1 className="mt-3 display-font text-[clamp(3.3rem,9.2vw,6.8rem)] leading-[0.86]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-(--text-main)"
                initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={reduceMotion ? false : { y: "0%", opacity: 1 }}
                transition={{ duration: 0.58, ease: ARCHITECTURAL_EASE }}
              >
                Rajat
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-(--accent)"
                initial={reduceMotion ? false : { y: "105%", opacity: 0 }}
                animate={reduceMotion ? false : { y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.62,
                  delay: 0.08,
                  ease: ARCHITECTURAL_EASE,
                }}
              >
                Sharma
              </motion.span>
            </span>
          </h1>

          {/* Role Chips (Clean monochrome + subtle active accent) */}
          <StaggerContainer
            inView={false}
            staggerDelay={0.05}
            initialDelay={0.14}
            className="mt-5 flex flex-wrap gap-2 text-xs"
          >
            {roleChips.map((chip, index) => (
              <StaggerItem key={chip} distance={10}>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono ${
                    index === 0
                      ? "border-(--accent)/50 bg-(--accent)/12 text-(--accent) font-medium"
                      : "border-(--border) bg-black/25 text-(--text-main)"
                  }`}
                >
                  {index === 0 && (
                    <span className="h-1.5 w-1.5 rounded-full bg-(--accent)" />
                  )}
                  {chip}
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: ARCHITECTURAL_EASE }}
            className="mt-5 max-w-2xl text-base leading-7 text-(--text-muted) md:text-lg"
          >
            B.Tech CSE builder engineering retrieval-grounded AI systems in{" "}
            <span className="text-(--text-main) font-medium">Python &amp; FastAPI</span>{" "}
            and real-time developer platforms in{" "}
            <span className="text-(--text-main) font-medium">Next.js 16 &amp; TypeScript</span>.
            Co-Founder at{" "}
            <a
              href="https://pradite.com"
              target="_blank"
              rel="noreferrer"
              className="text-(--accent) hover:underline font-medium"
            >
              Pradite
            </a>
            .
          </motion.p>

          {/* Magnetic CTAs */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={reduceMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.28, ease: ARCHITECTURAL_EASE }}
            className="mt-6 flex flex-wrap items-center gap-3 text-sm"
          >
            <MagneticButton>
              <button
                type="button"
                onClick={() => openFile("projects")}
                data-cursor-label="EXPLORE"
                className="inline-flex items-center gap-2 rounded-lg border border-(--accent) bg-(--accent) px-5 py-2.5 text-xs font-semibold text-[#0e0e11] transition-transform hover:brightness-105 shadow-lg"
              >
                <span>Explore Projects</span>
                <ArrowRight size={14} />
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={() => openFile("resume")}
                className="inline-flex items-center gap-2 rounded-lg border border-(--border) bg-black/30 px-4 py-2.5 text-xs font-medium text-(--text-main) hover:border-(--accent)/50 hover:bg-white/5 transition-colors"
              >
                <span>View Resume</span>
              </button>
            </MagneticButton>

            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={() => openFile("contact")}
                className="inline-flex items-center gap-2 rounded-lg border border-(--border) bg-black/30 px-4 py-2.5 text-xs font-medium text-(--text-muted) hover:border-white/25 hover:text-(--text-main) transition-colors"
              >
                <span>Get in Touch</span>
              </button>
            </MagneticButton>
          </motion.div>

          {/* Key Quantitative Metrics */}
          <StaggerContainer
            inView={false}
            staggerDelay={0.06}
            initialDelay={0.32}
            className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4"
          >
            {heroStats.map((stat) => (
              <StaggerItem key={stat.label}>
                <GlowCard as="div" className="metric-card rounded-xl p-4">
                  <p className="display-font text-2xl text-(--text-main) md:text-3xl font-bold tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.22em] text-(--text-muted) font-mono">
                    {stat.label}
                  </p>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>

        {/* Right Column: Live Architecture & Telemetry Panel */}
        <motion.aside
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? false : { opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: ARCHITECTURAL_EASE }}
        >
          <GlowCard as="div" featured className="rounded-2xl p-4 md:p-5">
            <div className="flex items-center justify-between border-b border-(--border) pb-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-(--text-muted) font-mono">
                  WORKSPACE TELEMETRY
                </p>
                <h2 className="display-font mt-1 text-lg text-(--text-main) font-bold">
                  Systems &amp; AI Runtime
                </h2>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[10px] text-emerald-300 font-mono font-semibold">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>ONLINE</span>
              </div>
            </div>

            <div className="mt-3.5 space-y-2">
              {heroSignals.map((signal) => (
                <div
                  key={signal.label}
                  className="rounded-xl border border-(--border) bg-black/30 p-3 transition-colors hover:border-white/15"
                >
                  <p className="text-[10px] uppercase tracking-[0.24em] text-(--accent) font-mono">
                    {signal.label}
                  </p>
                  <p className="mt-0.5 text-xs leading-5 text-(--text-main)">
                    {signal.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Quick Commands */}
            <div className="mt-3.5 rounded-xl border border-(--border) bg-(--bg-sidebar) p-3">
              <div className="flex items-center justify-between">
                <p className="text-[10px] uppercase tracking-[0.24em] text-(--text-muted) font-mono flex items-center gap-1.5">
                  <Terminal size={11} className="text-(--accent)" />
                  <span>Quick Jump</span>
                </p>
                <span className="text-[10px] text-(--text-muted) font-mono">
                  Ctrl+P
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {["/projects", "/skills", "/experience", "/resume", "/neofetch"].map(
                  (cmd) => (
                    <button
                      key={cmd}
                      type="button"
                      onClick={() => handleQuickCommand(cmd)}
                      className="rounded border border-(--border) bg-black/35 px-2 py-1 code-font text-[11px] text-(--text-main) hover:border-(--accent)/60 hover:text-(--accent) transition-colors"
                    >
                      {cmd}
                    </button>
                  ),
                )}
              </div>
            </div>

            {/* Social Strip */}
            <div className="mt-4 flex flex-wrap gap-1.5 pt-3 border-t border-(--border)">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={social.href.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="inline-flex items-center gap-1 rounded-md border border-(--border) bg-black/25 px-2.5 py-1 text-(--text-muted) hover:border-(--accent)/50 hover:text-(--text-main) transition-colors font-mono text-[11px]"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={10} />
                </a>
              ))}
            </div>
          </GlowCard>
        </motion.aside>
      </div>

      {/* 2. STACK TICKER MARQUEE */}
      <ScrollReveal className="pt-2">
        <div className="rounded-xl border border-(--border) bg-black/20 px-3 py-2.5">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[10px] uppercase tracking-[0.24em] text-(--text-muted) font-mono">
              PRODUCTION TOOLING &amp; RUNTIME STACK
            </span>
            <button
              type="button"
              onClick={() => openFile("skills")}
              className="text-[11px] font-mono text-(--accent) hover:underline inline-flex items-center gap-1"
            >
              <span>Inspect skills.json</span>
              <ArrowRight size={11} />
            </button>
          </div>
          <TechMarquee items={marqueeTech} />
        </div>
      </ScrollReveal>

      {/* 3. SELECTED WORK SPOTLIGHT (Scroll-Driven One-Page Experience) */}
      <ScrollReveal>
        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-(--border) pb-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-(--accent) font-mono">
                01 // SELECTED SYSTEMS &amp; AI ARCHITECTURE
              </p>
              <h2 className="display-font mt-1 text-2xl md:text-3xl text-(--text-main) font-bold">
                Featured Engineering Work
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openFile("projects")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-black/25 px-3 py-1.5 text-xs font-mono text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors"
            >
              <Layers size={13} />
              <span>All {projectItems.length} Projects</span>
              <ArrowRight size={12} />
            </button>
          </div>

          <StaggerContainer className="grid gap-4 md:grid-cols-2">
            {spotlightProjects.map((project) => (
              <StaggerItem key={project.slug}>
                <GlowCard
                  onClick={() => setSelectedProject(project)}
                  data-cursor-label="INSPECT ↗"
                  className="h-full rounded-xl p-5 cursor-pointer"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-(--text-muted) font-mono">
                        {(project.categories ?? [project.category]).join(" · ")}
                      </p>
                      <h3 className="display-font mt-1 text-xl font-bold text-(--text-main) group-hover:text-(--accent) transition-colors">
                        <TextScramble text={project.title} trigger="hover" duration={360} />
                      </h3>
                    </div>
                    {project.metricBadge && (
                      <span className="shrink-0 rounded border border-(--accent)/35 bg-(--accent)/10 px-2 py-0.5 text-[10px] font-mono font-semibold text-(--accent)">
                        {project.metricBadge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-xs md:text-sm leading-relaxed text-(--text-muted)">
                    {project.description}
                  </p>

                  {project.architectureFlow && (
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5 text-[10px] font-mono text-(--text-main)/80">
                      {project.architectureFlow.map((node, idx) => (
                        <React.Fragment key={node}>
                          <span className="rounded border border-(--border) bg-black/35 px-1.5 py-0.5">
                            {node}
                          </span>
                          {idx < project.architectureFlow!.length - 1 && (
                            <span className="text-(--accent)">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-(--border) text-[11px] font-mono">
                    <span className="text-(--text-muted) truncate max-w-[70%]">
                      {project.stack.slice(0, 4).join(" · ")}
                    </span>
                    <span className="text-(--accent) inline-flex items-center gap-1 font-semibold">
                      <span>Inspect</span>
                      <ArrowUpRight size={12} />
                    </span>
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </ScrollReveal>

      {/* 4. TRAJECTORY & ACTION FOOTER */}
      <ScrollReveal>
        <GlowCard as="section" className="rounded-2xl p-5 md:p-6">
          <div className="grid gap-5 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-(--accent) font-mono flex items-center gap-1.5">
                <Cpu size={12} />
                <span>02 // EXPERIENCE &amp; COLLABORATION</span>
              </p>
              <h2 className="display-font mt-1.5 text-2xl font-bold text-(--text-main)">
                From Venture Prototyping to Grounded AI Pipelines
              </h2>
              <p className="mt-2 text-xs md:text-sm leading-relaxed text-(--text-muted)">
                Co-Founder &amp; Engineer at Pradite (2026–Present), Software Engineer Intern at Sparqor Technologies, and B.Tech CSE candidate (2027) targeting Python, AI Engineering, and Full-Stack Systems roles.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 md:justify-end">
              <button
                type="button"
                onClick={() => openFile("education")}
                className="inline-flex items-center gap-1.5 rounded-lg border border-(--border) bg-black/30 px-3.5 py-2 text-xs font-mono text-(--text-main) hover:border-(--accent)/50 transition-colors"
              >
                <GitBranch size={13} className="text-(--accent)" />
                <span>experience.ts</span>
              </button>
              <MagneticButton strength={0.24}>
                <button
                  type="button"
                  onClick={() => openFile("contact")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-(--accent) bg-(--accent) px-4 py-2 text-xs font-semibold text-[#0e0e11] transition-transform hover:brightness-105"
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={13} />
                </button>
              </MagneticButton>
            </div>
          </div>
        </GlowCard>
      </ScrollReveal>
    </div>
  );
}
