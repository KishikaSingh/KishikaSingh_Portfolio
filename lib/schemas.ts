import { z } from "zod";

export const ProfileSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  headline: z.string(),
  summary: z.string(),
  location: z.string(),
  statusBadge: z.object({
    text: z.string(),
    available: z.boolean(),
    type: z.enum(["success", "warning", "info"]),
  }),
  metrics: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
      detail: z.string(),
    })
  ),
});

export const SkillItemSchema = z.object({
  name: z.string(),
  category: z.enum([
    "Cloud",
    "DevOps & Containers",
    "Languages & Backend",
    "Monitoring & FinOps",
    "Security & Tools",
  ]),
  proficiency: z.enum(["Learning", "Comfortable", "Confident"]),
  iconName: z.string(),
  description: z.string(),
  usedInProjects: z.array(z.string()),
});

export const ProjectItemSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string(),
  status: z.enum(["Running", "Deployed", "In progress", "Archived"]),
  category: z.string(),
  summary: z.string(),
  bulletPoints: z.array(z.string()),
  architecture: z.object({
    overview: z.string(),
    keyComponents: z.array(z.string()),
    solvedBugOrChallenge: z.string().optional(),
  }),
  techStack: z.array(z.string()),
  metricsOrSavings: z.string().optional(),
  githubUrl: z.string().url(),
  liveDemoUrl: z.string().url().optional(),
  isFeatured: z.boolean().optional(),
});

export const LeadershipSchema = z.object({
  role: z.string(),
  organization: z.string(),
  institution: z.string(),
  period: z.string(),
  location: z.string(),
  highlights: z.array(z.string()),
  impactStats: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    })
  ),
});

export const CertificationItemSchema = z.object({
  name: z.string(),
  code: z.string(),
  issuer: z.string(),
  issueDate: z.string(),
  status: z.enum(["Earned", "In progress", "Planned"]),
  verificationUrl: z.string().url().optional(),
  skillsValidated: z.array(z.string()),
  badgeColor: z.string().optional(),
});

export const TimelineEventSchema = z.object({
  id: z.string(),
  version: z.string(),
  date: z.string(),
  title: z.string(),
  tag: z.enum(["Leadership", "Certification", "Project", "Milestone", "Incident"]),
  description: z.string(),
  learnings: z.string().optional(),
  status: z.enum(["Completed", "In progress"]),
});

export const SiteConfigSchema = z.object({
  name: z.string(),
  title: z.string(),
  description: z.string(),
  url: z.string(),
  ogImage: z.string(),
  author: z.object({
    name: z.string(),
    email: z.string().email(),
    github: z.string(),
    linkedin: z.string(),
  }),
  navItems: z.array(
    z.object({
      label: z.string(),
      href: z.string(),
      badge: z.string().optional(),
      pipelineStage: z.string().optional(),
    })
  ),
  palette: z.object({
    bg: z.string(),
    surface: z.string(),
    raised: z.string(),
    border: z.string(),
    text: z.string(),
    muted: z.string(),
    primary: z.string(),
    secondary: z.string(),
    glow: z.string(),
    success: z.string(),
    warning: z.string(),
  }),
  features: z.object({
    enableConstellationMesh: z.boolean(),
    enableCursorSpotlight: z.boolean(),
    enableTerminalAgent: z.boolean(),
    enableInstanceControls: z.boolean(),
  }),
});
