import { ProjectItem } from "@/types";

export const projectsData: ProjectItem[] = [
  {
    id: "rightsizer",
    title: "RightSizer",
    subtitle: "Serverless EC2 FinOps Cost Optimizer",
    status: "Running",
    category: "FinOps & Serverless",
    summary:
      "Automated FinOps intelligence pipeline analyzing 7 days of CPU, memory, and disk telemetry from CloudWatch to classify EC2 workloads and cut wasted cloud spend.",
    bulletPoints: [
      "Engineered an automated serverless inspection pipeline querying 7-day metric histograms across all running EC2 instances.",
      "Developed a custom decision engine classifying instances into 4 actionable states: Stop Idle, Downsize, Keep, or Investigate.",
      "Calculates estimated monthly & annual cloud cost savings using AWS pricing models.",
      "Dispatches scheduled EventBridge cron executions, generates structured JSON audit logs in Amazon S3, and sends SNS executive digest emails.",
    ],
    architecture: {
      overview:
        "Amazon EventBridge triggers a Python Lambda on a cron schedule. Lambda communicates via Boto3 with CloudWatch metrics (augmented by CloudWatch Agent for RAM/disk) and EC2 describe APIs, computes rightsizing recommendations, exports JSON audits to S3, and publishes alerts via SNS.",
      keyComponents: [
        "AWS Lambda (Python 3.11 + Boto3)",
        "Amazon CloudWatch (Metrics & Agent)",
        "Amazon EventBridge (Scheduled Cron)",
        "Amazon S3 (Audit Reports Store)",
        "Amazon SNS (FinOps Alerts)",
        "AWS IAM (Least-privilege execution role)",
      ],
      solvedBugOrChallenge:
        "Standard EC2 hypervisor metrics do not report RAM or disk utilization. Overcame this by configuring CloudWatch Agent inside instances to push custom OS metrics into CloudWatch namespaces, allowing genuine rightsizing rather than guesswork.",
    },
    techStack: ["AWS Lambda", "CloudWatch", "EventBridge", "Amazon S3", "Amazon SNS", "Python", "Boto3", "IAM"],
    metricsOrSavings: "Automated cost reduction recommendation for idle EC2 resources",
    githubUrl: "https://github.com/KishikaSingh/RightSizer",
    isFeatured: true,
  },
  {
    id: "autorecover",
    title: "AutoRecover",
    subtitle: "Event-Driven EC2 Auto-Recovery & Monitoring",
    status: "Running",
    category: "Reliability & SRE",
    summary:
      "Self-healing cloud infrastructure that detects high CPU spikes and hypervisor status check failures via CloudWatch alarms, instantly rebooting unhealthy instances.",
    bulletPoints: [
      "Built an event-driven self-healing mechanism monitoring EC2 instances against predefined CPU thresholds and StatusCheckFailed_System metrics.",
      "Routed CloudWatch alarm state changes directly through Amazon EventBridge to invoke an automated remediation Lambda function.",
      "Programmed zero-credential Boto3 reboot logic governed by IAM least-privilege roles without static secrets.",
      "Delivered real-time incident notifications to on-call channels via Amazon SNS with instance ID, timestamp, and cause.",
    ],
    architecture: {
      overview:
        "CloudWatch monitors system and instance status checks. When a metric alarm triggers an ALARM state, EventBridge filters the alarm notification and dispatches a payload to a Lambda handler. Lambda verifies instance health, triggers a safe reboot via Boto3, and announces the remediation via SNS.",
      keyComponents: [
        "Amazon CloudWatch Alarms",
        "Amazon EventBridge Rule",
        "AWS Lambda Function",
        "AWS Boto3 SDK",
        "Amazon SNS Incident Topic",
        "AWS IAM Execution Policy",
      ],
      solvedBugOrChallenge:
        "Diagnosed a silent failure where alarms were firing successfully but Lambda was never invoked. Traced the root cause to a missing EventBridge rule pattern matching the specific CloudWatch Alarm State Change event format.",
    },
    techStack: ["CloudWatch Alarms", "EventBridge", "AWS Lambda", "Amazon SNS", "Python", "Boto3", "IAM Roles"],
    metricsOrSavings: "Sub-minute automated remediation without human intervention",
    githubUrl: "https://github.com/KishikaSingh/AutoRecover",
    isFeatured: true,
  },
  {
    id: "cloud-native-docker-ec2",
    title: "Cloud-Native EC2 Docker Deployment",
    subtitle: "Containerized Flask App on Hardened Ubuntu EC2",
    status: "Deployed",
    category: "Containers & Infrastructure",
    summary:
      "End-to-end containerized web workload deployed on a provisioned Ubuntu EC2 compute instance, secured through security group ingress rules and SSH key-pair authentication.",
    bulletPoints: [
      "Provisioned an Ubuntu 24.04 LTS EC2 instance with custom Security Groups restricting inbound ingress to HTTP and SSH.",
      "Authored an optimized, multi-layer Dockerfile packaging a Python Flask application and its dependencies.",
      "Configured Docker daemon on EC2, automated container startup, and mapped host ports to container port 5000.",
      "Authored a comprehensive architectural blueprint detailing reproducible deployment steps, security controls, and networking.",
    ],
    architecture: {
      overview:
        "Client traffic connects over the Internet Gateway to an EC2 Public IPv4 address. AWS Security Groups enforce port filtering (allowing 22 for administrative SSH via cryptographic key-pairs and 80 for web traffic). The EC2 host directs port 80 requests into Docker's bridge network reaching the isolated Flask container.",
      keyComponents: [
        "Amazon EC2 (Ubuntu 24.04 LTS)",
        "Docker Engine & Dockerfile",
        "Python Flask Microservice",
        "AWS Security Groups (Stateful firewall)",
        "SSH Key-Pair Authentication",
      ],
      solvedBugOrChallenge:
        "Overcame an initial VPC network routing trap where container outbound connections were dropped due to strict subnet route-table rules and missing security group egress definitions.",
    },
    techStack: ["Amazon EC2", "Docker", "Python Flask", "Ubuntu Linux", "Bash", "Security Groups", "SSH"],
    githubUrl: "https://github.com/KishikaSingh/cloud-native-docker-ec2-deployment",
    isFeatured: true,
  },
];
