"use client";

import React from "react";
import { ArrowUpRight, Check, Copy, Send } from "lucide-react";
import { useWorkspace } from "@/context/workspace-context";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ui/scroll-reveal";
import { GlowCard } from "@/components/ui/glow-card";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function ContactSection() {
  const {
    contactForm,
    setContactForm,
    contactSubmitting,
    contactFeedback,
    submitContactForm,
    emailCopied,
    copyEmailAddress,
  } = useWorkspace();

  const contactCards = [
    {
      title: "VENTURE",
      value: "pradite.com (Co-Founder)",
      link: "https://pradite.com",
    },
    {
      title: "EMAIL",
      value: "rajat.sharma.myid1@gmail.com",
      link: "mailto:rajat.sharma.myid1@gmail.com",
    },
    {
      title: "LINKEDIN",
      value: "linkedin.com/in/rajat-sharma-9a053128b",
      link: "https://www.linkedin.com/in/rajat-sharma-9a053128b/",
    },
    {
      title: "GITHUB",
      value: "github.com/RajatSharma404",
      link: "https://github.com/RajatSharma404",
    },
    {
      title: "LEETCODE",
      value: "leetcode.com/u/RajatSharma404",
      link: "https://leetcode.com/u/RajatSharma404/",
    },
    {
      title: "RESUME (PDF)",
      value: "Download Rajat_Sharma_Resume.pdf",
      link: "/resume.pdf",
    },
  ];

  return (
    <div className="px-5 py-5 md:px-8 space-y-5">
      <ScrollReveal>
        <section className="section-card panel-sheen rounded-2xl p-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-(--accent) font-mono">
            Direct Communication // contact.css
          </p>
          <h2 className="display-font mt-1.5 text-3xl text-(--text-main)">
            Contact
          </h2>
          <p className="mt-2 text-sm text-(--text-muted)">
            Open for Python / AI Engineering roles, full-stack systems internships, and ambitious engineering collaborations.
          </p>
        </section>
      </ScrollReveal>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <StaggerContainer className="space-y-3">
          {contactCards.map((card) => (
            <StaggerItem key={card.title}>
              <GlowCard as="div" className="rounded-xl p-4">
                <a
                  href={card.link}
                  target={card.link.startsWith("mailto:") ? undefined : "_blank"}
                  rel={card.link.startsWith("mailto:") ? undefined : "noreferrer"}
                  className="flex items-center justify-between gap-2 group"
                >
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-(--accent) font-mono">
                      {card.title}
                    </p>
                    <p className="mt-1 text-sm text-(--text-main) truncate">
                      {card.value}
                    </p>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-(--text-muted) group-hover:text-(--accent) transition-colors"
                  />
                </a>
                {card.title === "EMAIL" && (
                  <button
                    type="button"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-(--border) bg-black/30 px-2.5 py-1 text-xs font-mono text-(--text-main) hover:border-(--accent)/50 hover:text-(--accent) transition-colors"
                    onClick={copyEmailAddress}
                  >
                    {emailCopied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                    <span>{emailCopied ? "Copied to clipboard" : "Copy email"}</span>
                  </button>
                )}
              </GlowCard>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.1}>
          <GlowCard as="div" className="rounded-2xl p-5 md:p-6">
            <form
              className="code-font text-sm"
              onSubmit={submitContactForm}
            >
              <p className="text-(--comment)">{`/* contact.css // direct-dispatch */`}</p>
              <p className="mt-2 text-(--text-main)">Send a direct message:</p>

              <label
                htmlFor="contact-name"
                className="mt-4 block text-[11px] uppercase tracking-[0.2em] text-(--text-muted)"
              >
                Name
              </label>
              <input
                id="contact-name"
                value={contactForm.name}
                onChange={(event) =>
                  setContactForm((prev) => ({
                    ...prev,
                    name: event.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-(--border) bg-black/35 px-3 py-2 text-sm text-(--text-main) outline-none focus:border-(--accent) transition-colors"
                placeholder="Your name"
                required
              />

              <label
                htmlFor="contact-email"
                className="mt-4 block text-[11px] uppercase tracking-[0.2em] text-(--text-muted)"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={contactForm.email}
                onChange={(event) =>
                  setContactForm((prev) => ({
                    ...prev,
                    email: event.target.value,
                  }))
                }
                className="mt-1.5 w-full rounded-lg border border-(--border) bg-black/35 px-3 py-2 text-sm text-(--text-main) outline-none focus:border-(--accent) transition-colors"
                placeholder="you@example.com"
                required
              />

              <label
                htmlFor="contact-message"
                className="mt-4 block text-[11px] uppercase tracking-[0.2em] text-(--text-muted)"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                value={contactForm.message}
                onChange={(event) =>
                  setContactForm((prev) => ({
                    ...prev,
                    message: event.target.value,
                  }))
                }
                className="mt-1.5 min-h-32 w-full rounded-lg border border-(--border) bg-black/35 px-3 py-2 text-sm text-(--text-main) outline-none focus:border-(--accent) transition-colors"
                placeholder="Tell me about the role, project, or collaboration..."
                maxLength={3000}
                required
              />

              {/* Honeypot anti-spam field */}
              <input
                id="contact-website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={contactForm.website}
                onChange={(event) =>
                  setContactForm((prev) => ({
                    ...prev,
                    website: event.target.value,
                  }))
                }
                className="hidden"
              />

              <div className="mt-5">
                <MagneticButton>
                  <button
                    type="submit"
                    aria-label="Send contact message"
                    className="inline-flex items-center gap-2 rounded-lg border border-(--accent) bg-(--accent) px-6 py-2.5 text-xs font-semibold text-[#0e0e11] transition hover:brightness-105 disabled:opacity-60"
                    disabled={contactSubmitting}
                  >
                    <Send size={13} />
                    <span>{contactSubmitting ? "Sending..." : "Send Message"}</span>
                  </button>
                </MagneticButton>
              </div>

              {contactFeedback && (
                <p
                  className="mt-3 text-xs text-emerald-300"
                  role="status"
                  aria-live="polite"
                >
                  {contactFeedback}
                </p>
              )}
            </form>
          </GlowCard>
        </ScrollReveal>
      </div>
    </div>
  );
}
