"use client";

import React, { useRef, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bot, Send, X, Sparkles } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function CopilotChat() {
  const {
    chatOpen,
    setChatOpen,
    chatLoading,
    chatMessages,
    askCopilot,
    chatBoost,
  } = useWorkspace();

  const [chatInput, setChatInput] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const maxMessages = 15 + chatBoost;
  const userMessageCount = chatMessages.filter((m) => m.role === "user").length;

  useEffect(() => {
    if (chatOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatMessages, chatOpen]);

  const quickPrompts = [
    "What's your tech stack?",
    "Tell me about your projects",
    "Are you available for internships?",
    "What are your hobbies?",
  ];

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-9 right-4 sm:right-6 z-40">
        <MagneticButton strength={0.2}>
          <button
            aria-label="Open Copilot assistant"
            className="relative rounded-full border border-(--border) bg-(--bg-tabbar)/95 backdrop-blur-sm px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs text-(--text-main) shadow-xl hover:border-(--accent)/60 hover:bg-(--bg-sidebar) transition-colors flex items-center gap-1.5"
            onClick={() => setChatOpen((prev) => !prev)}
          >
            <Sparkles size={14} className="text-(--accent)" />
            <span className="hidden sm:inline font-mono text-xs font-medium">
              Ask Copilot
            </span>
            <span className="sm:hidden font-mono text-xs font-medium">Copilot</span>
          </button>
        </MagneticButton>
      </div>

      {/* Slide-Up Chat Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.aside
            data-lenis-prevent
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 sm:right-8 z-50 flex h-105 w-[92vw] max-w-90 flex-col rounded-2xl border border-(--border) bg-(--bg-main)/95 backdrop-blur-md shadow-2xl overflow-hidden"
            role="dialog"
            aria-label="Copilot Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-(--border) px-4 py-3 bg-(--bg-sidebar)">
              <div className="flex items-center gap-2">
                <Bot size={16} className="text-(--accent)" />
                <span className="text-sm font-semibold text-(--text-main)">
                  Rajat&apos;s Copilot
                </span>
                <span className="text-[10px] rounded border border-(--accent)/35 bg-(--accent)/10 px-1.5 py-0.5 text-(--accent) font-mono">
                  AI
                </span>
              </div>
              <button
                aria-label="Close Copilot"
                onClick={() => setChatOpen(false)}
                className="p-1 rounded hover:bg-white/10 text-(--text-muted) hover:text-(--text-main) transition-colors"
              >
                <X size={14} />
              </button>
            </div>

            {/* Message Feed */}
            <div className="scroll-thin flex-1 space-y-3 overflow-y-auto p-4 text-xs">
              {chatMessages.map((msg, idx) => (
                <div
                  key={`${msg.role}-${idx}`}
                  className={`flex ${
                    msg.role === "assistant" ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-5 ${
                      msg.role === "assistant"
                        ? "bg-black/35 text-(--text-main) border border-(--border)"
                        : "bg-(--accent) text-[#0e0e11] font-semibold"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Streaming / Typing Skeleton */}
              {chatLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl p-3 bg-black/35 space-y-2 border border-(--border) max-w-[85%] w-60">
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="h-2.5 bg-(--accent)/25 rounded w-3/4"
                    />
                    <motion.div
                      animate={{ opacity: [0.4, 1, 0.4] }}
                      transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                      className="h-2.5 bg-(--accent)/25 rounded w-full"
                    />
                  </div>
                </div>
              )}

              {/* Quick Prompts */}
              <div className="pt-2 flex flex-wrap gap-1.5">
                {quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    className="rounded-md border border-(--border) bg-black/25 px-2.5 py-1 text-[11px] text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors"
                    onClick={() => askCopilot(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              className="flex gap-2 border-t border-(--border) p-3 bg-(--bg-sidebar)"
              onSubmit={(e) => {
                e.preventDefault();
                if (userMessageCount < maxMessages && chatInput.trim()) {
                  const q = chatInput;
                  setChatInput("");
                  askCopilot(q);
                }
              }}
            >
              <input
                aria-label="Copilot question"
                className="flex-1 rounded-lg border border-(--border) bg-black/35 px-3 py-2 text-xs text-(--text-main) placeholder:text-(--text-muted) outline-none focus:border-(--accent) disabled:opacity-50"
                placeholder={
                  userMessageCount >= maxMessages
                    ? "Question limit reached"
                    : "Ask anything about Rajat..."
                }
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                disabled={userMessageCount >= maxMessages || chatLoading}
              />
              <button
                type="submit"
                disabled={
                  userMessageCount >= maxMessages ||
                  chatLoading ||
                  !chatInput.trim()
                }
                className="rounded-lg bg-(--accent) px-3.5 py-2 text-xs font-semibold text-[#0e0e11] hover:brightness-105 disabled:opacity-50 transition-all flex items-center justify-center"
              >
                <Send size={13} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
