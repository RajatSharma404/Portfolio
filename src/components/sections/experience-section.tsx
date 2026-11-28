"use client";

import React from "react";
import { Cpu, Code, GraduationCap, Sparkles } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";

export function ExperienceSection() {
  const experienceItems = [
    {
      period: "June 2026 - Present",
      role: "Co-Founder & Full Stack Engineer",
      org: "Pradite (Kanpur / New Delhi, India)",
      icon: <Sparkles size={13} className="text-(--accent)" />,
      badge: "Co-Founder",
      desc: "Co-founded and architected an in-browser cloud code editor integrating Monaco Editor with real-time token-stream parsing in React 19 and TypeScript. Engineered client-side cancellation tokens severing WebSockets on interrupt, enforced Supabase PostgreSQL Row-Level Security (<50ms validation), eliminated Zustand subscriber leaks (60 FPS), and built Vitest + GitHub Actions CI pipelines.",
      tags: ["React 19", "TypeScript", "Monaco Editor", "WebSockets", "Supabase RLS", "Vitest"],
    },
    {
      period: "May 2026 - July 2026",
      role: "Software Engineer Intern (Full Stack)",
      org: "Sparqor Technologies (Remote)",
      icon: <Code size={13} className="text-emerald-300" />,
      badge: "Internship",
      desc: "Shipped production full-stack features across two client web platforms using Next.js 16, React 19, TypeScript, and PostgreSQL with Gemini LLM integrations. Built backend evaluation modules in Go 1.25 and Node.js with indexed PostgreSQL schemas (<80ms query latency) and resolved async race conditions in staging.",
      tags: ["Next.js 16", "TypeScript", "Go 1.25", "PostgreSQL", "Gemini AI", "Code Review"],
    },
    {
      period: "2025 - 2026",
      role: "Python AI & Full-Stack Systems Builder",
      org: "Hybrid GraphRAG, NotebookLM-lite, Ghost AI & DSA Tracker Pro",
      icon: <Cpu size={13} className="text-(--accent)" />,
      badge: "Flagship Systems",
      desc: "Engineered Hybrid GraphRAG (Python 3.13, Neo4j 5.20, Louvain clustering, 0.931 Ragas composite score), NotebookLM-lite (FastAPI, SQLite FTS5 <10ms retrieval, FlashRank cross-encoder, 94 passing tests), Ghost AI (collaborative DAG canvas), and DSA Tracker Pro (dsa-ready.vercel.app, 17★ GitHub).",
      tags: ["Python 3.13", "FastAPI", "Neo4j", "SQLite FTS5", "Ollama", "Next.js 16", "Docker"],
    },
    {
      period: "2023 - 2027",
      role: "B.Tech in Computer Science & Engineering",
      org: "Kanpur Institute of Technology (AKTU · CGPA: 7.2 / 10.0)",
      icon: <GraduationCap size={13} className="text-(--text-main)" />,
      badge: "Academics & DSA",
      desc: "Focused on Data Structures & Algorithms, Operating Systems, DBMS, and Distributed APIs. Solved 160+ DSA problems across LeetCode and Codeforces (DP, Graphs, Trees, Sliding Window) and reached the Finals at the Chandigarh University National Hackathon.",
      tags: ["C++", "DSA", "Dynamic Programming", "Graph Theory", "Hackathon Finalist"],
    },
  ];

  return (
    <div className="px-5 py-5 md:px-8 space-y-6">
      <ScrollReveal>
        <section className="section-card panel-sheen rounded-2xl p-6 md:p-7">
          <p className="text-[10px] uppercase tracking-[0.28em] text-(--accent) font-mono">
            Career &amp; Engineering Trajectory
          </p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-3">
            <h2 className="display-font text-3xl text-(--text-main) md:text-4xl font-bold">
              Experience Timeline
            </h2>
            <span className="rounded-md border border-(--border) bg-black/30 px-3 py-1 text-xs text-(--text-main) font-mono">
              4 Verified Milestones
            </span>
          </div>
          <p className="mt-3 max-w-3xl text-sm text-(--text-muted) leading-relaxed">
            Startup co-founding, production full-stack internship delivery, Python/AI systems architecture, and competitive problem solving.
          </p>
        </section>
      </ScrollReveal>

      <StaggerContainer className="relative space-y-5 border-l border-(--accent)/35 pl-5 ml-2 md:ml-4">
        {experienceItems.map((item) => (
          <StaggerItem key={`${item.period}-${item.role}`}>
            <div className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[26px] top-6 z-20 h-3 w-3 rounded-full bg-(--accent) ring-4 ring-(--bg-main)"
              />
              <GlowCard as="div" className="rounded-2xl p-5 md:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-(--text-muted) font-mono">
                    {item.period}
                  </span>
                  <span className="rounded-md border border-(--border) bg-black/35 px-2.5 py-0.5 text-[11px] font-mono text-(--text-main) inline-flex items-center gap-1.5">
                    {item.icon}
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-bold text-(--text-main)">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-(--accent) mt-0.5">
                  {item.org}
                </p>

                <p className="mt-3 text-xs md:text-sm text-(--text-muted) leading-relaxed">
                  {item.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-(--border) bg-black/30 px-2.5 py-0.5 text-xs text-(--text-main)/90 font-mono"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </GlowCard>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
