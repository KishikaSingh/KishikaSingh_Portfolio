import { TimelineEvent } from "@/types";

export const timelineData: TimelineEvent[] = [
  {
    id: "v3.2",
    version: "v3.2 - Horizon Expansion",
    date: "Current (Sophomore)",
    title: "Deep Diving IaC, Containers & Ready for Internships",
    tag: "Milestone",
    description:
      "Actively expanding beyond serverless into Infrastructure as Code (Terraform) and container orchestration (Kubernetes). Actively seeking remote/global Cloud & DevOps engineering internships.",
    learnings: "Mastering declarative infrastructure state and scalable container orchestration patterns.",
    status: "In progress",
  },
  {
    id: "v3.0",
    version: "v3.0 - Leadership Appointment",
    date: "October 2025 – Present",
    title: "Selected as AWS Student Builder Group Leader (Cloud Captain)",
    tag: "Leadership",
    description:
      "Appointed as the AWS SBG Leader at KIET Deemed to be University. Leading technical bootcamps, architectural reviews, and guiding peers in building hands-on AWS solutions.",
    learnings: "Leadership means simplifying complex concepts so anyone can build with confidence.",
    status: "Completed",
  },
  {
    id: "v2.8",
    version: "v2.8 - Official Cloud Compliance",
    date: "October 2026",
    title: "Earned AWS Certified Cloud Practitioner (CLF-C02)",
    tag: "Certification",
    description:
      "Validated comprehensive knowledge of AWS Cloud infrastructure, security postures, billing structures, and architectural best practices.",
    learnings: "Deepened understanding of the AWS Shared Responsibility Model and FinOps pricing mechanics.",
    status: "Completed",
  },
  {
    id: "v2.4",
    version: "v2.4 - FinOps Engine Release",
    date: "2026",
    title: "Engineered RightSizer — Serverless EC2 Cost Optimizer",
    tag: "Project",
    description:
      "Built an automated 7-day metric analysis pipeline using AWS Lambda, CloudWatch Agent, S3, and SNS to classify idle instances and calculate enterprise savings.",
    learnings: "RAM and disk are OS-level metrics invisible to the hypervisor; CloudWatch Agent bridges that gap.",
    status: "Completed",
  },
  {
    id: "v2.0",
    version: "v2.0 - Self-Healing Infrastructure",
    date: "2026",
    title: "Built AutoRecover — Event-Driven EC2 Auto-Remediation",
    tag: "Project",
    description:
      "Engineered automatic reboot remediation on CPU spikes and status check failures using CloudWatch alarms, EventBridge, and Lambda.",
    learnings:
      "Diagnosed and resolved a silent EventBridge routing misconfiguration where alarms fired but Lambda was never invoked.",
    status: "Completed",
  },
  {
    id: "v1.8",
    version: "v1.8 - The VPC Rabbit Hole",
    date: "2025",
    title: "The 3-Hour VPC Routing Lesson & Docker EC2 Deployment",
    tag: "Incident",
    description:
      "Spent 3 hours hunting down a silent connection timeout on a containerized EC2 deployment—discovered the subnet route table lacked an Internet Gateway association. Hardened route tables, security groups, and Docker port bindings.",
    learnings: "Never guess networking: always trace the packet path from IGW to route table to security group.",
    status: "Completed",
  },
  {
    id: "v1.0",
    version: "v1.0 - Initial Boot",
    date: "2025",
    title: "B.Tech CSE Journey Begins at KIET",
    tag: "Milestone",
    description:
      "Enrolled in Computer Science & Engineering. Dove straight into Linux terminal commands, Python scripting, and discovered the world of cloud infrastructure.",
    learnings: "The best way to understand systems is to break them in a sandbox and rebuild them better.",
    status: "Completed",
  },
];
