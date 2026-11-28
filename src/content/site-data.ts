export type ProjectCategory =
  | "All"
  | "AI"
  | "Python"
  | "Systems"
  | "Web"
  | "Venture"
  | "Productivity";

export type ProjectTag = Exclude<ProjectCategory, "All">;

export type ProjectItem = {
  slug: string;
  title: string;
  description: string;
  impact: string;
  metricBadge?: string;
  architectureFlow?: string[];
  stack: string[];
  github: string;
  live: string;
  category: ProjectTag;
  categories?: ProjectTag[];
  highlights: string[];
  featured: boolean;
};

export const projectItems: ProjectItem[] = [
  {
    slug: "pradite",
    title: "Pradite",
    description:
      "Privacy-first BYOK AI developer platform and in-browser code editor where code stays local and session memory is cryptographically secured.",
    impact:
      "Co-founded and engineered an in-browser workspace integrating Monaco Editor, WebSocket cancellation tokens, Supabase RLS (<50ms validation), and client-side encryption.",
    metricBadge: "60 FPS · <50ms RLS",
    architectureFlow: ["Monaco Editor", "Token Stream", "Cancel Tokens", "Supabase RLS"],
    stack: [
      "React 19",
      "TypeScript",
      "Monaco Editor",
      "WebSockets",
      "Supabase",
      "libsodium",
      "Vitest",
    ],
    github: "https://github.com/RajatSharma404",
    live: "https://pradite.com",
    category: "Venture",
    categories: ["Venture", "AI", "Systems"],
    highlights: [
      "Co-Founder & Core Engineer building privacy-first AI developer tooling",
      "Client-side cancellation tokens immediately sever WebSockets on interrupt to stop wasted inference",
      "Refactored Zustand global state subscribers to eliminate leaks and sustain 60 FPS across tabs",
      "Automated Vitest test suites and CI verification pipelines",
    ],
    featured: true,
  },
  {
    slug: "graphrag",
    title: "Hybrid GraphRAG Engine",
    description:
      "Ground-up Python Graph Retrieval-Augmented Generation engine combining Neo4j topological traversals, Louvain clustering, and local Ollama synthesis.",
    impact:
      "Achieved a 0.931 Ragas composite score (vs. 0.697 flat vector RAG baseline) with 0.925 faithfulness and 0.920 multi-hop recall using zero wrapper bloat.",
    metricBadge: "0.931 RAGAS · Neo4j",
    architectureFlow: ["SHA-256 Chunk", "Neo4j Graph", "Louvain Clusters", "SSE Stream"],
    stack: [
      "Python 3.13",
      "FastAPI",
      "Neo4j 5.20",
      "NetworkX",
      "Ollama",
      "React 19",
      "Three.js",
    ],
    github: "https://github.com/RajatSharma404/GraphRAG",
    live: "https://github.com/RajatSharma404/GraphRAG",
    category: "AI",
    categories: ["AI", "Python", "Systems"],
    highlights: [
      "1-to-2 hop Cypher multi-hop traversal for Local Search and parallel ThreadPool Map-Reduce for Global Search",
      "Louvain modularity optimization in NetworkX for hierarchical community summaries",
      "Dual-UI: React 19 + Three.js 3D WebGL force graph studio and Streamlit Ragas evaluation dashboard",
      "Verified with Ragas benchmarks (0.950 relevancy, 0.920 precision) and 8/8 passing Pytest tests",
    ],
    featured: true,
  },
  {
    slug: "notebooklm-lite",
    title: "NotebookLM-lite",
    description:
      "Local-first Python & React research notebook featuring SQLite FTS5 + Chroma hybrid search, FlashRank re-ranking, grounded citations, and dual-host audio overviews.",
    impact:
      "Reduced keyword search latency at 50k chunks from 3,827ms to 8.2ms via native SQLite FTS5 while achieving >0.95 citation accuracy and 94 passing tests.",
    metricBadge: "8.2ms FTS5 · 94 Tests",
    architectureFlow: ["PDF/DOCX Ingest", "FTS5 + Chroma RRF", "FlashRank", "Citation Verifier"],
    stack: [
      "Python",
      "FastAPI",
      "SQLite FTS5",
      "ChromaDB",
      "FlashRank ONNX",
      "React 18",
      "Edge-TTS",
    ],
    github: "https://github.com/RajatSharma404/NotebookLM-lite",
    live: "https://github.com/RajatSharma404/NotebookLM-lite",
    category: "AI",
    categories: ["AI", "Python", "Systems"],
    highlights: [
      "Reciprocal Rank Fusion (k=60) over SQLite FTS5 BM25 + Chroma dense embeddings + FlashRank cross-encoder",
      "Automated CitationVerifier scores claim containment and achieves 1.000 abstention accuracy",
      "Concurrent Edge-TTS podcast generation with HTTP 206 Partial Content Range waveform scrubbing",
      "47 Pytest backend tests + 47 Vitest frontend tests passing with zero OpenAPI breaking changes",
    ],
    featured: true,
  },
  {
    slug: "ghost-ai",
    title: "Ghost AI",
    description:
      "Collaborative visual cloud architecture canvas transforming natural language prompts into DAG topologies, IaC manifests, and cloud cost estimates.",
    impact:
      "Achieves sub-3s DAG generation via streaming Gemini endpoints with adaptive retry backoff and conflict-free multiplayer sync over Liveblocks WebSockets.",
    metricBadge: "Sub-3s DAG · IaC",
    architectureFlow: ["Prompt / Voice", "Gemini Stream", "React Flow DAG", "Liveblocks Sync"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Liveblocks",
      "React Flow",
      "Gemini API",
      "Docker",
    ],
    github: "https://github.com/RajatSharma404/ghost-ai",
    live: "https://ghost-ai-omega-ten.vercel.app",
    category: "AI",
    categories: ["AI", "Web", "Systems"],
    highlights: [
      "Converts plain-English requirements into validated DAG topologies and Docker/K8s/Terraform manifests",
      "Real-time multiplayer presence and conflict-free state synchronization via Liveblocks WebSockets",
      "Automated security audit, OpenAPI 3.0 scaffolding, and multi-cloud cost projection",
      "Adaptive exponential retry backoff preventing LLM timeout stalls",
    ],
    featured: true,
  },
  {
    slug: "dsa-tracker",
    title: "DSA Tracker Pro",
    description:
      "Full-stack algorithmic interview workstation modeling recall decay via SM-2/FSRS spaced repetition across 22 roadmaps and 460+ problems.",
    impact:
      "Sustains 95% 60-day retention with sub-80ms PostgreSQL/Prisma telemetry, an in-browser execution tracer, Manifest V3 LeetCode sync, and 17+ GitHub stars.",
    metricBadge: "17★ · <80ms DB",
    architectureFlow: ["Manifest V3 Sync", "FSRS Decay", "Prisma/Postgres", "Code Tracer"],
    stack: [
      "TypeScript",
      "Next.js 15",
      "React 19",
      "Express 5",
      "Prisma",
      "PostgreSQL",
      "Docker",
    ],
    github: "https://github.com/RajatSharma404/DSA-Tracker",
    live: "https://dsa-ready.vercel.app",
    category: "Productivity",
    categories: ["Productivity", "Systems", "Web"],
    highlights: [
      "17+ organic GitHub stars and live deployment at dsa-ready.vercel.app",
      "SM-2 & FSRS memory decay scheduling across Blind 75, NeetCode 150, Grind 169, and 19 more roadmaps",
      "Step-by-step JavaScript code tracer + animated Python/C++ algorithm walkthroughs",
      "Normalized PostgreSQL schema with connection pooling executing telemetry queries in <80ms",
    ],
    featured: true,
  },
  {
    slug: "agentic-ai",
    title: "Local Agentic AI",
    description:
      "Fully local autonomous Python reasoning agent executing multi-step tool calls, code execution, file ops, and web search with Ollama and FastAPI.",
    impact:
      "Runs private ReAct reasoning loops completely offline on local open-weight models (Qwen 2.5 Coder) with persistent SQLite conversation state.",
    metricBadge: "100% Local · ReAct",
    architectureFlow: ["FastAPI", "ReAct Loop", "Ollama Qwen2.5", "Tool Sandbox"],
    stack: ["Python", "FastAPI", "Ollama", "SQLite", "Local LLMs", "Tool Routing"],
    github: "https://github.com/RajatSharma404/Agentic-AI",
    live: "https://github.com/RajatSharma404/Agentic-AI",
    category: "Python",
    categories: ["AI", "Python", "Systems"],
    highlights: [
      "Autonomous ReAct loop dispatching search_web, run_code, read_file, write_file, and system tools",
      "Modular tool registry protocol running zero-cost local inference via Ollama",
      "Persistent SQLite conversation storage with clean FastAPI endpoints",
    ],
    featured: true,
  },
  {
    slug: "chess-eval",
    title: "ChessEval",
    description:
      "Browser-native chess position analyzer executing multi-threaded Stockfish 17 WebAssembly directly on client Web Workers.",
    impact:
      "Delivers depth 24+ engine evaluations, blunder detection, and PGN accuracy scoring inside the browser with zero backend inference cost.",
    metricBadge: "Depth 24+ · WASM",
    architectureFlow: ["PGN Parser", "Web Workers", "Stockfish 17 WASM", "Eval Bar"],
    stack: [
      "TypeScript",
      "React",
      "Stockfish 17 WASM",
      "Web Workers",
      "Tailwind CSS",
    ],
    github: "https://github.com/RajatSharma404/Chess-Eval",
    live: "https://github.com/RajatSharma404/Chess-Eval",
    category: "Systems",
    categories: ["AI", "Systems"],
    highlights: [
      "Multi-threaded Stockfish 17 compiled to WebAssembly running off the main thread",
      "Real-time dynamic advantage bar and move-by-move centipawn blunder analysis",
      "Full PGN parse and export pipeline with zero server roundtrips",
    ],
    featured: true,
  },
  {
    slug: "fitness-roadmap",
    title: "FitFlow",
    description:
      "Evidence-based progression and embedded code workspace platform built with Monaco Editor Vim keybindings, Prisma, PostgreSQL, and Docker Compose.",
    impact:
      "Combines progressive periodization math with an embedded Vim-enabled workspace, relational PostgreSQL schema, and reproducible multi-container Docker setup.",
    metricBadge: "Vim Monaco · Docker",
    architectureFlow: ["Next.js 16", "Monaco Vim", "Prisma ORM", "PostgreSQL"],
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Monaco Editor",
      "Prisma",
      "PostgreSQL",
      "Docker",
    ],
    github: "https://github.com/RajatSharma404/Fitness-Roadmap",
    live: "https://github.com/RajatSharma404/Fitness-Roadmap",
    category: "Web",
    categories: ["Web", "Productivity"],
    highlights: [
      "Monaco Editor integrated with custom Vim keybinding modes inside Next.js 16",
      "Dynamic weekly volume load calculations and gamified progression mechanics",
      "Reproducible multi-container Docker Compose setup with Vitest test coverage",
    ],
    featured: false,
  },
  {
    slug: "interactive-portfolio",
    title: "VS Code Portfolio OS",
    description:
      "Interactive VS Code developer operating system featuring Lenis smooth scroll, custom cursor, 8 themes, dual code/preview split view, Copilot AI, and terminal CLI.",
    impact:
      "Turns a static developer resume into an inspectable browser IDE where engineers can read source tokens, run CLI commands, and test live telemetry.",
    metricBadge: "8 Themes · Live CLI",
    architectureFlow: ["Next.js 16", "Lenis + Motion", "Token Engine", "Web Audio"],
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS v4",
      "Framer Motion",
      "Lenis",
      "Web Audio API",
      "TypeScript",
    ],
    github: "https://github.com/RajatSharma404/Portfolio",
    live: "https://portfolio-chi-self-31.vercel.app",
    category: "Web",
    categories: ["Web", "Systems"],
    highlights: [
      "8 authentic VS Code color themes driven by instant CSS variable token switching",
      "Zero-latency Cherry MX mechanical audio synthesis via Web Audio API",
      "Real-time GitHub telemetry API, interactive terminal with Neofetch/Matrix/Dino, and Split Screen mode",
      "Lenis momentum scrolling, desktop custom cursor, and GPU-composited animations",
    ],
    featured: false,
  },
];

export const siteMeta = {
  deployedOn: "Vercel",
  lastUpdated: "2026-11-28",
};
