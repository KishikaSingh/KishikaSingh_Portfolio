import { Profile } from "@/types";

export const profileData: Profile = {
  name: "Kishika Singh",
  role: "Aspiring Cloud Engineer & Solutions Architect",
  headline: "AWS Student Builder Group Leader | Serverless & FinOps Enthusiast",
  summary:
    "Sophomore Computer Science student at KIET and AWS Student Builder Group Leader (Cloud Captain). Designing event-driven, cost-optimized, and containerized cloud workloads using AWS, Python (Boto3), and Docker. Passionate about demystifying the cloud for student builders and architecting high-reliability systems.",
  location: "Delhi NCR, India",
  statusBadge: {
    text: "Open to Cloud & DevOps Internships (Remote / Global)",
    available: true,
    type: "success",
  },
  metrics: [
    {
      label: "Active Cloud Workloads",
      value: "03",
      detail: "End-to-end AWS architectures with public repos",
    },
    {
      label: "AWS Certification",
      value: "CLF-C02",
      detail: "AWS Certified Cloud Practitioner",
    },
    {
      label: "Community Leadership",
      value: "SBGL",
      detail: "AWS Student Builder Group Leader (Cloud Captain)",
    },
    {
      label: "Academic Standing",
      value: "8.62 CGPA",
      detail: "B.Tech Computer Science (2025–2029)",
    },
  ],
};
