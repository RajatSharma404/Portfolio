"use client";

import React, { useState } from "react";
import {
  Download,
  ExternalLink,
  GraduationCap,
  Briefcase,
  FolderGit2,
  Cpu,
  Trophy,
  Mail,
  Phone,
  MapPin,
  FileText,
  Eye,
  CheckCircle2,
} from "lucide-react";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function ResumeSection() {
  const [viewMode, setViewMode] = useState<"interactive" | "pdf">("interactive");
  const [downloading, setDownloading] = useState(false);

  const handleDownload = () => {
    setDownloading(true);
    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Rajat_Sharma_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <div className="px-4 py-5 md:px-8 max-w-6xl mx-auto space-y-5">
      {/* Top Banner & Action Controls */}
      <ScrollReveal>
        <div className="section-card panel-sheen rounded-2xl p-5 md:p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="rounded-md border border-(--accent)/40 bg-(--accent)/10 px-2.5 py-0.5 text-[11px] font-mono text-(--accent) flex items-center gap-1">
                <FileText size={12} />
                <span>Official Resume</span>
              </span>
              <span className="rounded-md border border-(--border) bg-black/30 px-2.5 py-0.5 text-[11px] font-mono text-(--text-main)">
                Verified 2026
              </span>
            </div>
            <h1 className="display-font text-2xl md:text-3xl font-bold text-(--text-main)">
              Rajat Sharma &mdash; Resume
            </h1>
            <p className="text-xs md:text-sm text-(--text-muted) mt-1">
              B.Tech CSE @ Kanpur Institute of Technology &middot; Co-Founder @ Pradite &middot; SDE Intern @ Sparqor
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* View Mode Toggle */}
            <div className="flex items-center rounded-lg bg-black/35 border border-(--border) p-1">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  viewMode === "interactive"
                    ? "bg-(--accent) text-[#0e0e11] font-semibold"
                    : "text-(--text-muted) hover:text-(--text-main)"
                }`}
              >
                <Eye size={13} />
                <span>Interactive</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode("pdf")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                  viewMode === "pdf"
                    ? "bg-(--accent) text-[#0e0e11] font-semibold"
                    : "text-(--text-muted) hover:text-(--text-main)"
                }`}
              >
                <FileText size={13} />
                <span>PDF Viewer</span>
              </button>
            </div>

            {/* Download & External Open */}
            <MagneticButton strength={0.22}>
              <button
                type="button"
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-lg bg-(--accent) hover:brightness-105 text-[#0e0e11] px-4 py-2 text-xs font-semibold transition-all cursor-pointer"
              >
                {downloading ? (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download size={14} />
                    <span>Download PDF</span>
                  </>
                )}
              </button>
            </MagneticButton>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 rounded-lg border border-(--border) bg-black/30 hover:border-(--accent)/50 text-(--text-main) px-3.5 py-2 text-xs font-mono font-semibold transition-colors"
            >
              <span>New Tab</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* Conditional Rendering: PDF Embed vs. Interactive Structured Resume */}
      {viewMode === "pdf" ? (
        <ScrollReveal>
          <div className="section-card rounded-2xl p-3 overflow-hidden shadow-2xl">
            <div className="rounded-xl overflow-hidden bg-[#1e1e20] border border-(--border) min-h-[750px]">
              <iframe
                src="/resume.pdf#toolbar=1"
                title="Rajat Sharma Resume"
                data-cursor="native"
                className="w-full h-[780px] border-none"
              />
            </div>
            <div className="flex items-center justify-between px-3 py-2 text-xs text-(--text-muted) font-mono">
              <span>Embedded PDF preview rendered via browser PDF engine</span>
              <a
                href="/resume.pdf"
                download="Rajat_Sharma_Resume.pdf"
                className="text-(--accent) hover:underline inline-flex items-center gap-1"
              >
                Trouble viewing? Download directly <Download size={11} />
              </a>
            </div>
          </div>
        </ScrollReveal>
      ) : (
        <div className="space-y-5">
          {/* Header Info Banner */}
          <ScrollReveal>
            <GlowCard as="div" className="rounded-2xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 text-xs md:text-sm text-(--text-main) font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} className="text-(--accent)" />
                  <span>Kanpur, UP, India</span>
                </span>
                <a
                  href="mailto:rajat.sharma.myid1@gmail.com"
                  className="flex items-center gap-1.5 hover:text-(--accent) transition-colors"
                >
                  <Mail size={14} className="text-(--accent)" />
                  <span>rajat.sharma.myid1@gmail.com</span>
                </a>
                <span className="flex items-center gap-1.5">
                  <Phone size={14} className="text-emerald-400" />
                  <span>+91 9810895404</span>
                </span>
                <a
                  href="https://linkedin.com/in/rajat-sharma-9a053128b/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-(--accent) transition-colors"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="https://github.com/RajatSharma404"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-(--accent) transition-colors"
                >
                  GitHub ↗
                </a>
                <a
                  href="https://leetcode.com/u/RajatSharma404/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-(--accent) transition-colors text-(--accent)"
                >
                  LeetCode ↗
                </a>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Education */}
          <ScrollReveal delay={0.05}>
            <GlowCard as="div" className="rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <GraduationCap size={18} className="text-(--accent)" />
                <h2 className="display-font text-lg font-bold uppercase tracking-wider text-(--text-main)">
                  Education
                </h2>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-2 border-l-2 border-(--accent)/50 pl-4 ml-1">
                <div>
                  <h3 className="text-base font-bold text-(--text-main)">
                    Kanpur Institute of Technology (AKTU)
                  </h3>
                  <p className="text-xs md:text-sm text-(--text-muted)">
                    Bachelor of Technology in Computer Science &amp; Engineering &middot;{" "}
                    <span className="text-(--accent) font-semibold font-mono">CGPA: 7.2 / 10.0</span>
                  </p>
                </div>
                <span className="text-xs font-mono text-(--text-muted) bg-black/30 border border-(--border) px-2.5 py-1 rounded-md">
                  2023 &ndash; 2027 &middot; Kanpur, India
                </span>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Work Experience */}
          <ScrollReveal delay={0.08}>
            <GlowCard as="div" className="rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <Briefcase size={18} className="text-(--accent)" />
                <h2 className="display-font text-lg font-bold uppercase tracking-wider text-(--text-main)">
                  Work Experience
                </h2>
              </div>

              {/* Pradite */}
              <div className="border-l-2 border-(--accent)/60 pl-4 ml-1 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                      <span>Pradite</span>
                      <span className="text-xs font-mono font-medium text-(--accent) border border-(--accent)/35 bg-(--accent)/10 px-2 py-0.5 rounded">
                        Co-Founder &amp; Full Stack Engineer
                      </span>
                    </h3>
                    <p className="text-xs text-(--text-muted) font-mono">Kanpur / New Delhi, India</p>
                  </div>
                  <span className="text-xs font-mono text-(--text-muted) bg-black/30 border border-(--border) px-2.5 py-1 rounded-md">
                    June 2026 &ndash; Present
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs md:text-sm text-(--text-muted) leading-relaxed list-disc list-inside">
                  <li>
                    Co-founded and architected an in-browser cloud workspace, integrating Monaco Editor with real-time token-stream parsing in React 19 and TypeScript.
                  </li>
                  <li>
                    Built client-side cancellation tokens so user interrupts immediately sever the WebSocket, preventing redundant model API consumption.
                  </li>
                  <li>
                    Implemented cryptographic session persistence and Supabase PostgreSQL Row-Level Security (RLS) with sub-50ms validation.
                  </li>
                  <li>
                    Eliminated subscriber leaks via Zustand refactoring (60 FPS) and authored Vitest + GitHub Actions CI regression pipelines.
                  </li>
                </ul>
              </div>

              {/* Sparqor Technologies */}
              <div className="border-l-2 border-emerald-400/50 pl-4 ml-1 space-y-2 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                      <span>Sparqor Technologies</span>
                      <span className="text-xs font-mono font-medium text-emerald-300 border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 rounded">
                        Software Engineer Intern (Full Stack)
                      </span>
                    </h3>
                    <p className="text-xs text-(--text-muted) font-mono">Remote</p>
                  </div>
                  <span className="text-xs font-mono text-(--text-muted) bg-black/30 border border-(--border) px-2.5 py-1 rounded-md">
                    May 2026 &ndash; July 2026
                  </span>
                </div>
                <ul className="space-y-1.5 text-xs md:text-sm text-(--text-muted) leading-relaxed list-disc list-inside">
                  <li>
                    Shipped full-stack production features across two client web platforms using Next.js 16, React 19, TypeScript, and PostgreSQL with Gemini LLM endpoints.
                  </li>
                  <li>
                    Built backend evaluation modules in Go 1.25 and Node.js with indexed PostgreSQL schemas processing concurrent candidate tests in sub-80ms.
                  </li>
                  <li>
                    Triaged and patched asynchronous data-fetching race conditions during staging deployments with strict TypeScript standards.
                  </li>
                </ul>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Projects */}
          <ScrollReveal delay={0.1}>
            <GlowCard as="div" className="rounded-2xl p-6 space-y-5">
              <div className="flex items-center gap-2 mb-2">
                <FolderGit2 size={18} className="text-(--accent)" />
                <h2 className="display-font text-lg font-bold uppercase tracking-wider text-(--text-main)">
                  Technical Projects
                </h2>
              </div>

              {/* Hybrid GraphRAG */}
              <div className="border-l-2 border-(--accent)/50 pl-4 ml-1 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                    <span>Hybrid GraphRAG Engine: Neo4j + Louvain Knowledge Graph RAG</span>
                    <a
                      href="https://github.com/RajatSharma404/GraphRAG"
                      target="_blank"
                      rel="noreferrer"
                      className="text-(--accent) hover:underline inline-flex items-center gap-0.5 text-xs font-mono"
                    >
                      <span>repo</span> <ExternalLink size={10} />
                    </a>
                  </h3>
                  <span className="text-xs font-mono text-(--text-muted)">2026</span>
                </div>
                <p className="text-xs font-mono text-(--accent)">
                  Python 3.13, FastAPI, Neo4j 5.20, NetworkX, Ollama, React 19, Three.js
                </p>
                <ul className="space-y-1 text-xs md:text-sm text-(--text-muted) list-disc list-inside">
                  <li>
                    Built a ground-up GraphRAG pipeline achieving 0.931 Ragas composite score (vs. 0.697 baseline) with 0.925 faithfulness and 0.920 multi-hop recall.
                  </li>
                  <li>
                    Implemented 1-to-2 hop Cypher local traversals and parallel ThreadPool Map-Reduce global synthesis over Louvain entity communities.
                  </li>
                </ul>
              </div>

              {/* NotebookLM-lite */}
              <div className="border-l-2 border-emerald-400/40 pl-4 ml-1 space-y-1.5 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                    <span>NotebookLM-lite: Local-First Hybrid Search &amp; Audio Research OS</span>
                    <a
                      href="https://github.com/RajatSharma404/NotebookLM-lite"
                      target="_blank"
                      rel="noreferrer"
                      className="text-(--accent) hover:underline inline-flex items-center gap-0.5 text-xs font-mono"
                    >
                      <span>repo</span> <ExternalLink size={10} />
                    </a>
                  </h3>
                  <span className="text-xs font-mono text-(--text-muted)">2026</span>
                </div>
                <p className="text-xs font-mono text-emerald-300">
                  Python, FastAPI, SQLite FTS5, ChromaDB, FlashRank ONNX, React 18, Edge-TTS
                </p>
                <ul className="space-y-1 text-xs md:text-sm text-(--text-muted) list-disc list-inside">
                  <li>
                    Engineered FTS5 + Chroma RRF hybrid retrieval cutting 50k-chunk keyword search from 3,827ms to 8.2ms, paired with FlashRank re-ranking.
                  </li>
                  <li>
                    Built CitationVerifier (&gt;0.95 citation accuracy) and concurrent Edge-TTS HTTP 206 streaming verified by 94 passing tests (47 Pytest + 47 Vitest).
                  </li>
                </ul>
              </div>

              {/* DSA Tracker Pro */}
              <div className="border-l-2 border-white/25 pl-4 ml-1 space-y-1.5 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                    <span>DSA Tracker Pro: Precision Technical Interview System</span>
                    <a
                      href="https://dsa-ready.vercel.app"
                      target="_blank"
                      rel="noreferrer"
                      className="text-(--accent) hover:underline inline-flex items-center gap-0.5 text-xs font-mono"
                    >
                      <span>dsa-ready.vercel.app</span> <ExternalLink size={10} />
                    </a>
                  </h3>
                  <span className="text-xs font-mono text-(--text-muted)">2025 &ndash; 2026</span>
                </div>
                <p className="text-xs font-mono text-(--text-muted)">
                  TypeScript, Next.js 15, React 19, Express 5, Prisma ORM, PostgreSQL, Docker
                </p>
                <ul className="space-y-1 text-xs md:text-sm text-(--text-muted) list-disc list-inside">
                  <li>
                    Modeled recall decay via SM-2/FSRS spaced repetition across 22 roadmaps and 460+ problems with sub-80ms PostgreSQL/Prisma telemetry (17★ GitHub).
                  </li>
                </ul>
              </div>

              {/* Ghost AI */}
              <div className="border-l-2 border-white/25 pl-4 ml-1 space-y-1.5 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-(--text-main) flex flex-wrap items-center gap-2">
                    <span>Ghost AI: Cloud Architecture Canvas &amp; IaC Generator</span>
                    <a
                      href="https://github.com/RajatSharma404/ghost-ai"
                      target="_blank"
                      rel="noreferrer"
                      className="text-(--accent) hover:underline inline-flex items-center gap-0.5 text-xs font-mono"
                    >
                      <span>repo</span> <ExternalLink size={10} />
                    </a>
                  </h3>
                  <span className="text-xs font-mono text-(--text-muted)">2025</span>
                </div>
                <p className="text-xs font-mono text-(--text-muted)">
                  Next.js 16, React 19, TypeScript, Liveblocks WebSockets, React Flow, Docker, AWS
                </p>
                <ul className="space-y-1 text-xs md:text-sm text-(--text-muted) list-disc list-inside">
                  <li>
                    Converts natural language into DAG topologies and Docker/K8s/Terraform manifests in sub-3s with multiplayer Liveblocks sync.
                  </li>
                </ul>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Technical Skills */}
          <ScrollReveal delay={0.12}>
            <GlowCard as="div" className="rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Cpu size={18} className="text-(--accent)" />
                <h2 className="display-font text-lg font-bold uppercase tracking-wider text-(--text-main)">
                  Technical Skills
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                  <p className="text-[11px] uppercase tracking-wider font-mono font-semibold text-(--accent)">
                    Languages
                  </p>
                  <p className="mt-1 text-xs md:text-sm text-(--text-main)">
                    Python 3.13, TypeScript, JavaScript (ES6+), C++, Java 17, Go 1.25, SQL
                  </p>
                </div>

                <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                  <p className="text-[11px] uppercase tracking-wider font-mono font-semibold text-(--accent)">
                    AI &amp; Retrieval Systems
                  </p>
                  <p className="mt-1 text-xs md:text-sm text-(--text-main)">
                    FastAPI, Neo4j, SQLite FTS5, ChromaDB, FlashRank ONNX, Ollama, Gemini API
                  </p>
                </div>

                <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                  <p className="text-[11px] uppercase tracking-wider font-mono font-semibold text-(--accent)">
                    Frontend &amp; Realtime
                  </p>
                  <p className="mt-1 text-xs md:text-sm text-(--text-main)">
                    React 19, Next.js 16, Tailwind CSS, Monaco Editor, React Flow, Liveblocks, Zustand
                  </p>
                </div>

                <div className="rounded-xl border border-(--border) bg-black/30 p-4">
                  <p className="text-[11px] uppercase tracking-wider font-mono font-semibold text-(--accent)">
                    Databases &amp; DevOps
                  </p>
                  <p className="mt-1 text-xs md:text-sm text-(--text-main)">
                    PostgreSQL, Prisma, Supabase, Docker Compose, AWS (EC2, S3), Vitest, Pytest, CI/CD
                  </p>
                </div>
              </div>
            </GlowCard>
          </ScrollReveal>

          {/* Key Achievements */}
          <ScrollReveal delay={0.14}>
            <GlowCard as="div" className="rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Trophy size={18} className="text-(--accent)" />
                <h2 className="display-font text-lg font-bold uppercase tracking-wider text-(--text-main)">
                  Key Achievements
                </h2>
              </div>
              <ul className="space-y-2.5 text-xs md:text-sm text-(--text-muted) leading-relaxed list-disc list-inside">
                <li>
                  <strong className="text-(--text-main)">Algorithmic Problem Solving:</strong> Solved 160+ DSA challenges across LeetCode and Codeforces (DP, Graphs, Trees, Sliding Window).
                </li>
                <li>
                  <strong className="text-(--text-main)">Open-Source Project Adoption:</strong> Authored DSA-Tracker Pro (17 organic GitHub stars, dsa-ready.vercel.app) and Hybrid GraphRAG (0.931 Ragas).
                </li>
                <li>
                  <strong className="text-(--text-main)">National Hackathon Finalist:</strong> Built and deployed a full-stack functional web prototype under tight constraints at Chandigarh University National Hackathon.
                </li>
              </ul>
            </GlowCard>
          </ScrollReveal>
        </div>
      )}
    </div>
  );
}
