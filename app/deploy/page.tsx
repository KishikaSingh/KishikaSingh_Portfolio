"use client";

import React, { useState } from "react";
import { siteConfig } from "@/data/siteConfig";
import { Linkedin, Mail, Github, ArrowUpRight, Send, CheckCircle2 } from "lucide-react";

export default function DeployPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setStatus("sending");

    const mailtoUrl = `mailto:${siteConfig.author.email}?subject=${encodeURIComponent(
      subject || "Cloud/DevOps Opportunity for Kishika"
    )}&body=${encodeURIComponent(
      `From: ${name} (${email})\n\nMessage:\n${message}`
    )}`;

    setTimeout(() => {
      setStatus("sent");
      window.location.href = mailtoUrl;
    }, 400);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 space-y-12">
      {/* Header */}
      <div className="space-y-3 pb-6 border-b border-white/5">
        <div className="text-xs font-medium text-cosmic-primary tracking-wide uppercase">
          Direct Contact
        </div>
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
          Get in Touch
        </h1>
        <p className="text-sm sm:text-base text-cosmic-muted max-w-xl font-light">
          Whether you have an internship opportunity, want to talk cloud architectures, or collaborate on a workshop—reach out below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Direct Channels */}
        <div className="space-y-4">
          <div className="p-6 rounded-3xl bg-cosmic-surface border border-white/5 space-y-3">
            <span className="text-xs uppercase tracking-wider text-white/70 font-semibold block">
              Channels
            </span>

            <div className="space-y-2 text-sm">
              <a
                href={siteConfig.author.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-2xl bg-white/2 hover:bg-white/5 border border-white/5 flex items-center justify-between text-white transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-cosmic-secondary" />
                  <span>LinkedIn</span>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href={`mailto:${siteConfig.author.email}`}
                className="p-3 rounded-2xl bg-white/2 hover:bg-white/5 border border-white/5 flex items-center justify-between text-white transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 text-cosmic-primary" />
                  <span>Email</span>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>

              <a
                href={siteConfig.author.github}
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-2xl bg-white/2 hover:bg-white/5 border border-white/5 flex items-center justify-between text-white transition-colors group"
              >
                <div className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-white" />
                  <span>GitHub</span>
                </div>
                <ArrowUpRight className="h-4 w-4 opacity-50 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-cosmic-surface border border-white/5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-cosmic-primary">
              <span className="h-2 w-2 rounded-full bg-cosmic-primary animate-pulse" />
              <span>Available for Internships</span>
            </div>
            <p className="text-xs text-cosmic-muted font-light leading-relaxed">
              Open to remote and hybrid Cloud Engineering, DevOps, and SRE roles.
            </p>
          </div>
        </div>

        {/* Message Form */}
        <div className="md:col-span-2 p-8 rounded-3xl bg-cosmic-surface border border-white/5 space-y-6">
          <h2 className="text-lg font-bold text-white tracking-tight">
            Send a Direct Transmission
          </h2>

          {status === "sent" ? (
            <div className="p-8 rounded-2xl bg-[#141817] border border-cosmic-success/30 text-center space-y-3">
              <CheckCircle2 className="h-10 w-10 text-cosmic-success mx-auto" />
              <h3 className="text-base font-bold text-white">
                Message Prepared!
              </h3>
              <p className="text-xs text-cosmic-muted max-w-sm mx-auto font-light">
                Your email client was opened with your message pre-filled. You can also reach Kishika directly at {siteConfig.author.email}.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-xs text-cosmic-primary underline pt-2"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name-input" className="text-xs text-cosmic-muted">Your Name</label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Maya Chen"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-cosmic-muted/60 focus:outline-none focus:border-cosmic-primary text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="email-input" className="text-xs text-cosmic-muted">Your Email</label>
                  <input
                    id="email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. maya@company.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-cosmic-muted/60 focus:outline-none focus:border-cosmic-primary text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject-input" className="text-xs text-cosmic-muted">Subject</label>
                <input
                  id="subject-input"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Cloud Internship Opportunity"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-cosmic-muted/60 focus:outline-none focus:border-cosmic-primary text-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="msg-input" className="text-xs text-cosmic-muted">Message</label>
                <textarea
                  id="msg-input"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your team, role, or questions..."
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-cosmic-muted/60 focus:outline-none focus:border-cosmic-primary resize-none text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full py-3 rounded-full bg-cosmic-primary hover:bg-[#e8ec20] text-[#101312] font-semibold flex items-center justify-center gap-2 shadow-glow transition-all"
              >
                <Send className="h-4 w-4" />
                <span>{status === "sending" ? "Opening Email..." : "Send Message"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
