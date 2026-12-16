"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { RobotGraphic } from "@/components/agent/RobotGraphic";
import { agentFaqs } from "@/data/agent/faq";
import { agentFunFacts } from "@/data/agent/fun-facts";
import { agentBoundaries } from "@/data/agent/boundaries";
import {
  Github,
  Linkedin,
  Mail,
  Zap,
  Award,
  Server,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Send,
  RefreshCw,
  Compass,
  Layers,
  Heart,
} from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  isPlayful?: boolean;
  navSuggestions?: { label: string; href: string; icon: string }[];
}

export default function HomePage() {
  const { scrollY } = useScroll();

  // Floating Framing Icons scale & fade out smoothly as user scrolls down
  const iconsOpacity = useTransform(scrollY, [0, 260], [0.85, 0.12]);
  const iconsScale = useTransform(scrollY, [0, 260], [1, 0.6]);
  const iconsY = useTransform(scrollY, [0, 260], [0, -40]);

  // Chatbot Character Entrance States
  // 'idle' -> not in view yet
  // 'robot-intro' -> robot centered saying "Hi! I'm KAI" for a few seconds
  // 'chat-open' -> robot slowly moved to the TOP and chat console opened
  const [chatState, setChatState] = useState<"idle" | "robot-intro" | "chat-open">("idle");
  const hasTriggeredRef = useRef(false);
  const chatbotSectionRef = useRef<HTMLDivElement | null>(null);

  // Clickable Robot Interactivity
  const [isRobotHappy, setIsRobotHappy] = useState(false);
  const [robotSpeech, setRobotSpeech] = useState<string | null>(null);

  // Chat conversation state
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Hello! I am KAI ✦ Kishika's cloud guide robot. Where would you like to explore first, or what can I tell you about her work?",
      navSuggestions: [
        { label: "Inspect Workloads", href: "/workloads", icon: "server" },
        { label: "View Certifications", href: "/compliance", icon: "award" },
        { label: "Read Her Journey", href: "/journey", icon: "compass" },
        { label: "Service Catalog", href: "/service-catalog", icon: "layers" },
        { label: "Get in Touch", href: "/deploy", icon: "mail" },
      ],
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Trigger Chatbot Entrance only ONCE when visitor scrolls to chatbot section
  useEffect(() => {
    const el = chatbotSectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true;
          setChatState("robot-intro");

          // Robot stays for 2.8 seconds, then slowly moves to the TOP and opens chat console
          setTimeout(() => {
            setChatState("chat-open");
          }, 2800);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (chatState === "chat-open") {
      scrollToBottom();
    }
  }, [messages, chatState]);

  // Click handler on KAI: triggers a playful reaction and happy eyes!
  const handleRobotClick = () => {
    setIsRobotHappy(true);
    const quips = [
      "Beep boop! 🚀 I'm KAI, Kishika's guide! Click the prompt pills below to chat!",
      "Powered by AWS CloudWatch & high-availability coffee! ☕ Ask me anything!",
      "Kishika built me to guide recruiters and cloud builders through her workloads! ✨",
      "Ready to deploy! Ask me about RightSizer or her AWS certification!",
    ];
    const randomQuip = quips[Math.floor(Math.random() * quips.length)];
    setRobotSpeech(randomQuip);

    setTimeout(() => {
      setIsRobotHappy(false);
    }, 2800);

    setTimeout(() => {
      setRobotSpeech(null);
    }, 4500);
  };

  const handleSend = async (queryText?: string) => {
    const textToSend = (queryText || input).trim();
    if (!textToSend || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text: textToSend,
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
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: data.reply,
          isPlayful: data.isPlayful,
        },
      ]);
    } catch {
      // Local knowledge fallback
      const clean = textToSend.toLowerCase();
      let reply = "I'm built specifically to answer questions about Kishika's cloud projects, technical skills, leadership, and availability. Ask me about RightSizer, her AWS certification, or her favorite chai!";
      let isPlayful = false;

      if (agentBoundaries.redactedCategories.some((cat) => clean.includes(cat))) {
        reply = agentBoundaries.safeRefusalResponse;
      } else {
        const funMatch = agentFunFacts.find((f) => clean.includes(f.trigger));
        if (funMatch) {
          reply = funMatch.answer;
          isPlayful = true;
        } else {
          for (const faq of agentFaqs) {
            if (faq.matchKeywords.some((kw) => clean.includes(kw))) {
              reply = faq.answer;
              break;
            }
          }
        }
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: reply,
          isPlayful,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050706] text-white flex flex-col items-center px-4 sm:px-6 py-12 sm:py-20 overflow-x-hidden selection:bg-cosmic-primary selection:text-[#050706]">
      {/* ============================================================== */}
      {/* 1. OPENING SCREEN: Center-aligned "Hey, I'm Kishika" + Framing Icons */}
      {/* ============================================================== */}
      <section className="relative min-h-[75vh] flex flex-col items-center justify-center text-center max-w-4xl mx-auto w-full">
        {/* Orbiting / Framing Cloud & DevOps Icons */}
        <motion.div
          style={{ opacity: iconsOpacity, scale: iconsScale, y: iconsY }}
          className="absolute inset-0 pointer-events-none select-none z-0"
        >
          {/* Top-Left: Docker */}
          <div className="absolute top-[8%] left-[8%] sm:left-[14%] flex items-center gap-2 p-3 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:5s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4CADFF" strokeWidth="1.8" className="w-6 h-6">
              <path d="M4 14h16c0 3.3-2.7 6-6 6H8c-3.3 0-6-2.7-6-6v-1c0-.6.4-1 1-1h1zm1-3h3v3H5v-3zm4 0h3v3H9v-3zm4 0h3v3h-3v-3zm-4-4h3v3H9V7zm4 0h3v3h-3V7z" />
            </svg>
            <span className="text-xs font-semibold text-cosmic-secondary hidden sm:inline">Docker</span>
          </div>

          {/* Top-Right: AWS Cloud */}
          <div className="absolute top-[6%] right-[8%] sm:right-[14%] flex items-center gap-2 p-3 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:6s] [animation-delay:1s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FFC026" strokeWidth="1.8" className="w-6 h-6">
              <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
            </svg>
            <span className="text-xs font-semibold text-[#FFC026] hidden sm:inline">AWS</span>
          </div>

          {/* Mid-Left: Kubernetes */}
          <div className="absolute top-[48%] left-[2%] sm:left-[6%] flex items-center gap-2 p-2.5 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:5.5s] [animation-delay:2s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FBFF28" strokeWidth="1.8" className="w-6 h-6">
              <path d="M12 2l7 4v8l-7 4-7-4V6l7-4zm0 4l4 2.5v5L12 16l-4-2.5v-5L12 6z" />
              <circle cx="12" cy="11" r="2" />
            </svg>
            <span className="text-xs font-semibold text-cosmic-primary hidden sm:inline">Kubernetes</span>
          </div>

          {/* Mid-Right: Terraform */}
          <div className="absolute top-[46%] right-[2%] sm:right-[6%] flex items-center gap-2 p-2.5 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:6.5s] [animation-delay:1.5s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="1.8" className="w-6 h-6">
              <path d="M3 3h5v7H3V3zm6 4h5v7H9V7zm6-4h5v7h-5V3zm0 8h5v7h-5v-7z" />
            </svg>
            <span className="text-xs font-semibold text-[#A855F7] hidden sm:inline">Terraform</span>
          </div>

          {/* Bottom-Left: Python */}
          <div className="absolute bottom-[10%] left-[12%] sm:left-[20%] flex items-center gap-2 p-2.5 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:4.5s] [animation-delay:0.5s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#FBFF28" strokeWidth="1.8" className="w-5 h-5">
              <path d="M12 2c4 0 5 1 5 4v2H9c-2 0-3 1-3 3v2H4c-3 0-4-1-4-4s1-7 5-7h7zm0 20c-4 0-5-1-5-4v-2h8c2 0 3-1 3-3v-2h2c3 0 4 1 4 4s-1 7-5 7h-7z" />
            </svg>
            <span className="text-xs font-semibold text-cosmic-primary hidden sm:inline">Python</span>
          </div>

          {/* Bottom-Right: Linux */}
          <div className="absolute bottom-[12%] right-[12%] sm:right-[20%] flex items-center gap-2 p-2.5 rounded-2xl bg-white/4 border border-white/8 backdrop-blur-sm shadow-xl animate-bounce [animation-duration:5.8s] [animation-delay:2.5s]">
            <svg viewBox="0 0 24 24" fill="none" stroke="#4CADFF" strokeWidth="1.8" className="w-5 h-5">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
            <span className="text-xs font-semibold text-cosmic-secondary hidden sm:inline">Linux</span>
          </div>
        </motion.div>

        {/* Center Introduction Content */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 space-y-6 text-center max-w-2xl px-4"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-cosmic-muted shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cosmic-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cosmic-primary" />
            </span>
            <span className="text-white/90">Open to Cloud &amp; DevOps Internships</span>
          </div>

          {/* Main Name Greeting */}
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-white leading-[1.08]">
            Hey, I&apos;m <span className="text-cosmic-primary">Kishika</span>.
          </h1>

          <p className="text-base sm:text-lg text-cosmic-muted font-light leading-relaxed max-w-xl mx-auto">
            Sophomore Computer Science student at KIET &amp; AWS Student Builder Group Leader.
          </p>

          {/* Quick Social Links */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <a
              href={siteConfig.author.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-cosmic-muted hover:text-white transition-all border border-white/10"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4 text-cosmic-secondary" />
            </a>
            <a
              href={siteConfig.author.github}
              target="_blank"
              rel="noreferrer"
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-cosmic-muted hover:text-white transition-all border border-white/10"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="p-3 rounded-full bg-white/5 hover:bg-white/10 text-cosmic-muted hover:text-white transition-all border border-white/10"
              aria-label="Email"
            >
              <Mail className="h-4 w-4 text-cosmic-primary" />
            </a>
          </div>

          {/* Scroll Down Hint */}
          <div className="pt-10 flex flex-col items-center gap-2 text-xs text-cosmic-muted/60">
            <span>Scroll to explore</span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center p-1">
              <span className="w-1 h-2 rounded-full bg-cosmic-primary animate-bounce" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* ============================================================== */}
      {/* 2. REVEAL STEP 1: Short Description in a Sleek Card */}
      {/* ============================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-2xl text-center py-12"
      >
        <div className="p-8 sm:p-10 rounded-3xl bg-[#0B0F0D] border border-white/10 shadow-2xl space-y-4 relative group hover:border-cosmic-primary/40 transition-colors">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cosmic-primary/10 text-cosmic-primary text-xs font-semibold">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Architecture &amp; Cloud Philosophy</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Building reliable, self-healing cloud workloads.
          </h2>

          <p className="text-sm sm:text-base text-cosmic-muted font-light leading-relaxed">
            I specialize in designing event-driven AWS serverless architectures, automating infrastructure recovery via CloudWatch &amp; EventBridge, and eliminating wasted cloud expenditure through FinOps analysis.
          </p>
        </div>
      </motion.section>

      {/* ============================================================== */}
      {/* 3. REVEAL STEP 2: Cards Revealed Sequentially (One by One) */}
      {/* ============================================================== */}
      <section className="w-full max-w-3xl py-12 space-y-5 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-1 pb-4"
        >
          <span className="text-xs uppercase tracking-wider text-cosmic-primary font-semibold">
            Core Pillars
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            What I Bring to the Table
          </h2>
        </motion.div>

        {/* Card 1: AWS Student Builder Leader */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="p-6 rounded-3xl bg-[#0E1210] border border-white/8 hover:border-cosmic-primary/40 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-cosmic-primary/10 text-cosmic-primary shrink-0 mt-0.5">
              <Zap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-cosmic-primary transition-colors">
                AWS Student Builder Group Leader (Cloud Captain)
              </h3>
              <p className="text-xs sm:text-sm text-cosmic-muted font-light leading-relaxed">
                Guiding a community of 300+ students at KIET through real AWS builds, hands-on workshops, and architectural best practices.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cosmic-primary/10 text-cosmic-primary border border-cosmic-primary/20 shrink-0 self-start sm:self-center">
            300+ Mentored
          </span>
        </motion.div>

        {/* Card 2: AWS Certified Cloud Practitioner */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="p-6 rounded-3xl bg-[#0E1210] border border-white/8 hover:border-cosmic-secondary/40 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-cosmic-secondary/10 text-cosmic-secondary shrink-0 mt-0.5">
              <Award className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-cosmic-secondary transition-colors">
                AWS Certified Cloud Practitioner (CLF-C02)
              </h3>
              <p className="text-xs sm:text-sm text-cosmic-muted font-light leading-relaxed">
                Validated in the AWS Shared Responsibility Model, least-privilege IAM policies, compute infrastructure, and FinOps pricing mechanics.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-cosmic-secondary/10 text-cosmic-secondary border border-cosmic-secondary/20 shrink-0 self-start sm:self-center">
            Verified Credly
          </span>
        </motion.div>

        {/* Card 3: Production Cloud Architectures */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
        >
          <Link
            href="/workloads"
            className="p-6 rounded-3xl bg-[#0E1210] border border-white/8 hover:border-white/25 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group block"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-white/5 text-white shrink-0 mt-0.5">
                <Server className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base font-bold text-white group-hover:text-cosmic-primary transition-colors">
                    Production Cloud Workloads
                  </h3>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100" />
                </div>
                <p className="text-xs sm:text-sm text-cosmic-muted font-light leading-relaxed">
                  RightSizer (FinOps cost analyzer) and AutoRecover (sub-minute automated EC2 self-healing via EventBridge &amp; Lambda).
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-white/80 border border-white/10 shrink-0 self-start sm:self-center">
              3 Live Builds
            </span>
          </Link>
        </motion.div>

        {/* Card 4: Academic & Internship Readiness */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="p-6 rounded-3xl bg-[#0E1210] border border-white/8 hover:border-[#FFC026]/40 transition-all text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-[#FFC026]/10 text-[#FFC026] shrink-0 mt-0.5">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-bold text-white group-hover:text-[#FFC026] transition-colors">
                B.Tech in Computer Science &amp; Engineering
              </h3>
              <p className="text-xs sm:text-sm text-cosmic-muted font-light leading-relaxed">
                KIET Deemed to be University (2025–2029) • 8.62 CGPA. Available immediately for remote or hybrid Cloud Engineering and DevOps internships.
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FFC026]/10 text-[#FFC026] border border-[#FFC026]/20 shrink-0 self-start sm:self-center">
            8.62 CGPA
          </span>
        </motion.div>
      </section>

      {/* ============================================================== */}
      {/* 4. REVEAL STEP 3: Image with Short Title & Related Content */}
      {/* ============================================================== */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-2xl py-12 text-center"
      >
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#0E1311] to-[#070908] border border-white/10 shadow-2xl flex flex-col items-center space-y-6 relative overflow-hidden">
          {/* Subtle Ambient Backlight */}
          <div className="absolute top-1/3 w-48 h-48 bg-cosmic-primary/10 rounded-full blur-3xl pointer-events-none" />

          {/* Clean Transparent Cutout Photo */}
          <div className="relative h-32 w-32 sm:h-36 sm:w-36 rounded-2xl bg-gradient-to-tr from-[#151D19] to-[#0B0F0D] p-2 flex items-center justify-center border border-white/10 shadow-xl">
            <div className="relative h-full w-full">
              <Image
                src="/kishika-nobg.png"
                alt="Kishika Singh"
                fill
                priority
                className="object-contain object-bottom hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="space-y-2 max-w-lg">
            <span className="text-xs font-semibold text-cosmic-primary uppercase tracking-wider">
              Student Builder &amp; Cloud Captain
            </span>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Empowering Peers into Confident Cloud Engineers
            </h2>
            <p className="text-sm text-cosmic-muted font-light leading-relaxed">
              &ldquo;My mission as AWS Student Builder Group Leader is to demystify cloud infrastructure so students aren&apos;t intimidated by billing consoles, but instead feel inspired to build production-ready systems.&rdquo;
            </p>
          </div>

          <div className="pt-2">
            <Link
              href="/compliance"
              className="px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-xs font-medium text-white border border-white/10 transition-colors inline-flex items-center gap-1.5"
            >
              <span>View Leadership &amp; Certifications</span>
              <ArrowRight className="h-3.5 w-3.5 text-cosmic-primary" />
            </Link>
          </div>
        </div>
      </motion.section>

      {/* ============================================================== */}
      {/* 5. REVEAL STEP 4: KAI Robot Character Intro (Center -> Top -> Clickable) */}
      {/* ============================================================== */}
      <section
        ref={chatbotSectionRef}
        className="w-full max-w-3xl py-16 flex flex-col items-center text-center space-y-6"
      >
        <div className="space-y-2">
          <span className="text-xs uppercase tracking-wider text-cosmic-primary font-semibold">
            Autonomous Tour Agent
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
            Meet KAI
          </h2>
          <p className="text-xs sm:text-sm text-cosmic-muted font-light max-w-md mx-auto">
            Click on KAI anytime to interact or choose a destination below.
          </p>
        </div>

        {/* Character Entrance Flow */}
        <div className="w-full min-h-[580px] flex flex-col items-center justify-center relative">
          {/* Phase 1: Only KAI Robot Image + Speech Bubble "Hi! I'm KAI!" (Stays in center for a few seconds) */}
          {chatState === "robot-intro" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center space-y-5 py-12"
            >
              {/* Cute Speech Bubble */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.4 }}
                className="relative px-5 py-2.5 rounded-2xl bg-cosmic-primary text-[#050706] font-extrabold text-sm shadow-glow"
              >
                <span>Hi! 👋 I&apos;m KAI!</span>
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-cosmic-primary rotate-45" />
              </motion.div>

              {/* Clickable KAI Robot */}
              <RobotGraphic
                size={175}
                isFloating={true}
                isHappy={isRobotHappy}
                onClick={handleRobotClick}
              />

              <p className="text-xs text-cosmic-muted font-light animate-pulse pt-2">
                Moving to top and preparing console...
              </p>
            </motion.div>
          )}

          {/* Phase 2: KAI moves SLOWLY TO THE TOP and sits proudly hovering above the chat console */}
          {chatState === "chat-open" && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="w-full flex flex-col items-center space-y-4"
            >
              {/* KAI Robot Hovering at the TOP (Clickable!) */}
              <div className="flex flex-col items-center relative -mb-6 z-20">
                {/* Speech Quip on Click */}
                {robotSpeech && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8, y: 5 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="mb-2 px-4 py-2 rounded-2xl bg-cosmic-primary text-[#050706] text-xs font-bold shadow-glow max-w-xs text-center"
                  >
                    {robotSpeech}
                  </motion.div>
                )}

                <div
                  onClick={handleRobotClick}
                  title="Click to interact with KAI!"
                  className="cursor-pointer group flex flex-col items-center"
                >
                  <RobotGraphic
                    size={72}
                    isFloating={true}
                    isHappy={isRobotHappy}
                    isThinking={isLoading}
                    className="filter drop-shadow-glow"
                  />
                  <span className="text-[10px] font-semibold text-cosmic-primary bg-[#0E1210] px-2.5 py-0.5 rounded-full border border-cosmic-primary/40 -mt-2 group-hover:scale-105 transition-transform flex items-center gap-1 shadow-sm">
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>Click KAI</span>
                  </span>
                </div>
              </div>

              {/* Expanded Chatbot Console */}
              <div className="w-full rounded-3xl bg-[#0B0F0D] border border-white/10 shadow-2xl overflow-hidden flex flex-col h-[520px] text-left relative z-10">
                {/* Header */}
                <div className="px-5 py-3.5 bg-[#111714] border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-cosmic-success animate-pulse" />
                    <span className="text-sm font-bold text-white tracking-wide">
                      KAI Cloud Guide
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-cosmic-primary/15 text-cosmic-primary border border-cosmic-primary/30 font-medium">
                      Online
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      setMessages([
                        {
                          id: "reset",
                          sender: "bot",
                          text: "Where would you like to explore next?",
                          navSuggestions: [
                            { label: "Inspect Workloads", href: "/workloads", icon: "server" },
                            { label: "View Certifications", href: "/compliance", icon: "award" },
                            { label: "Read Her Journey", href: "/journey", icon: "compass" },
                            { label: "Get in Touch", href: "/deploy", icon: "mail" },
                          ],
                        },
                      ]);
                    }}
                    title="Reset conversation"
                    className="p-1.5 rounded-xl text-cosmic-muted hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm max-h-[340px]">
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
                              : "bg-[#141A17] text-white border border-white/5 rounded-bl-xs"
                          }`}
                        >
                          {m.text}
                        </div>

                        {/* Navigation buttons inside bot response */}
                        {m.navSuggestions && (
                          <div className="flex flex-wrap gap-2 pt-1">
                            {m.navSuggestions.map((item) => (
                              <Link
                                key={item.label}
                                href={item.href}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-cosmic-primary hover:text-[#050706] text-xs text-white border border-white/10 hover:border-cosmic-primary transition-all font-medium group"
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
                      <span>KAI is answering...</span>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Prompts */}
                <div className="px-4 py-2 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar bg-[#0B0F0D]">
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

                {/* Input Field */}
                <div className="p-3.5 bg-[#111714] border-t border-white/10 flex items-center gap-2">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") handleSend();
                    }}
                    placeholder="Ask KAI anything about Kishika..."
                    disabled={isLoading}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-xs sm:text-sm text-white placeholder:text-cosmic-muted focus:outline-none focus:border-cosmic-primary/50 transition-colors"
                  />
                  <button
                    onClick={() => handleSend()}
                    disabled={!input.trim() || isLoading}
                    aria-label="Send message to KAI"
                    className="h-9 w-9 rounded-full bg-cosmic-primary hover:bg-[#e8ec20] disabled:opacity-40 text-[#050706] flex items-center justify-center transition-all shrink-0 font-bold"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Idle state before scroll threshold */}
          {chatState === "idle" && (
            <div className="text-center text-xs text-cosmic-muted font-light p-12">
              <RobotGraphic size={120} isFloating={true} />
              <p className="mt-4">Scroll closer to awaken KAI...</p>
            </div>
          )}
        </div>
      </section>

      {/* Direct Page Jump Bottom Bar */}
      <section className="w-full max-w-3xl pt-8 pb-4 border-t border-white/5 text-center">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link
            href="/workloads"
            className="p-3.5 rounded-2xl bg-[#0E1210] hover:bg-[#141817] border border-white/5 hover:border-white/15 transition-all space-y-1 group block"
          >
            <div className="text-xs font-semibold text-white group-hover:text-cosmic-primary transition-colors flex items-center justify-center gap-1">
              <span>Workloads</span>
              <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-cosmic-muted font-light">3 Architectures</p>
          </Link>

          <Link
            href="/compliance"
            className="p-3.5 rounded-2xl bg-[#0E1210] hover:bg-[#141817] border border-white/5 hover:border-white/15 transition-all space-y-1 group block"
          >
            <div className="text-xs font-semibold text-white group-hover:text-cosmic-primary transition-colors flex items-center justify-center gap-1">
              <span>Certifications</span>
              <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-cosmic-muted font-light">AWS CLF-C02</p>
          </Link>

          <Link
            href="/journey"
            className="p-3.5 rounded-2xl bg-[#0E1210] hover:bg-[#141817] border border-white/5 hover:border-white/15 transition-all space-y-1 group block"
          >
            <div className="text-xs font-semibold text-white group-hover:text-cosmic-primary transition-colors flex items-center justify-center gap-1">
              <span>Journey</span>
              <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-cosmic-muted font-light">Changelog</p>
          </Link>

          <Link
            href="/deploy"
            className="p-3.5 rounded-2xl bg-[#0E1210] hover:bg-[#141817] border border-white/5 hover:border-white/15 transition-all space-y-1 group block"
          >
            <div className="text-xs font-semibold text-white group-hover:text-cosmic-primary transition-colors flex items-center justify-center gap-1">
              <span>Contact</span>
              <ArrowRight className="h-3 w-3 opacity-60 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="text-[11px] text-cosmic-muted font-light">Get in Touch</p>
          </Link>
        </div>
      </section>
    </div>
  );
}
