"use client";

import React from "react";
import { Terminal, Layers, Sparkles, Cpu, Palette, Volume2 } from "lucide-react";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";

export function ReadmeSection() {
  const highlights = [
    {
      icon: <Layers size={16} className="text-(--accent)" />,
      title: "Dual View & Split Screen Engine",
      desc: "Instant switching between rendered Preview, syntax-highlighted Code with line numbers & 1-click Copy, and desktop Split View.",
    },
    {
      icon: <Sparkles size={16} className="text-(--accent)" />,
      title: "Lenis Smooth Scroll & Micro-Physics",
      desc: "Momentum scrolling inside the editor viewport paired with desktop custom cursor morphing, magnetic CTAs, and cursor-tracking glow cards.",
    },
    {
      icon: <Terminal size={16} className="text-emerald-400" />,
      title: "5-Tab Developer Console",
      desc: "Terminal shell with neofetch, matrix, boot, git, and dino game, plus Problems (0 errors), Output, Debug Console, and Ports tabs.",
    },
    {
      icon: <Palette size={16} className="text-(--accent)" />,
      title: "8 Authentic VS Code Themes",
      desc: "Zero-latency CSS variable switching between Dark+ Carbon, Dracula, Monokai, One Dark Pro, Solarized, SynthWave '84, Tokyo Night, and GitHub Dark.",
    },
    {
      icon: <Volume2 size={16} className="text-(--accent)" />,
      title: "Web Audio API Haptics",
      desc: "Synthesized Cherry MX Blue / Brown mechanical click acoustics and harmonic chimes with status bar mute and preset controls.",
    },
    {
      icon: <Cpu size={16} className="text-emerald-400" />,
      title: "Multi-Panel Activity Bar",
      desc: "Live File Explorer, Global Text Search with click-to-line navigation, Source Control Git panel, and Extensions Marketplace.",
    },
  ];

  const terminalCommands = [
    { cmd: "neofetch", desc: "Display ASCII developer & system specs" },
    { cmd: "boot", desc: "Replay VS Code workspace boot sequence" },
    { cmd: "matrix", desc: "Toggle animated digital green matrix stream" },
    { cmd: "dsa", desc: "Print 160+ algorithmic problem breakdown" },
    { cmd: "skills", desc: "Print full-stack & Python AI stack" },
    { cmd: "theme <name>", desc: "Switch theme (e.g. monokai, githubdark)" },
    { cmd: "git status", desc: "Check tracked repositories & branch" },
    { cmd: "play", desc: "Launch embedded Dino Runner game" },
  ];

  return (
    <div className="px-5 py-5 md:px-8 select-text">
      <article className="space-y-6 rounded-2xl border border-(--border) bg-(--bg-sidebar) p-6 md:p-8">
        {/* Header Banner */}
        <ScrollReveal>
          <div className="rounded-xl border border-(--border) bg-black/25 p-5 md:p-6">
            <div className="flex flex-wrap items-center gap-2 mb-2 font-mono text-[11px]">
              <span className="rounded bg-(--accent)/12 border border-(--accent)/35 px-2.5 py-0.5 text-(--accent)">
                Next.js 16.2.3
              </span>
              <span className="rounded bg-black/35 border border-(--border) px-2.5 py-0.5 text-(--text-main)">
                React 19 + Lenis
              </span>
              <span className="rounded bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 text-emerald-300">
                160+ DSA · 0.931 RAGAS
              </span>
            </div>
            <h1 className="display-font mt-2 text-3xl text-(--text-main) md:text-5xl font-bold">
              Rajat&apos;s VS Code Portfolio OS
            </h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-(--text-muted) md:text-base">
              An interactive developer workspace engineered for Rajat Sharma. Built to merge an inspectable VS Code IDE with real-time GitHub telemetry, Python AI case studies, Lenis smooth scrolling, and Web Audio haptics.
            </p>
          </div>
        </ScrollReveal>

        {/* Feature Highlights Grid */}
        <section>
          <h2 className="text-xs uppercase tracking-[0.28em] text-(--text-muted) font-mono font-bold">
            Key Architecture Features
          </h2>
          <StaggerContainer className="mt-3 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <StaggerItem key={item.title}>
                <GlowCard as="div" className="h-full rounded-xl p-4 space-y-2">
                  <div className="flex items-center gap-2">
                    {item.icon}
                    <h3 className="font-semibold text-xs text-(--text-main)">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[11px] text-(--text-muted) leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </GlowCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* Terminal CLI Cheat Sheet */}
        <ScrollReveal>
          <section className="rounded-xl border border-(--border) bg-black/25 p-5">
            <h2 className="text-xs uppercase tracking-[0.25em] text-(--text-muted) font-mono font-bold mb-3">
              Terminal CLI Command Suite
            </h2>
            <div className="grid gap-2 sm:grid-cols-2">
              {terminalCommands.map((item) => (
                <div
                  key={item.cmd}
                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-black/30 border border-(--border) font-mono text-xs"
                >
                  <code className="text-(--accent) font-bold shrink-0">{item.cmd}</code>
                  <span className="text-[11px] text-(--text-muted) truncate">{item.desc}</span>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* Two-Column Tech & Shortcuts */}
        <ScrollReveal>
          <section className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-(--border) bg-black/25 p-5">
              <h3 className="text-xs uppercase tracking-[0.25em] text-(--text-muted) font-mono font-bold">
                Tech Stack
              </h3>
              <ul className="mt-3 space-y-2 text-xs md:text-sm text-(--text-main)/90 font-mono">
                <li>• Next.js 16.2.3 (App Router &amp; Turbopack)</li>
                <li>• React 19.2.4 + TypeScript 5.0</li>
                <li>• Tailwind CSS v4.0 + Theme Design Tokens</li>
                <li>• Framer Motion 12 + Lenis Smooth Scroll</li>
                <li>• Web Audio API (Cherry MX Haptics)</li>
              </ul>
            </div>

            <div className="rounded-xl border border-(--border) bg-black/25 p-5">
              <h3 className="text-xs uppercase tracking-[0.25em] text-(--text-muted) font-mono font-bold">
                Keyboard Shortcuts
              </h3>
              <ul className="mt-3 space-y-2 text-xs md:text-sm text-(--text-main)/90 font-mono">
                <li>• <code className="text-(--accent)">Ctrl/Cmd + P</code> - Command palette</li>
                <li>• <code className="text-(--accent)">Ctrl/Cmd + B</code> - Toggle sidebar</li>
                <li>• <code className="text-(--accent)">Ctrl/Cmd + `</code> - Toggle terminal</li>
                <li>• <code className="text-(--accent)">Ctrl/Cmd + Shift + P</code> - Color themes</li>
                <li>• <code className="text-(--accent)">?</code> - Shortcuts cheat sheet</li>
              </ul>
            </div>
          </section>
        </ScrollReveal>
      </article>
    </div>
  );
}
