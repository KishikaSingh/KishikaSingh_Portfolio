"use client";

import React, { useState, useRef, useEffect } from "react";
import { agentConfig } from "@/data/agent/config";
import { agentFaqs } from "@/data/agent/faq";
import { agentFunFacts } from "@/data/agent/fun-facts";
import { agentBoundaries } from "@/data/agent/boundaries";
import { RobotGraphic } from "./RobotGraphic";
import { X, Send, Sparkles } from "lucide-react";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  isPlayful?: boolean;
  timestamp: string;
}

export function TerminalBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "intro",
      sender: "bot",
      text: "Hi! I am KAI ✦ Kishika's guide robot. How can I help you today?",
      timestamp: "Just now",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      inputRef.current?.focus();
    }
  }, [messages, isOpen]);

  const getLocalResponse = (query: string): { text: string; isPlayful?: boolean } => {
    const clean = query.toLowerCase();

    // 1. Boundary Protection
    const isSensitive = agentBoundaries.redactedCategories.some((cat) => clean.includes(cat));
    if (isSensitive) {
      return { text: agentBoundaries.safeRefusalResponse };
    }

    // 2. Fun facts
    const funMatch = agentFunFacts.find((f) => clean.includes(f.trigger));
    if (funMatch) {
      return { text: funMatch.answer, isPlayful: true };
    }

    // 3. FAQ Matches
    for (const faq of agentFaqs) {
      if (faq.matchKeywords.some((kw) => clean.includes(kw))) {
        return { text: faq.answer };
      }
    }

    // 4. Default in-scope reply
    return {
      text: "I'm built specifically to answer questions about Kishika's cloud projects, technical skills, leadership, and availability. Ask me about RightSizer, her AWS certification, or her favorite chai!",
    };
  };

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || isLoading) return;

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
    <>
      {/* Floating KAI Companion across all screens */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          aria-label="Open KAI AI Guide Robot"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-[#121815] hover:bg-[#1A221E] text-white border border-white/10 shadow-2xl hover:shadow-glow hover:border-cosmic-primary/50 transition-all duration-300 group"
        >
          <div className="relative shrink-0">
            <RobotGraphic size={32} isFloating={true} />
            <span className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-cosmic-success" />
          </div>
          <div className="text-left hidden sm:block">
            <span className="text-xs font-bold text-white block">KAI</span>
            <span className="text-[10px] text-cosmic-muted font-light">Guide Robot</span>
          </div>
        </button>
      )}

      {/* Modern Chat Card */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="KAI AI Assistant"
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[94vw] sm:w-[390px] h-[520px] rounded-3xl bg-[#0E1311] border border-white/10 shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#131A16] border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-[#090D0B] border border-white/10 flex items-center justify-center overflow-hidden">
                <RobotGraphic size={28} isFloating={false} isThinking={isLoading} />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">KAI</h3>
                <p className="text-[11px] text-cosmic-muted flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-cosmic-success" />
                  Kishika&apos;s Cloud Guide
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close Chat"
              className="p-1.5 rounded-full text-cosmic-muted hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 text-sm">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-2.5 ${
                  m.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {m.sender === "bot" && (
                  <div className="h-6 w-6 rounded-full bg-cosmic-primary/20 text-cosmic-primary flex items-center justify-center text-xs shrink-0 mt-1">
                    <Sparkles className="h-3 w-3" />
                  </div>
                )}

                <div className="max-w-[82%] space-y-1">
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      m.sender === "user"
                        ? "bg-cosmic-secondary text-white rounded-br-xs"
                        : "bg-[#161D19] text-white border border-white/5 rounded-bl-xs"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.isPlayful && (
                    <span className="text-[10px] text-cosmic-accent block pl-1 font-medium">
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
                <span>Processing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="px-3 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#0E1311]">
            {["About RightSizer", "Internships?", "Why cloud?", "Chai or coffee?"].map(
              (prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSend(prompt)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/10 text-xs text-cosmic-muted hover:text-white transition-colors border border-white/5"
                >
                  {prompt}
                </button>
              )
            )}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-[#131A16] border-t border-white/10 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              maxLength={agentConfig.maxInputLength}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask KAI anything..."
              disabled={isLoading}
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white placeholder:text-cosmic-muted focus:outline-none focus:border-cosmic-primary/50 transition-colors"
            />
            <button
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
              aria-label="Send message"
              className="h-8 w-8 rounded-full bg-cosmic-primary hover:opacity-90 disabled:opacity-40 text-[#070908] flex items-center justify-center transition-all shrink-0 font-bold"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
