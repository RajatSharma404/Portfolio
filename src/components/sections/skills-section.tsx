"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Flame, PieChart } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { LanguageSkillChart } from "@/components/language-skill-chart";
import { LeetCodePulse } from "./leetcode-pulse";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";

type SkillsTab = "stack" | "leetcode" | "github";

const STACK_BENTO = [
  {
    id: "ai-python",
    tag: "01 / CORE TARGET",
    title: "Python & AI Systems",
    items: [
      "Python 3.13",
      "FastAPI",
      "Neo4j 5.20",
      "NetworkX (Louvain)",
      "SQLite FTS5",
      "ChromaDB",
      "FlashRank ONNX",
      "Ollama",
      "Gemini API",
      "Ragas Evaluation",
      "Pytest",
    ],
  },
  {
    id: "frontend",
    tag: "02 / PRODUCT UI",
    title: "Frontend & Interactive Systems",
    items: [
      "TypeScript",
      "React 19",
      "Next.js 16",
      "Tailwind CSS v4",
      "Framer Motion",
      "Lenis",
      "Monaco Editor",
      "React Flow",
      "Three.js",
      "Zustand",
    ],
  },
  {
    id: "backend-data",
    tag: "03 / DATA & APIS",
    title: "Backend, Auth & Databases",
    items: [
      "Node.js",
      "Express 5",
      "Go 1.25",
      "PostgreSQL",
      "Prisma ORM",
      "Supabase (RLS)",
      "SQLAlchemy 2.0",
      "WebSockets (Liveblocks)",
      "SSE Streaming",
    ],
  },
  {
    id: "infra-dsa",
    tag: "04 / INFRA & ALGOS",
    title: "DevOps, Testing & Foundations",
    items: [
      "C++ (DSA)",
      "Docker & Compose",
      "AWS (EC2, S3)",
      "GitHub Actions CI/CD",
      "Vitest",
      "WebAssembly (WASM)",
      "Linux / Shell",
      "Git",
    ],
  },
];

export function SkillsSection() {
  const { projectLanguageStats, projectLanguageLoading } = useWorkspace();
  const [activeTab, setActiveTab] = useState<SkillsTab>("stack");
  const reduceMotion = useReducedMotion();

  const tabs: Array<{ id: SkillsTab; label: string; icon: React.ReactNode }> = [
    {
      id: "stack",
      label: "Engineering Stack Matrix",
      icon: <Cpu size={13} />,
    },
    {
      id: "leetcode",
      label: "LeetCode & DSA Pulse (160+)",
      icon: <Flame size={13} />,
    },
    {
      id: "github",
      label: "GitHub Code Language Map",
      icon: <PieChart size={13} />,
    },
  ];

  return (
    <div className="px-5 py-5 md:px-8 space-y-5">
      {/* Tab Switcher with Shared Sliding Indicator */}
      <ScrollReveal>
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-black/35 border border-(--border) w-fit">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-mono transition-colors ${
                  isActive
                    ? "text-[#0e0e11] font-semibold"
                    : "text-(--text-muted) hover:text-(--text-main)"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-tab-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 30 }
                    }
                    className="absolute inset-0 rounded-lg bg-(--accent)"
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {tab.icon}
                  <span>{tab.label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Active View */}
      {activeTab === "stack" && (
        <div className="space-y-4">
          <ScrollReveal>
            <section className="section-card panel-sheen rounded-2xl p-6">
              <p className="text-[10px] uppercase tracking-[0.28em] text-(--accent) font-mono">
                Verified Competencies // skills.json
              </p>
              <h2 className="display-font mt-2 text-3xl text-(--text-main) md:text-4xl font-bold">
                Full-Stack &amp; Python AI Toolkit
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-(--text-muted)">
                Production technologies actively shipped across Hybrid GraphRAG, NotebookLM-lite, Pradite, Ghost AI, and DSA Tracker Pro.
              </p>
            </section>
          </ScrollReveal>

          <StaggerContainer className="grid gap-4 md:grid-cols-2">
            {STACK_BENTO.map((group) => (
              <StaggerItem key={group.id}>
                <GlowCard as="section" className="h-full rounded-2xl p-5">
                  <p className="text-[10px] font-mono uppercase tracking-[0.24em] text-(--accent)">
                    {group.tag}
                  </p>
                  <h3 className="display-font mt-1.5 text-xl font-bold text-(--text-main)">
                    {group.title}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-(--border) bg-black/30 px-2.5 py-1 text-xs font-mono text-(--text-main)/90 hover:border-(--accent)/50 transition-colors"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      )}

      {activeTab === "leetcode" && <LeetCodePulse />}

      {activeTab === "github" && (
        <LanguageSkillChart
          repos={projectLanguageStats}
          loading={projectLanguageLoading}
        />
      )}
    </div>
  );
}
