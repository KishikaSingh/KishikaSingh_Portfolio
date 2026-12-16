"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Server,
  Zap,
  Activity,
  Github,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  Terminal,
  Cpu,
  Layers,
  Radio,
} from "lucide-react";

interface ProjectNode {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  serverLabel: string;
  accent: {
    border: string;
    badge: string;
    glow: string;
    text: string;
    dot: string;
  };
  whatItDoes: string;
  whatILearned: string;
  techTags: string[];
  githubUrl: string;
  statusText: string;
  icon: React.ReactNode;
}

const projects: ProjectNode[] = [
  {
    id: "rightsizer",
    name: "RightSizer",
    subtitle: "Serverless EC2 FinOps Cost Optimizer",
    category: "FinOps & Cost Optimization",
    serverLabel: "SRV_NODE_01 // FINOPS_INGESTION_CRON",
    accent: {
      border: "border-cyan-400/30 hover:border-cyan-400/70",
      badge: "bg-cyan-400/10 text-cyan-300 border-cyan-400/30",
      glow: "shadow-[0_0_40px_-10px_rgba(34,211,238,0.25)]",
      text: "text-cyan-400",
      dot: "bg-cyan-400",
    },
    whatItDoes:
      "An automated serverless pipeline that analyzes 7 days of CPU, memory, and disk telemetry from Amazon CloudWatch to classify EC2 instances as Stop Idle, Downsize, Keep, or Investigate, with projected monthly and annual savings delivered via S3 and SNS.",
    whatILearned:
      "Standard hypervisor metrics cannot measure OS-level RAM or disk utilization. I learned how to install and configure the CloudWatch Agent via User Data scripts to push custom metrics into CloudWatch namespaces, making true FinOps rightsizing possible.",
    techTags: ["AWS Lambda", "CloudWatch Agent", "EventBridge", "Amazon S3", "Amazon SNS", "Python Boto3"],
    githubUrl: "https://github.com/KishikaSingh/RightSizer",
    statusText: "HEALTHY • SCHEDULED RUNS",
    icon: <Zap className="h-5 w-5 text-cyan-400" />,
  },
  {
    id: "autorecover",
    name: "AutoRecover",
    subtitle: "Event-Driven EC2 Auto-Recovery & Monitoring",
    category: "SRE & Self-Healing Reliability",
    serverLabel: "SRV_NODE_02 // SRE_AUTOREMEDIATION_BUS",
    accent: {
      border: "border-purple-400/30 hover:border-purple-400/70",
      badge: "bg-purple-400/10 text-purple-300 border-purple-400/30",
      glow: "shadow-[0_0_40px_-10px_rgba(168,85,247,0.25)]",
      text: "text-purple-400",
      dot: "bg-purple-400",
    },
    whatItDoes:
      "A self-healing infrastructure system that listens for high CPU spikes and status check failures via CloudWatch alarms, immediately routing the alarm state change through EventBridge to trigger an automated Boto3 reboot function without human intervention.",
    whatILearned:
      "Diagnosed and resolved a silent production failure where CloudWatch alarms triggered but the remediation Lambda was never invoked. Traced the issue to an improper EventBridge event pattern that failed to match the exact JSON payload format of CloudWatch Alarm State Changes.",
    techTags: ["CloudWatch Alarms", "Amazon EventBridge", "AWS Lambda", "Amazon SNS", "Python Boto3", "IAM Roles"],
    githubUrl: "https://github.com/KishikaSingh/AutoRecover",
    statusText: "ARMED • SUB-MINUTE REBOOT",
    icon: <Activity className="h-5 w-5 text-purple-400" />,
  },
  {
    id: "docker-ec2",
    name: "Cloud-Native Docker Deployment",
    subtitle: "Containerized Flask Microservice on Hardened EC2",
    category: "Containers & Cloud Infrastructure",
    serverLabel: "SRV_NODE_03 // LINUX_CONTAINER_HOST",
    accent: {
      border: "border-emerald-400/30 hover:border-emerald-400/70",
      badge: "bg-emerald-400/10 text-emerald-300 border-emerald-400/30",
      glow: "shadow-[0_0_40px_-10px_rgba(52,211,153,0.25)]",
      text: "text-emerald-400",
      dot: "bg-emerald-400",
    },
    whatItDoes:
      "A reproducible containerized deployment provisioning an Ubuntu EC2 compute instance from scratch, packaging a Python Flask web app in a custom multi-layer Dockerfile, and securing public access through SSH key-pairs and stateful security group rules.",
    whatILearned:
      "Spent 3 hours troubleshooting a silent connection drop where containers couldn't establish outbound connections. Traced it to subnet route tables lacking an Internet Gateway association. Now, route tables, CIDR blocks, and security group egress are the first things I inspect.",
    techTags: ["Docker Engine", "Amazon EC2", "Ubuntu 24.04", "Python Flask", "Security Groups", "SSH Key-Pairs"],
    githubUrl: "https://github.com/KishikaSingh/cloud-native-docker-ec2-deployment",
    statusText: "DEPLOYED • PORT MAP 80:5000",
    icon: <Server className="h-5 w-5 text-emerald-400" />,
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#050706] text-white py-12 sm:py-20 px-4 sm:px-6 relative overflow-hidden selection:bg-cosmic-primary selection:text-[#050706]">
      {/* Background Subtle Server Grid & Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-emerald-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto space-y-12 relative">
        {/* Page Header */}
        <div className="text-center space-y-4 pb-6 border-b border-white/5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-cosmic-muted shadow-sm">
            <Radio className="h-3.5 w-3.5 text-cosmic-primary animate-pulse" />
            <span className="text-white">ACTIVE SERVERS // 3 NODES ONLINE</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-emerald-400">Projects</span>
          </h1>

          <p className="text-sm sm:text-base text-cosmic-muted max-w-xl mx-auto font-light leading-relaxed">
            Real cloud architectures engineered with AWS, Python Boto3, and Docker. Scroll through to inspect what each project does, architectural war stories, and live GitHub repositories.
          </p>
        </div>

        {/* Server Rack Timeline Conduit Line */}
        <div className="relative space-y-12">
          {/* Vertical Glowing Fiber Line running down the side on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-8 top-10 bottom-10 w-[2px] bg-gradient-to-b from-cyan-400 via-purple-400 to-emerald-400 opacity-30 pointer-events-none"
          />

          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0.35, y: 35, filter: "brightness(0.65) blur(1px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "brightness(1) blur(0px)" }}
              viewport={{ once: false, amount: 0.35 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="relative md:pl-20 group"
            >
              {/* Server Conduit Node Indicator */}
              <div
                aria-hidden="true"
                className="hidden md:flex absolute left-6 top-8 h-4 w-4 rounded-full bg-[#050706] border-2 border-white/40 items-center justify-center -translate-x-1/2 group-hover:scale-125 transition-transform"
              >
                <span className={`h-1.5 w-1.5 rounded-full ${project.accent.dot} animate-ping`} />
              </div>

              {/* Main Compact Active Server Card */}
              <div
                className={`p-6 sm:p-8 rounded-3xl bg-[#0B0F0D] border ${project.accent.border} ${project.accent.glow} transition-all duration-300 space-y-6 relative overflow-hidden backdrop-blur-md`}
              >
                {/* Top Status & Server Label Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono pb-4 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${project.accent.dot} animate-pulse`} />
                    <span className="text-white/80 font-medium tracking-wide">
                      {project.serverLabel}
                    </span>
                  </div>

                  <span className={`px-2.5 py-0.5 rounded-full border text-[11px] ${project.accent.badge}`}>
                    {project.statusText}
                  </span>
                </div>

                {/* Project Title & Icon */}
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-white/5 border border-white/10 shrink-0">
                      {project.icon}
                    </div>
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                        {project.name}
                      </h2>
                      <p className={`text-xs font-semibold ${project.accent.text}`}>
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                {/* What It Does */}
                <div className="space-y-1.5 text-xs sm:text-sm">
                  <span className="text-white/70 font-semibold uppercase tracking-wider text-[11px] font-mono flex items-center gap-1.5">
                    <Terminal className="h-3 w-3 opacity-60" />
                    <span>What It Does</span>
                  </span>
                  <p className="text-cosmic-muted font-light leading-relaxed">
                    {project.whatItDoes}
                  </p>
                </div>

                {/* What I Learned */}
                <div className="p-4 rounded-2xl bg-[#101614] border border-white/5 space-y-1.5 text-xs">
                  <span className="text-[#FFC026] font-semibold uppercase tracking-wider text-[10px] font-mono flex items-center gap-1.5">
                    <Cpu className="h-3 w-3 text-[#FFC026]" />
                    <span>What I Learned &amp; Solved</span>
                  </span>
                  <p className="text-cosmic-muted font-light leading-relaxed">
                    {project.whatILearned}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.techTags.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-white/5 text-[11px] font-mono text-white/80 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Obvious, High-Contrast Clickable GitHub Action Link */}
                <div className="pt-4 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-cosmic-muted font-light">
                    Open-source repository &amp; architecture blueprint
                  </span>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#050706] hover:bg-cosmic-primary hover:text-[#050706] font-bold text-xs sm:text-sm shadow-lg hover:shadow-glow transition-all duration-200 group-hover:scale-102"
                  >
                    <Github className="h-4 w-4" />
                    <span>View on GitHub</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
