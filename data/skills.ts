import { SkillItem } from "@/types";

export const skillsData: SkillItem[] = [
  // Cloud
  {
    name: "Amazon EC2",
    category: "Cloud",
    proficiency: "Confident",
    iconName: "Server",
    description: "Instance provisioning, EBS volumes, security group associations, and lifecycle automation.",
    usedInProjects: ["RightSizer", "AutoRecover", "Cloud-Native Docker Deployment"],
  },
  {
    name: "AWS Lambda",
    category: "Cloud",
    proficiency: "Confident",
    iconName: "Zap",
    description: "Serverless function execution triggered by EventBridge cron and CloudWatch metric alarms.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "Amazon CloudWatch",
    category: "Cloud",
    proficiency: "Confident",
    iconName: "Activity",
    description: "Metric alarms, custom CloudWatch Agent config for memory/disk, and centralized log streams.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "Amazon EventBridge",
    category: "Cloud",
    proficiency: "Confident",
    iconName: "Network",
    description: "Scheduled cron triggers and decoupled event bus routing for infrastructure self-healing.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "Amazon S3",
    category: "Cloud",
    proficiency: "Comfortable",
    iconName: "HardDrive",
    description: "Automated report storage, JSON analytical export, lifecycle retention, and bucket policies.",
    usedInProjects: ["RightSizer"],
  },
  {
    name: "Amazon SNS",
    category: "Cloud",
    proficiency: "Comfortable",
    iconName: "Bell",
    description: "Topic publication for real-time FinOps digest emails and incident notification dispatch.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "AWS IAM",
    category: "Security & Tools",
    proficiency: "Comfortable",
    iconName: "ShieldCheck",
    description: "Least-privilege role design, assume-role trust relationships, and boundary policies.",
    usedInProjects: ["RightSizer", "AutoRecover", "Cloud-Native Docker Deployment"],
  },

  // DevOps & Containers
  {
    name: "Docker & Containerization",
    category: "DevOps & Containers",
    proficiency: "Comfortable",
    iconName: "Box",
    description: "Custom multi-stage Dockerfiles, image building, container networking, and port binding.",
    usedInProjects: ["Cloud-Native Docker Deployment"],
  },
  {
    name: "Terraform (IaC)",
    category: "DevOps & Containers",
    proficiency: "Learning",
    iconName: "Code2",
    description: "Declarative infrastructure provisioning, state file management, and AWS provider modules.",
    usedInProjects: [],
  },
  {
    name: "Kubernetes / Amazon EKS",
    category: "DevOps & Containers",
    proficiency: "Learning",
    iconName: "Cpu",
    description: "Pod lifecycle, deployments, service ingress, and node group management.",
    usedInProjects: [],
  },

  // Languages & Backend
  {
    name: "Python",
    category: "Languages & Backend",
    proficiency: "Confident",
    iconName: "Terminal",
    description: "Automation scripting, data manipulation, JSON processing, and algorithm logic.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "AWS Boto3 SDK",
    category: "Languages & Backend",
    proficiency: "Confident",
    iconName: "FileCode2",
    description: "Client & resource APIs for programmatic EC2 control, metric retrieval, and alarm handling.",
    usedInProjects: ["RightSizer", "AutoRecover"],
  },
  {
    name: "Bash & Shell Scripting",
    category: "Languages & Backend",
    proficiency: "Comfortable",
    iconName: "TerminalSquare",
    description: "EC2 User Data scripts, log inspection, automated setup, and system daemon control.",
    usedInProjects: ["Cloud-Native Docker Deployment"],
  },
  {
    name: "Flask",
    category: "Languages & Backend",
    proficiency: "Comfortable",
    iconName: "Globe",
    description: "Lightweight WSGI web service prototyping for containerized cloud deployment.",
    usedInProjects: ["Cloud-Native Docker Deployment"],
  },

  // Monitoring & FinOps
  {
    name: "FinOps & Cost Optimization",
    category: "Monitoring & FinOps",
    proficiency: "Confident",
    iconName: "TrendingDown",
    description: "Rule-based recommendation engines to uncover idle EC2 compute and forecast cost savings.",
    usedInProjects: ["RightSizer"],
  },
  {
    name: "CloudWatch Agent Configuration",
    category: "Monitoring & FinOps",
    proficiency: "Comfortable",
    iconName: "Sliders",
    description: "Custom OS-level metric collection for RAM and disk telemetry beyond hypervisor metrics.",
    usedInProjects: ["RightSizer"],
  },

  // Security & Tools
  {
    name: "Linux (Ubuntu Server)",
    category: "Security & Tools",
    proficiency: "Confident",
    iconName: "Binary",
    description: "Systemd process management, package repositories, file permissions, and firewall rules.",
    usedInProjects: ["Cloud-Native Docker Deployment"],
  },
  {
    name: "Git & GitHub",
    category: "Security & Tools",
    proficiency: "Confident",
    iconName: "GitBranch",
    description: "Version control, branching strategies, semantic commit workflows, and open documentation.",
    usedInProjects: ["RightSizer", "AutoRecover", "Cloud-Native Docker Deployment"],
  },
];
