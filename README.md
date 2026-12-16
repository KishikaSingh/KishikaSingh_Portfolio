# ✦ Kishika Singh — Cloud Engineering & Architecture Portfolio

A clean, high-performance, SRE dashboard-themed portfolio built for **Kishika Singh**, sophomore Computer Science student and **AWS Student Builder Group Leader (Cloud Captain)** at KIET Deemed to be University.

Built with **Next.js 14 (App Router)**, **TypeScript (Strict)**, **Tailwind CSS**, and **Framer Motion**, powered by an embedded retro-modern **AI Terminal Assistant (`kishika-bot`)** with Google Gemini and zero-config local fallback.

---

## 🚀 Key Features

1. **Cosmic SRE War Room Aesthetic:** Custom dark theme palette (`#0B0E1E`, `#131932`, `#307EC0`, `#844CAD`) inspired by AWS CloudWatch and SRE consoles, with toggleable light mode.
2. **Constellation Telemetry Mesh:** Background canvas animation displaying dynamic connected nodes and a subtle ascending telemetry trend curve.
3. **CI/CD Pipeline Strip (Overview):** Interactive deployment pipeline stages linking to Journey, Service Catalog, Workloads, Compliance, and Deploy.
4. **Horizontal Expanding Workloads:** Accordion-style project cards that expand to reveal architectural patterns, war stories (e.g., diagnosing silent EventBridge routing bugs), tech tags, and GitHub repos.
5. **Categorized Service Catalog:** Skills grouped by Cloud, DevOps, Languages, FinOps, and Security with honest proficiency badges (`Learning`, `Comfortable`, `Confident`).
6. **Compliance & Leadership Impact:** Quantified metrics from AWS Student Builder Group leadership (300+ builders, workshops, project guidance) and verified CLF-C02 certification.
7. **Instance State Controls (Easter Eggs):** EC2 power switch, reduced motion toggle, and footer instance controls (Start, Stop [greyscale mode], Reboot [animation replay], Terminate [playful recovery]).
8. **Floating AI Terminal Agent (`kishika-bot:~$`):** Monospace floating chatbot answering questions about Kishika's projects, leadership, and quirks (chai vs coffee, tabs vs spaces) with strict privacy guardrails protecting phone numbers, addresses, and grades.

---

## 🛠️ Local Development Setup

### 1. Prerequisites
- **Node.js**: v18.17+ or v20+ (Node v24 supported)
- **npm** or **pnpm**

### 2. Clone & Install
```bash
git clone https://github.com/KishikaSingh/portfolio.git
cd portfolio
npm install
```

### 3. Environment Variables (Optional)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Add your free [Google AI Studio Gemini API Key](https://aistudio.google.com/):
```env
GEMINI_API_KEY=your_gemini_api_key_here
```
> **Note:** If `GEMINI_API_KEY` is not provided, `kishika-bot` automatically uses its built-in rule-based knowledge engine, meaning the site and chatbot run 100% out of the box with zero external configuration!

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📁 Data-Driven Architecture: How to Edit Content

**Nothing is hardcoded in JSX.** All content is managed in typed, validated files inside `/data`:

| File | Purpose | What to Edit |
| :--- | :--- | :--- |
| `data/profile.ts` | Headline, bio, availability badge, metric tiles | Update role, CGPA, or internship availability. |
| `data/projects.ts` | Active workloads & architecture cards | Add a new project object with architecture details & GitHub link. |
| `data/skills.ts` | Service catalog skills & proficiency | Add new tools with proficiency (`Learning`, `Comfortable`, `Confident`). |
| `data/experience.ts` | AWS SBGL Leadership & impact stats | Update community builder counts or new workshop initiatives. |
| `data/certifications.ts` | Badges, issuer, status, and Credly link | Move SAA-C03 from "In progress" to "Earned". |
| `data/timeline.ts` | Deployment changelog entries | Add a new `v3.x` version entry with learnings and tags. |
| `data/links.ts` | Social URLs & repository links | Update LinkedIn, GitHub, or resume paths. |
| `data/siteConfig.ts` | SEO meta, palette hex codes, and navigation | Adjust brand title or color variables. |

### Adding Knowledge to the AI Bot (`kishika-bot`)
- **Add a Factual Q&A:** Edit `data/agent/faq.ts` and add a new `{ question, matchKeywords, answer, category }` entry.
- **Add a Fun Fact / Quirk:** Edit `data/agent/fun-facts.ts` and add `{ trigger, answer }`.
- **Add a Privacy Boundary:** Edit `data/agent/boundaries.ts` to add keywords to redact.

---

## ☁️ Deployment Guide

### Option 1: Vercel (1-Click, Recommended for Next.js App Router)
1. Push your repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `Kishika_Portfolio` repository.
4. Add Environment Variable:
   - `GEMINI_API_KEY` (optional)
5. Click **Deploy**. Vercel will automatically build the Next.js App Router project and set up global edge caching.

#### Custom Domain Setup on Vercel:
1. In your Vercel project dashboard, go to **Settings → Domains**.
2. Enter your custom domain (e.g. `kishikasingh.dev`).
3. Add the provided `CNAME` or `A` records to your DNS provider (e.g., Namecheap, Route 53, Cloudflare).

---

### Option 2: AWS Native (S3 + CloudFront + Lambda / AWS Amplify Gen 2)
As a Cloud Captain, deploying on AWS is a fantastic talking point:
1. **AWS Amplify Gen 2:**
   - In AWS Console, go to **AWS Amplify**.
   - Select **Host web app**, connect your GitHub repo.
   - Amplify natively detects Next.js 14 SSR and Route Handlers.
   - Set `GEMINI_API_KEY` under Environment Variables.
2. **Custom Domain on Route 53:**
   - Register or link your domain in AWS Route 53.
   - In Amplify Domain Management, click **Add Domain** and choose your Route 53 Hosted Zone. Amplify provisions an SSL certificate via AWS Certificate Manager (ACM) automatically.

---

## 🎯 Prioritized Checklist: What to Build Next

- [ ] **Infrastructure as Code (IaC):** Write a Terraform configuration (`/infra/main.tf`) that automates AWS S3, CloudFront distribution, and Route 53 setup for this portfolio.
- [ ] **Dynamic Live Telemetry:** Add an optional AWS CloudWatch Dashboard widget or GitHub Actions status badge showing real CI/CD test results.
- [ ] **Architecture Diagrams:** Embed interactive Mermaid diagrams into each project modal to visualize the EventBridge → Lambda → S3 pipeline.
- [ ] **Blog / Tech Writes:** Add a `/writes` section to document AWS deep dives and workshop recaps.
