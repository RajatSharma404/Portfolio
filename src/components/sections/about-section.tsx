"use client";

import React from "react";
import { ExternalLink, Cpu, GitCommit, GraduationCap, Activity } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";

export function AboutSection() {
  const {
    githubOverview,
    githubStatsLoading,
    recentCommits,
    recentCommitsLoading,
  } = useWorkspace();

  const bentoFocus = [
    {
      tag: "01 / AI & PYTHON",
      title: "Retrieval & Graph Intelligence",
      detail:
        "Built Hybrid GraphRAG (Neo4j, Louvain modularity, Ragas 0.931) and NotebookLM-lite (SQLite FTS5 <10ms, FlashRank cross-encoder, CitationVerifier).",
    },
    {
      tag: "02 / VENTURE",
      title: "Co-Founder @ Pradite",
      detail:
        "Architected an in-browser code editor using Monaco Editor, WebSocket cancellation tokens, Zustand state isolation (60 FPS), and Supabase RLS.",
    },
    {
      tag: "03 / INTERNSHIP",
      title: "Sparqor Technologies (SDE)",
      detail:
        "Shipped Next.js 16 + Gemini AI features and Go 1.25 / Node.js backend evaluation modules backed by normalized PostgreSQL schemas (<80ms latency).",
    },
    {
      tag: "04 / ALGORITHMS",
      title: "160+ DSA & Systems",
      detail:
        "Solved 160+ problems across LeetCode & Codeforces in C++ (DP, Graphs, Trees) and authored DSA Tracker Pro (460+ problems, 17★ GitHub).",
    },
  ];

  const stackGroups = [
    { label: "Languages", value: "Python 3.13, TypeScript, JavaScript, C++, Java 17, SQL" },
    { label: "AI & Retrieval", value: "FastAPI, Neo4j, SQLite FTS5, ChromaDB, Ollama, Gemini API, FlashRank" },
    { label: "Web & UI", value: "Next.js 16, React 19, Tailwind v4, Framer Motion, Monaco Editor, Zustand" },
    { label: "Data & Infra", value: "PostgreSQL, Prisma ORM, Supabase, Docker Compose, AWS (EC2, S3), Vitest" },
  ];

  return (
    <div className="px-5 py-5 md:px-8 space-y-5">
      <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
        {/* Left Main Bento Column */}
        <ScrollReveal>
          <GlowCard as="section" className="rounded-2xl p-6 md:p-7 h-full">
            <p className="text-[10px] uppercase tracking-[0.28em] text-(--accent) font-mono">
              Developer Profile // about.html
            </p>
            <h2 className="display-font mt-2.5 text-3xl text-(--text-main) md:text-4xl font-bold leading-tight">
              Engineering grounded AI pipelines &amp; reliable systems.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-(--text-muted) md:text-base">
              I am a B.Tech Computer Science student at{" "}
              <span className="text-(--text-main) font-medium">
                Kanpur Institute of Technology (2023–2027)
              </span>{" "}
              and Co-Founder at{" "}
              <a
                href="https://pradite.com"
                target="_blank"
                rel="noreferrer"
                className="text-(--accent) hover:underline font-medium inline-flex items-center gap-1"
              >
                Pradite <ExternalLink size={12} />
              </a>
              . My focus sits at the intersection of{" "}
              <span className="text-(--text-main)">Python backend &amp; RAG engineering</span>{" "}
              and{" "}
              <span className="text-(--text-main)">low-latency TypeScript interfaces</span>.
            </p>

            {/* 4-Tile Bento Grid */}
            <StaggerContainer className="mt-6 grid gap-3 sm:grid-cols-2">
              {bentoFocus.map((tile) => (
                <StaggerItem key={tile.tag}>
                  <div className="h-full rounded-xl border border-(--border) bg-black/30 p-4 hover:border-(--accent)/40 transition-colors">
                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-(--accent)">
                      {tile.tag}
                    </p>
                    <h3 className="mt-1.5 text-sm font-bold text-(--text-main)">
                      {tile.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-(--text-muted) leading-relaxed">
                      {tile.detail}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </GlowCard>
        </ScrollReveal>

        {/* Right Column Bento Stack */}
        <div className="space-y-4">
          <ScrollReveal delay={0.08}>
            <GlowCard as="section" className="rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Cpu size={14} className="text-(--accent)" />
                <h3 className="text-[11px] uppercase tracking-[0.24em] text-(--text-muted) font-mono">
                  Core Competencies
                </h3>
              </div>
              <div className="space-y-2">
                {stackGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-(--border) bg-black/30 px-3.5 py-2.5 text-xs"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-(--accent)">
                      {group.label}:{" "}
                    </span>
                    <span className="text-(--text-main)/90">{group.value}</span>
                  </div>
                ))}
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.14}>
            <GlowCard as="section" className="rounded-2xl p-5">
              <div className="flex items-center gap-2 text-(--accent) text-[11px] uppercase tracking-[0.24em] font-mono">
                <GraduationCap size={14} />
                <span>Education &amp; Campus</span>
              </div>
              <p className="mt-2.5 text-base font-bold text-(--text-main)">
                B.Tech, Computer Science &amp; Engineering
              </p>
              <p className="text-xs md:text-sm text-(--text-muted) mt-0.5">
                Kanpur Institute of Technology (AKTU) • 2023–2027 • CGPA 7.2
              </p>
              <div className="mt-3 flex items-center gap-2 text-xs text-emerald-300 font-mono">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>National Hackathon Finalist · Chandigarh Univ.</span>
              </div>
            </GlowCard>
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <GlowCard as="section" className="rounded-2xl p-5">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-(--text-muted) font-mono">
                <Activity size={13} className="text-(--accent)" />
                <span>GitHub Telemetry</span>
              </div>
              {githubStatsLoading ? (
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <div className="h-14 animate-pulse rounded-xl bg-white/8" />
                  <div className="h-14 animate-pulse rounded-xl bg-white/8" />
                  <div className="h-14 animate-pulse rounded-xl bg-white/8" />
                  <div className="h-14 animate-pulse rounded-xl bg-white/8" />
                </div>
              ) : githubOverview ? (
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-mono">
                  <div className="rounded-xl border border-(--border) bg-black/30 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
                      Followers
                    </p>
                    <p className="mt-1 text-(--text-main) font-semibold text-base tabular-nums">
                      {githubOverview.followers}
                    </p>
                  </div>
                  <div className="rounded-xl border border-(--border) bg-black/30 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
                      Public Repos
                    </p>
                    <p className="mt-1 text-(--text-main) font-semibold text-base tabular-nums">
                      {githubOverview.publicRepos}
                    </p>
                  </div>
                  <div className="rounded-xl border border-(--border) bg-black/30 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
                      Following
                    </p>
                    <p className="mt-1 text-(--text-main) font-semibold text-base tabular-nums">
                      {githubOverview.following}
                    </p>
                  </div>
                  <div className="rounded-xl border border-(--border) bg-black/30 px-3 py-2">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-(--text-muted)">
                      DSA Stars
                    </p>
                    <p className="mt-1 text-(--accent) font-semibold text-base tabular-nums">
                      17+
                    </p>
                  </div>
                </div>
              ) : (
                <p className="mt-3 text-sm text-(--text-muted)">
                  Unable to load GitHub stats right now.
                </p>
              )}
            </GlowCard>
          </ScrollReveal>

          {recentCommitsLoading ? (
            <div className="rounded-2xl border border-(--border) bg-black/25 p-5">
              <p className="text-[10px] uppercase tracking-[0.24em] text-(--text-muted) font-mono">
                Live Commit Stream
              </p>
              <div className="mt-3 space-y-2">
                <div className="h-14 animate-pulse rounded-xl bg-white/8" />
                <div className="h-14 animate-pulse rounded-xl bg-white/8" />
              </div>
            </div>
          ) : recentCommits.length > 0 ? (
            <ScrollReveal delay={0.24}>
              <GlowCard as="section" className="rounded-2xl p-5">
                <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-(--text-muted) font-mono">
                  <GitCommit size={13} className="text-emerald-400" />
                  <span>Live Commit Stream</span>
                </div>
                <div className="mt-3 space-y-2">
                  {recentCommits.slice(0, 3).map((commit) => (
                    <div
                      key={commit.sha}
                      className="rounded-xl border border-(--border) bg-black/30 px-3 py-2 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2 font-mono">
                        <span className="text-emerald-300 font-bold">{commit.sha}</span>
                        <span className="text-(--text-muted) text-[10px]">
                          {commit.date}
                        </span>
                      </div>
                      <p className="mt-1 text-(--text-main)/85 line-clamp-1">
                        {commit.message}
                      </p>
                    </div>
                  ))}
                </div>
              </GlowCard>
            </ScrollReveal>
          ) : null}
        </div>
      </div>
    </div>
  );
}
