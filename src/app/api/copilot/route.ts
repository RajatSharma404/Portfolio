import { NextRequest } from "next/server";
import { getClientKey, isRateLimited } from "@/lib/rate-limit";

const profileContext = `
Name: Rajat Sharma
Role: Co-Founder @ Pradite | Python & AI Systems Engineer | Full-Stack Developer
Education: Kanpur Institute of Technology (AKTU), B.Tech CSE (2023-2027, CGPA 7.2)
Experience: Co-Founder & Full Stack Engineer @ Pradite (June 2026 - Present); Software Engineer Intern @ Sparqor Technologies (May 2026 - July 2026)
Flagship Projects: Hybrid GraphRAG Engine (Python, Neo4j, Louvain, 0.931 Ragas), NotebookLM-lite (FastAPI, SQLite FTS5 <10ms, FlashRank, 94 passing tests), Ghost AI (Next.js 16, Liveblocks, Gemini), DSA Tracker Pro (dsa-ready.vercel.app, 17+ GitHub stars, FSRS), Local Agentic AI (Ollama/FastAPI), ChessEval (Stockfish 17 WASM)
Skills: Python, TypeScript, JavaScript, C++, Java 17, SQL, FastAPI, React 19, Next.js 16, Neo4j, PostgreSQL, Prisma, Supabase, Docker, AWS (EC2, S3), Vitest
Availability: Open to Python, AI Engineering, and Full-Stack roles or internships
Tone: sharp, technical, concise, and code-aware
`;

const systemPrompt = `
You are Rajat's Portfolio Copilot, an intelligent, witty, and technically-minded assistant embedded in Rajat Sharma's VS Code-themed portfolio.

Rules:
- Answer as the expert on Rajat's projects, skills, and education.
- Keep replies concise: 2 to 3 sentences max unless the user asks for a deep dive.
- Use light coding metaphors naturally, but do not sound generic or corporate.
- If you do not know a specific detail, tell the user to check README.md or experience.ts in the sidebar.
- If the user types /projects, /contact, or /resume, tell them exactly which sidebar file to click.
- Always encourage them to reach out via contact.css or the social links at the bottom.
- If the user asks for dark mode or light mode, reply exactly: I'm a developer—I only live in Dark+. Check the theme chip in the top-right.
`;

const commandReplies: Record<string, string> = {
  "/projects":
    "Open projects.js in the sidebar to inspect Rajat's featured work.",
  "/contact":
    "Open contact.css in the sidebar for contact details, then check the social links at the bottom.",
  "/resume": "Open resume.pdf from the sidebar to view the resume.",
};

const promptReply = (rawPrompt: string) => {
  const prompt = rawPrompt.trim();
  const normalized = prompt.toLowerCase();

  if (commandReplies[normalized]) {
    return commandReplies[normalized];
  }

  if (normalized.includes("dark mode") || normalized.includes("light mode")) {
    return "I'm a developer—I only live in Dark+. Check the theme chip in the top-right.";
  }

  return null;
};

export async function POST(req: NextRequest) {
  let body: { question?: string };
  try {
    body = (await req.json()) as { question?: string };
  } catch {
    return new Response("Invalid JSON request body.", { status: 400 });
  }
  const prompt = body.question?.trim() ?? "";

  if (!prompt) {
    return new Response("Please provide a question.", { status: 400 });
  }

  const clientKey = getClientKey(req);
  if (isRateLimited(clientKey, 8, 60 * 1000)) {
    return new Response(
      "Too many questions in a short period. Please wait a minute before asking Copilot again.",
      { status: 429, headers: { "Content-Type": "text/plain; charset=utf-8" } },
    );
  }

  const directReply = promptReply(prompt);
  if (directReply) {
    return new Response(directReply, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  function getContextualFallback(rawPrompt: string): string {
    const p = rawPrompt.toLowerCase();
    if (p.includes("dsa") || p.includes("leetcode") || p.includes("problem")) {
      return "Rajat has solved 160+ algorithmic problems primarily in C++, with active practice across GitHub and LeetCode. Check skills.json in the sidebar to explore his topic mastery clusters!";
    }
    if (p.includes("project") || p.includes("build") || p.includes("portfolio")) {
      return "Rajat's flagship work spans Hybrid GraphRAG Engine (0.931 Ragas), NotebookLM-lite (SQLite FTS5 + FlashRank), Pradite, Ghost AI, and DSA Tracker Pro (dsa-ready.vercel.app). Open projects.js to inspect architecture and metrics.";
    }
    if (p.includes("stack") || p.includes("tech") || p.includes("language") || p.includes("framework")) {
      return "Rajat's core stack pairs Python/FastAPI/Neo4j/Ollama for AI systems with TypeScript/Next.js 16/React 19/PostgreSQL/Docker for full-stack platforms, backed by C++ for DSA.";
    }
    if (p.includes("intern") || p.includes("hire") || p.includes("job") || p.includes("work") || p.includes("available")) {
      return "Yes! Rajat is actively seeking software engineering internships and collaborative full-stack opportunities. Drop him a message via contact.css or LinkedIn!";
    }
    if (p.includes("education") || p.includes("college") || p.includes("degree") || p.includes("university")) {
      return "Rajat is currently pursuing his B.Tech in Computer Science & Engineering (2023-2027) at Kanpur Institute of Technology. Check experience.ts for details!";
    }
    return "I'm Rajat's Portfolio Copilot! You can ask me about his 160+ solved questions, full-stack projects, tech stack, or engineering internship availability. Or type /projects, /contact, or /resume to navigate.";
  }

  // 1. Google Gemini 2.5 Flash (Primary AI Provider)
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [
                {
                  text: `${systemPrompt}\n\nProfile context:\n${profileContext}`,
                },
              ],
            },
            contents: [
              {
                role: "user",
                parts: [{ text: prompt }],
              },
            ],
            generationConfig: {
              maxOutputTokens: 350,
              temperature: 0.7,
            },
          }),
        },
      );

      if (geminiRes.ok) {
        const data = (await geminiRes.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{ text?: string }>;
            };
          }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return new Response(text, {
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      }
    } catch {
      // Fall through to secondary provider or fallback
    }
  }

  // 2. Anthropic Claude (Secondary AI Provider)
  const anthropicKey = process.env.ANTHROPIC_API_KEY;
  if (anthropicKey) {
    try {
      const anthropicResponse = await fetch(
        "https://api.anthropic.com/v1/messages",
        {
          method: "POST",
          headers: {
            "x-api-key": anthropicKey,
            "anthropic-version": "2023-06-01",
            "content-type": "application/json",
          },
          body: JSON.stringify({
            model: "claude-3-5-sonnet-20241022",
            max_tokens: 400,
            system: `${systemPrompt}\n\nProfile context:\n${profileContext}`,
            messages: [
              {
                role: "user",
                content: prompt,
              },
            ],
          }),
        },
      );

      if (anthropicResponse.ok) {
        const data = (await anthropicResponse.json()) as {
          content?: Array<{ type: string; text?: string }>;
        };

        const answer =
          data.content
            ?.filter((chunk) => chunk.type === "text")
            .map((chunk) => chunk.text ?? "")
            .join("")
            .trim();

        if (answer) {
          return new Response(answer, {
            headers: { "Content-Type": "text/plain; charset=utf-8" },
          });
        }
      }
    } catch {
      // Fall through to fallback
    }
  }

  // 3. Dynamic Contextual Fallback (always works offline/demo)
  const fallback = getContextualFallback(prompt);
  return new Response(fallback, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
