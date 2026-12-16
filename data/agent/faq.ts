import { AgentFaq } from "@/types";

export const agentFaqs: AgentFaq[] = [
  {
    question: "Why did Kishika choose cloud computing?",
    matchKeywords: ["why cloud", "cloud interest", "passion", "why did she choose"],
    answer:
      "Kishika was captivated by the immense power of serverless architectures and event-driven automation. Instead of just building code on a local machine, she loves the ability to orchestrate global infrastructure, self-healing systems, and cost-efficient cloud workloads that scale automatically.",
    category: "experience",
  },
  {
    question: "What is Kishika's favorite project and trickiest bug?",
    matchKeywords: ["favorite project", "best project", "hardest bug", "tricky bug", "rightsizer", "autorecover"],
    answer:
      "Her favorite project is RightSizer—a serverless EC2 FinOps optimizer that analyzes 7-day CloudWatch metrics. Her trickiest bug was in AutoRecover, where CloudWatch alarms were firing successfully but the Lambda function was never invoked. She methodically traced the root cause to a missing EventBridge rule pattern matching the exact state change payload!",
    category: "projects",
  },
  {
    question: "Is Kishika open to internships?",
    matchKeywords: ["internship", "hiring", "hire", "available", "job", "remote", "opportunity"],
    answer:
      "Yes! Kishika is actively looking for Cloud Engineering, DevOps, and SRE internship opportunities. She is available immediately or for upcoming seasons and is enthusiastic about remote and hybrid roles worldwide.",
    category: "availability",
  },
  {
    question: "What is she currently learning?",
    matchKeywords: ["learning", "current focus", "studying", "next steps", "terraform", "kubernetes"],
    answer:
      "She is actively deep-diving into Infrastructure as Code with Terraform and container orchestration with Kubernetes / Amazon EKS, alongside preparing for the AWS Solutions Architect Associate (SAA-C03) exam.",
    category: "skills",
  },
  {
    question: "What is her role as AWS Student Builder Group Leader?",
    matchKeywords: ["cloud captain", "leadership", "kiet", "community", "student builder"],
    answer:
      "As the AWS Student Builder Group Leader (Cloud Captain) at KIET, Kishika leads a vibrant community of 300+ students. She conducts hands-on workshops, demystifies the AWS console so juniors avoid unexpected cloud bills, and guides students through their first real-world AWS deployments.",
    category: "experience",
  },
  {
    question: "What are her core technical skills?",
    matchKeywords: ["skills", "tech stack", "languages", "tools", "aws"],
    answer:
      "Kishika is confident in AWS (EC2, Lambda, CloudWatch, EventBridge, S3, SNS, IAM), Python, AWS Boto3 SDK, Linux (Ubuntu), Docker, and Git. She is also comfortable with Flask, Bash, and CloudWatch Agent configurations.",
    category: "skills",
  },
  {
    question: "How can I contact Kishika?",
    matchKeywords: ["contact", "email", "reach", "linkedin", "message"],
    answer:
      "You can connect with Kishika directly via LinkedIn (linkedin.com/in/kishikasingh) or send an email to kishikasingh27@gmail.com. You can also send a ping via the Deploy page on this site!",
    category: "availability",
  },
];
