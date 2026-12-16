"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { agentFaqs } from "@/data/agent/faq";
import { agentFunFacts } from "@/data/agent/fun-facts";
import { agentBoundaries } from "@/data/agent/boundaries";
import {
  Bot,
  Send,
  Sparkles,
  ArrowRight,
  Compass,
  Server,
  Award,
  Layers,
  Mail,
  RefreshCw,
} from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  isPlayful?: boolean;
  navSuggestions?: { label: string; href: string; icon: string }[];
  timestamp: string;
}

export function KomorebiBot() {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am Komorebi_AI ✦ Kishika's personal cloud guide agent. Where would you like to head first, or what can I tell you about her work?",
      navSuggestions: [
        { label: "Inspect Workloads", href: "/workloads", icon: "server" },
        { label: "View Certifications", href: "/compliance", icon: "award" },
        { label: "Read Her Journey", href: "/journey", icon: "compass" },
        { label: "Service Catalog", href: "/service-catalog", icon: "layers" },
        { label: "Initiate Contact", href: "/deploy", icon: "mail" },
      ],
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getLocalResponse = (query: string): { text: string; isPlayful?: boolean } => {
    const clean = query.toLowerCase();

    // 1. Boundary Protection
    const isSensitive = agentBoundaries.redactedCategories.some((cat) => clean.includes(cat));
    if (isSensitive) {
      return { text: agentBoundaries.safeRefusalResponse };
    }

    // 2. Direct Navigation matching
    if (clean.includes("workload") || clean.includes("project")) {
      return { text: "Kishika has engineered 3 production AWS workloads: RightSizer (FinOps), AutoRecover (Self-healing EC2), and a Dockerized EC2 deployment. You can inspect all architecture blueprints on the Workloads page!" };
    }
    if (clean.includes("cert") || clean.includes("credential")) {
      return { text: "Kishika is an AWS Certified Cloud Practitioner (CLF-C02) and currently prepping for the Solutions Architect Associate (SAA-C03). View the Certifications page for details!" };
    }
    if (clean.includes("contact") || clean.includes("reach") || clean.includes("email")) {
      return { text: "You can reach Kishika directly via LinkedIn (linkedin.com/in/kishikasingh) or email at kishikasingh27@gmail.com. Or head to the Contact page to dispatch a message!" };
    }

    // 3. Fun facts
    const funMatch = agentFunFacts.find((f) => clean.includes(f.trigger));
    if (funMatch) {
      return { text: funMatch.answer, isPlayful: true };
    }

    // 4. FAQ Matches
    for (const faq of agentFaqs) {
      if (faq.matchKeywords.some((kw) => clean.includes(kw))) {
        return { text: faq.answer };
      }
    }

    // 5. Default in-scope reply
    return {
      text: "I'm built specifically to answer questions about Kishika's cloud projects, technical skills, leadership, and availability. Ask me about RightSizer, her AWS certification, or her favorite chai!",
    };
  };

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || isLoading) return;

    // Check if query is asking to navigate
    const lower = textToSend.toLowerCase();
    if (lower === "go to workloads" || lower === "workloads") {
      router.push("/workloads");
      return;
    }
    if (lower === "go to certifications" || lower === "certifications") {
      router.push("/compliance");
      return;
    }
    if (lower === "go to contact" || lower === "contact") {
      router.push("/deploy");
      return;
    }
    if (lower === "go to journey" || lower === "journey") {
      router.push("/journey");
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: textToSend }),
      });

      if (!res.ok) throw new Error("API error");

      const data = await res.json();
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: data.reply,
        isPlayful: data.isPlayful,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, botMessage]);
    } catch {
      const local = getLocalResponse(textToSend);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: local.text,
        isPlayful: local.isPlayful,
        timestamp: "Just now",
      };
      setMessages((prev) => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="w-full rounded-3xl bg-[#0E1210] border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[560px] relative">
      {/* Bot Header */}
      <div className="p-4 bg-[#141817] border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-cosmic-primary via-cosmic-secondary to-[#844CAD] p-0.5 shadow-glow">
              <div className="h-full w-full rounded-[14px] bg-[#0E1210] flex items-center justify-center text-cosmic-primary">
                <Bot className="h-5 w-5 text-cosmic-primary animate-pulse" />
              </div>
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-cosmic-success border-2 border-[#0E1210]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white tracking-wide">
                Komorebi_AI
              </h2>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cosmic-primary/10 text-cosmic-primary border border-cosmic-primary/20 font-medium">
                Guide Agent
              </span>
            </div>
            <p className="text-xs text-cosmic-muted font-light">
              Interactive Navigator &amp; Knowledge Assistant
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            setMessages([
              {
                id: "reset",
                sender: "bot",
                text: "Chat cleared! Where would you like to explore next?",
                navSuggestions: [
                  { label: "Inspect Workloads", href: "/workloads", icon: "server" },
                  { label: "View Certifications", href: "/compliance", icon: "award" },
                  { label: "Read Her Journey", href: "/journey", icon: "compass" },
                  { label: "Initiate Contact", href: "/deploy", icon: "mail" },
                ],
                timestamp: "Just now",
              },
            ]);
          }}
          title="Reset Conversation"
          className="p-2 rounded-xl text-cosmic-muted hover:text-white hover:bg-white/5 transition-colors"
        >
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      {/* Messages Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-3 ${
              m.sender === "user" ? "justify-end" : "justify-start"
            }`}
          >
            {m.sender === "bot" && (
              <div className="h-7 w-7 rounded-full bg-cosmic-primary/15 text-cosmic-primary flex items-center justify-center text-xs shrink-0 mt-0.5 border border-cosmic-primary/30">
                <Sparkles className="h-3.5 w-3.5" />
              </div>
            )}

            <div className="max-w-[85%] space-y-2.5">
              <div
                className={`rounded-2xl px-4 py-3 leading-relaxed text-sm ${
                  m.sender === "user"
                    ? "bg-cosmic-secondary text-white rounded-br-xs"
                    : "bg-[#161C19] text-white border border-white/5 rounded-bl-xs"
                }`}
              >
                {m.text}
              </div>

              {/* Direct Navigation Action Pills (if attached to message) */}
              {m.navSuggestions && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {m.navSuggestions.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-cosmic-primary hover:text-[#070908] text-xs text-white border border-white/10 hover:border-cosmic-primary transition-all font-medium group"
                    >
                      {item.icon === "server" && <Server className="h-3 w-3" />}
                      {item.icon === "award" && <Award className="h-3 w-3" />}
                      {item.icon === "compass" && <Compass className="h-3 w-3" />}
                      {item.icon === "layers" && <Layers className="h-3 w-3" />}
                      {item.icon === "mail" && <Mail className="h-3 w-3" />}
                      <span>{item.label}</span>
                      <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ))}
                </div>
              )}

              {m.isPlayful && (
                <span className="text-[10px] text-cosmic-accent font-medium block pl-1">
                  ✨ Fun answer
                </span>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex gap-2 items-center text-cosmic-muted text-xs pl-2">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-cosmic-primary animate-bounce [animation-delay:-0.3s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-cosmic-primary animate-bounce [animation-delay:-0.15s]" />
              <span className="h-1.5 w-1.5 rounded-full bg-cosmic-primary animate-bounce" />
            </div>
            <span>Komorebi_AI is thinking...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Questions */}
      <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#0E1210]">
        {[
          "Tell me about RightSizer",
          "Is Kishika open to internships?",
          "What is her Cloud Captain role?",
          "Why does she love cloud?",
          "Chai or coffee?",
        ].map((prompt) => (
          <button
            key={prompt}
            onClick={() => handleSend(prompt)}
            className="whitespace-nowrap px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs text-cosmic-muted hover:text-white transition-colors border border-white/5"
          >
            {prompt}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <div className="p-3 bg-[#141817] border-t border-white/10 flex items-center gap-2">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Komorebi_AI or type where to go..."
          disabled={isLoading}
          className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-cosmic-muted focus:outline-none focus:border-cosmic-primary/50 transition-colors"
        />
        <button
          onClick={() => handleSend()}
          disabled={!input.trim() || isLoading}
          aria-label="Send query"
          className="h-9 w-9 rounded-full bg-cosmic-primary hover:bg-[#e8ec20] disabled:opacity-40 text-[#070908] flex items-center justify-center transition-all shrink-0 font-bold"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
