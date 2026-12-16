export type ProficiencyLevel = "Learning" | "Comfortable" | "Confident";

export type ProjectStatus = "Running" | "Deployed" | "In progress" | "Archived";

export type CertStatus = "Earned" | "In progress" | "Planned";

export interface SocialLink {
  label: string;
  url: string;
  iconName: string;
  isPrimary?: boolean;
}

export interface Profile {
  name: string;
  role: string;
  headline: string;
  summary: string;
  location: string;
  statusBadge: {
    text: string;
    available: boolean;
    type: "success" | "warning" | "info";
  };
  metrics: {
    label: string;
    value: string;
    detail: string;
  }[];
}

export interface SkillItem {
  name: string;
  category: "Cloud" | "DevOps & Containers" | "Languages & Backend" | "Monitoring & FinOps" | "Security & Tools";
  proficiency: ProficiencyLevel;
  iconName: string;
  description: string;
  usedInProjects: string[]; // names of projects
}

export interface ArchitectureDetail {
  overview: string;
  keyComponents: string[];
  solvedBugOrChallenge?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  status: ProjectStatus;
  category: string;
  summary: string;
  bulletPoints: string[];
  architecture: ArchitectureDetail;
  techStack: string[];
  metricsOrSavings?: string;
  githubUrl: string;
  liveDemoUrl?: string;
  isFeatured?: boolean;
}

export interface LeadershipExperience {
  role: string;
  organization: string;
  institution: string;
  period: string;
  location: string;
  highlights: string[];
  impactStats: {
    label: string;
    value: string;
  }[];
}

export interface CertificationItem {
  name: string;
  code: string;
  issuer: string;
  issueDate: string;
  status: CertStatus;
  verificationUrl?: string;
  skillsValidated: string[];
  badgeColor?: string;
}

export interface TimelineEvent {
  id: string;
  version: string; // e.g. "v2.0 - Cloud Captain & Cert"
  date: string;
  title: string;
  tag: "Leadership" | "Certification" | "Project" | "Milestone" | "Incident";
  description: string;
  learnings?: string;
  status: "Completed" | "In progress";
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: {
    name: string;
    email: string;
    github: string;
    linkedin: string;
  };
  navItems: {
    label: string;
    href: string;
    badge?: string;
    pipelineStage?: string;
  }[];
  palette: {
    bg: string;
    surface: string;
    raised: string;
    border: string;
    text: string;
    muted: string;
    primary: string;
    secondary: string;
    glow: string;
    success: string;
    warning: string;
  };
  features: {
    enableConstellationMesh: boolean;
    enableCursorSpotlight: boolean;
    enableTerminalAgent: boolean;
    enableInstanceControls: boolean;
  };
}

export interface AgentConfig {
  name: string;
  botPromptPrefix: string;
  greeting: string;
  playfulMode: boolean;
  maxInputLength: number;
  rateLimitPerMinute: number;
  disclaimer: string;
  suggestedPrompts: string[];
}

export interface AgentFaq {
  question: string;
  matchKeywords: string[];
  answer: string;
  category: "experience" | "skills" | "projects" | "education" | "availability";
}

export interface AgentFunFact {
  trigger: string;
  answer: string;
}

export interface AgentBoundaries {
  redactedCategories: string[];
  safeRefusalResponse: string;
  offTopicResponse: string;
}
