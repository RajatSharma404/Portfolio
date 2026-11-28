"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Award, Flame, Layers, Sparkles, Terminal } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function LeetCodePulse() {
  const reduceMotion = useReducedMotion();
  const { openFile } = useWorkspace();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const stats = {
    total: 160,
    easy: 85,
    medium: 65,
    hard: 10,
    streak: "100+ Days",
    language: "C++ (Primary)",
    handle: "RajatSharma404",
    profileUrl: "https://leetcode.com/u/RajatSharma404/",
  };

  const topics = [
    {
      name: "Arrays & Sliding Window",
      solved: 48,
      total: 50,
      description: "Two pointers, prefix sums, Kadane's, and variable windows",
    },
    {
      name: "Dynamic Programming",
      solved: 36,
      total: 40,
      description: "0/1 Knapsack, LCS, LIS, grid DP, and bitmask state compression",
    },
    {
      name: "Trees & Binary Search",
      solved: 30,
      total: 35,
      description: "BST, segment trees, tries, and lowest common ancestor",
    },
    {
      name: "Graphs & Disjoint Sets",
      solved: 22,
      total: 25,
      description: "Dijkstra, topological sort, BFS/DFS, and union-find",
    },
    {
      name: "Heaps & Monotonic Stack",
      solved: 14,
      total: 16,
      description: "Next greater element, priority queues, and sliding window max",
    },
    {
      name: "Backtracking & Greedy",
      solved: 10,
      total: 12,
      description: "N-queens, subset partitioning, and interval scheduling",
    },
  ];

  // Concentric SVG circle math
  const size = 200;
  const strokeWidth = 10;
  const center = size / 2;

  const easyRadius = center - 16;
  const easyCircumference = 2 * Math.PI * easyRadius;
  const easyDashoffset = easyCircumference * (1 - Math.min(1, stats.easy / 100));

  const medRadius = center - 32;
  const medCircumference = 2 * Math.PI * medRadius;
  const medDashoffset = medCircumference * (1 - Math.min(1, stats.medium / 80));

  const hardRadius = center - 48;
  const hardCircumference = 2 * Math.PI * hardRadius;
  const hardDashoffset = hardCircumference * (1 - Math.min(1, stats.hard / 20));

  return (
    <ScrollReveal>
      <section className="section-card panel-sheen rounded-2xl p-5 md:p-7 select-none">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-(--border) pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-md border border-(--accent)/35 bg-(--accent)/10 px-2.5 py-0.5 text-[11px] font-mono text-(--accent)">
                <Flame size={12} />
                <span>DSA Mastery Pulse</span>
              </span>
              <span className="rounded-md border border-(--border) bg-black/30 px-2.5 py-0.5 text-[11px] font-mono text-(--text-main)">
                {stats.language}
              </span>
            </div>
            <h3 className="display-font mt-2.5 text-3xl text-(--text-main) md:text-4xl font-bold">
              160+ Questions Solved
            </h3>
            <p className="mt-1 max-w-2xl text-xs md:text-sm text-(--text-muted) leading-relaxed">
              Consistent algorithmic problem solving with foundations in Data Structures, Graph algorithms, and Dynamic Programming.
            </p>
          </div>

          <a
            href={stats.profileUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-(--border) bg-black/30 px-3.5 py-2 text-xs font-mono font-semibold text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors"
          >
            <span>@{stats.handle}</span>
            <ArrowUpRight size={13} />
          </a>
        </div>

        {/* Main Grid: Difficulty Donut + Topic Clusters */}
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
          {/* Left: Concentric Difficulty Rings & Stats */}
          <div className="rounded-2xl border border-(--border) bg-black/25 p-5 flex flex-col items-center justify-between">
            <div className="relative flex items-center justify-center my-2">
              <svg
                width={size}
                height={size}
                className="rotate-[-90deg] overflow-visible"
              >
                {/* Easy Track & Fill */}
                <circle
                  cx={center}
                  cy={center}
                  r={easyRadius}
                  fill="transparent"
                  stroke="rgba(34, 197, 94, 0.14)"
                  strokeWidth={strokeWidth}
                />
                <motion.circle
                  cx={center}
                  cy={center}
                  r={easyRadius}
                  fill="transparent"
                  stroke="#22c55e"
                  strokeWidth={strokeWidth}
                  strokeDasharray={easyCircumference}
                  initial={
                    reduceMotion
                      ? { strokeDashoffset: easyDashoffset }
                      : { strokeDashoffset: easyCircumference }
                  }
                  animate={{ strokeDashoffset: easyDashoffset }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                  strokeLinecap="round"
                />

                {/* Medium Track & Fill */}
                <circle
                  cx={center}
                  cy={center}
                  r={medRadius}
                  fill="transparent"
                  stroke="rgba(229, 169, 60, 0.16)"
                  strokeWidth={strokeWidth}
                />
                <motion.circle
                  cx={center}
                  cy={center}
                  r={medRadius}
                  fill="transparent"
                  stroke="#e5a93c"
                  strokeWidth={strokeWidth}
                  strokeDasharray={medCircumference}
                  initial={
                    reduceMotion
                      ? { strokeDashoffset: medDashoffset }
                      : { strokeDashoffset: medCircumference }
                  }
                  animate={{ strokeDashoffset: medDashoffset }}
                  transition={{ duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  strokeLinecap="round"
                />

                {/* Hard Track & Fill */}
                <circle
                  cx={center}
                  cy={center}
                  r={hardRadius}
                  fill="transparent"
                  stroke="rgba(239, 68, 68, 0.16)"
                  strokeWidth={strokeWidth}
                />
                <motion.circle
                  cx={center}
                  cy={center}
                  r={hardRadius}
                  fill="transparent"
                  stroke="#ef4444"
                  strokeWidth={strokeWidth}
                  strokeDasharray={hardCircumference}
                  initial={
                    reduceMotion
                      ? { strokeDashoffset: hardDashoffset }
                      : { strokeDashoffset: hardCircumference }
                  }
                  animate={{ strokeDashoffset: hardDashoffset }}
                  transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  strokeLinecap="round"
                />
              </svg>

              {/* Inner Center Label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <p className="text-[10px] uppercase font-bold tracking-widest text-(--text-muted) font-mono">
                  TOTAL SOLVED
                </p>
                <p className="display-font text-3xl font-extrabold text-(--text-main) tabular-nums">
                  160+
                </p>
                <p className="text-[10px] text-emerald-400 font-mono font-semibold">
                  Consistent Grind
                </p>
              </div>
            </div>

            {/* Difficulty Metrics Pills */}
            <div className="grid grid-cols-3 gap-2 w-full mt-4">
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/8 p-2.5 text-center">
                <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-bold font-mono">
                  Easy
                </p>
                <p className="text-lg font-bold text-(--text-main) mt-0.5 tabular-nums">
                  {stats.easy}
                </p>
                <span className="text-[10px] text-(--text-muted) font-mono">Solved</span>
              </div>

              <div className="rounded-xl border border-(--accent)/25 bg-(--accent)/10 p-2.5 text-center">
                <p className="text-[10px] uppercase tracking-wider text-(--accent) font-bold font-mono">
                  Medium
                </p>
                <p className="text-lg font-bold text-(--text-main) mt-0.5 tabular-nums">
                  {stats.medium}
                </p>
                <span className="text-[10px] text-(--text-muted) font-mono">Solved</span>
              </div>

              <div className="rounded-xl border border-rose-500/20 bg-rose-500/8 p-2.5 text-center">
                <p className="text-[10px] uppercase tracking-wider text-rose-300 font-bold font-mono">
                  Hard
                </p>
                <p className="text-lg font-bold text-(--text-main) mt-0.5 tabular-nums">
                  {stats.hard}+
                </p>
                <span className="text-[10px] text-(--text-muted) font-mono">Solved</span>
              </div>
            </div>

            {/* Badges Footer */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 w-full pt-3 border-t border-(--border) text-[11px] text-(--text-muted) font-mono">
              <span className="flex items-center gap-1">
                <Award size={13} className="text-(--accent)" />
                <span>{stats.streak} Streak</span>
              </span>
              <span className="flex items-center gap-1">
                <Sparkles size={13} className="text-emerald-400" />
                <span>FSRS Spaced Recall</span>
              </span>
            </div>
          </div>

          {/* Right: Algorithmic Topic Clusters */}
          <div className="rounded-2xl border border-(--border) bg-black/25 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold text-sm text-(--text-main) flex items-center gap-1.5">
                <Layers size={14} className="text-(--accent)" />
                <span>Topic Mastery &amp; Pattern Breakdown</span>
              </h4>
              <span className="text-[10px] font-mono text-(--text-muted)">
                6 Major Patterns
              </span>
            </div>

            <div className="space-y-2.5 pt-1">
              {topics.map((topic, idx) => {
                const percentage = Math.round((topic.solved / topic.total) * 100);
                const isHovered = activeCategory === topic.name;

                return (
                  <div
                    key={topic.name}
                    onMouseEnter={() => setActiveCategory(topic.name)}
                    onMouseLeave={() => setActiveCategory(null)}
                    className={`rounded-xl border p-3 transition-colors ${
                      isHovered
                        ? "border-(--accent)/50 bg-white/6"
                        : "border-(--border) bg-black/25 hover:bg-white/4"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-medium text-xs text-(--text-main)">
                        {topic.name}
                      </span>
                      <span className="text-[11px] font-mono text-(--accent) tabular-nums">
                        {topic.solved}+ ({percentage}%)
                      </span>
                    </div>

                    <p className="text-[11px] text-(--text-muted) mt-1 font-sans line-clamp-1">
                      {topic.description}
                    </p>

                    {/* Animated Progress Bar */}
                    <div className="mt-2.5 h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        className="h-full w-full rounded-full bg-(--accent)"
                        initial={reduceMotion ? { scaleX: percentage / 100 } : { scaleX: 0 }}
                        animate={{ scaleX: percentage / 100 }}
                        transition={{
                          duration: 0.7,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        style={{ transformOrigin: "left" }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick CTA to DSA Tracker project */}
            <div className="pt-2 border-t border-(--border) flex items-center justify-between">
              <span className="text-[11px] text-(--text-muted)">
                Built dsa-ready.vercel.app (460+ problems)
              </span>
              <button
                type="button"
                onClick={() => openFile("projects")}
                className="flex items-center gap-1 rounded-lg border border-(--border) bg-black/30 px-2.5 py-1 text-[11px] font-medium text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors font-mono"
              >
                <Terminal size={11} />
                <span>DSA Tracker Pro</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}
