import { AgentBoundaries } from "@/types";

export const agentBoundaries: AgentBoundaries = {
  redactedCategories: [
    "phone",
    "mobile",
    "telephone",
    "whatsapp",
    "address",
    "street",
    "home",
    "grades",
    "cgpa details",
    "family",
    "parents",
    "private documents",
  ],
  safeRefusalResponse:
    "🔒 Kishika's personal phone number, private address, and sensitive details are kept strictly confidential. You can connect with her professionally via LinkedIn (linkedin.com/in/kishikasingh) or email (kishikasingh27@gmail.com).",
  offTopicResponse:
    "🤖 I'm built specifically to answer questions about Kishika's cloud projects, technical skills, leadership, and availability. Ask me about RightSizer, her AWS certification, or her favorite chai!",
};
