import { SiteConfig } from "@/types";

export const siteConfig: SiteConfig = {
  name: "Kishika Singh",
  title: "Kishika Singh | Cloud Engineer & AWS Student Builder Group Leader",
  description:
    "Sophomore Cloud & DevOps builder, AWS Student Builder Group Leader at KIET. Specializing in serverless architectures, FinOps cost optimization, and automated infrastructure recovery.",
  url: "https://kishikasingh.dev",
  ogImage: "/og-preview.png",
  author: {
    name: "Kishika Singh",
    email: "kishikasingh27@gmail.com",
    github: "https://github.com/KishikaSingh",
    linkedin: "https://www.linkedin.com/in/kishikasingh",
  },
  navItems: [
    { label: "Overview", href: "/", pipelineStage: "Source" },
    { label: "Projects", href: "/projects", badge: "3 Live", pipelineStage: "Execute" },
    { label: "Journey", href: "/journey", pipelineStage: "Deploy" },
    { label: "Skills", href: "/service-catalog", pipelineStage: "Build" },
    { label: "Certifications", href: "/compliance", badge: "AWS", pipelineStage: "Verify" },
    { label: "Contact", href: "/deploy", pipelineStage: "Release" },
  ],
  palette: {
    bg: "#050706",
    surface: "#0E1210",
    raised: "#141817",
    border: "rgba(255, 255, 255, 0.08)",
    text: "#FFFFFF",
    muted: "#8E9995",
    primary: "#FBFF28",
    secondary: "#4CADFF",
    glow: "#4CADFF",
    success: "#22C55E",
    warning: "#FFC026",
  },
  features: {
    enableConstellationMesh: false,
    enableCursorSpotlight: false,
    enableTerminalAgent: true,
    enableInstanceControls: false,
  },
};
