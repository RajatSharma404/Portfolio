"use client";

import React from "react";
import type { Token } from "@/types/vscode";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export function PackageSection() {
  const tokenClass: Record<Token["type"], string> = {
    kw: "text-(--keyword)",
    str: "text-(--string)",
    com: "text-(--comment)",
    fn: "text-(--function)",
    num: "text-(--number)",
    plain: "text-(--text-main)",
  };

  const packageLines: Token[][] = [
    [{ text: "{", type: "plain" }],
    [{ text: '  "name": "rajat-portfolio",', type: "str" }],
    [{ text: '  "version": "2.1.0",', type: "str" }],
    [
      {
        text: '  "description": "Python & AI Systems Engineer · Co-Founder @ Pradite",',
        type: "str",
      },
    ],
    [
      {
        text: '  "author": "Rajat Sharma <rajat.sharma.myid1@gmail.com>",',
        type: "str",
      },
    ],
    [{ text: '  "skills": {', type: "str" }],
    [
      {
        text: '    "languages": ["Python", "TypeScript", "JavaScript", "C++", "Java", "Go", "SQL"],',
        type: "str",
      },
    ],
    [
      {
        text: '    "ai_and_retrieval": ["FastAPI", "Neo4j", "SQLite FTS5", "ChromaDB", "FlashRank", "Ollama", "Ragas"],',
        type: "str",
      },
    ],
    [
      {
        text: '    "frameworks": ["React 19", "Next.js 16", "Express 5", "Node.js"],',
        type: "str",
      },
    ],
    [{ text: '    "databases": ["PostgreSQL", "Prisma", "Supabase", "SQLite WAL"],', type: "str" }],
    [{ text: '    "tools": ["Docker", "AWS EC2/S3", "Vitest", "Pytest", "Lenis", "Framer Motion"]', type: "str" }],
    [{ text: "  },", type: "plain" }],
    [
      {
        text: '  "available_for": "Python, AI Engineering, and Full-Stack Roles",',
        type: "str",
      },
    ],
    [{ text: '  "license": "MIT"', type: "str" }],
    [{ text: "}", type: "plain" }],
  ];

  return (
    <ScrollReveal className="p-6 font-mono text-xs md:text-sm bg-(--bg-main) min-h-full">
      <div className="rounded-xl bg-black/25 border border-(--border) p-4 space-y-1">
        {packageLines.map((line, lineIdx) => (
          <div
            key={`pkg-${lineIdx + 1}`}
            className="flex items-start gap-4 py-0.5 hover:bg-white/5 rounded px-2 transition-colors"
          >
            <span className="w-6 select-none text-right text-(--text-muted) text-xs">
              {lineIdx + 1}
            </span>
            <span className="flex-1 whitespace-pre-wrap">
              {line.map((token, tokenIdx) => (
                <span
                  key={`token-${lineIdx}-${tokenIdx}`}
                  className={tokenClass[token.type]}
                >
                  {token.text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
