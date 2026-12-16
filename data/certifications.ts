import { CertificationItem } from "@/types";

export const certificationsData: CertificationItem[] = [
  {
    name: "AWS Certified Cloud Practitioner",
    code: "CLF-C02",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "October 2026",
    status: "Earned",
    verificationUrl: "https://www.credly.com",
    skillsValidated: [
      "AWS Cloud Concepts & Security",
      "IAM & Shared Responsibility Model",
      "Core AWS Compute, Storage & Networking",
      "Cloud Billing, FinOps & Pricing Models",
      "Well-Architected Framework Fundamentals",
    ],
    badgeColor: "#FF9900",
  },
  {
    name: "AWS Certified Solutions Architect – Associate",
    code: "SAA-C03",
    issuer: "Amazon Web Services (AWS)",
    issueDate: "Target: 2027",
    status: "In progress",
    skillsValidated: [
      "Multi-tier Resilient Architectures",
      "VPC Peering, Transit Gateways & Subnets",
      "High-Availability Auto Scaling Groups",
      "Decoupled Event Architectures (SQS/SNS)",
    ],
    badgeColor: "#307EC0",
  },
  {
    name: "HashiCorp Certified: Terraform Associate",
    code: "003",
    issuer: "HashiCorp",
    issueDate: "Planned",
    status: "Planned",
    skillsValidated: [
      "Declarative Infrastructure as Code (IaC)",
      "Terraform Modules, State & Workspaces",
      "AWS Provider Provisioning Automation",
    ],
    badgeColor: "#844CAD",
  },
];
