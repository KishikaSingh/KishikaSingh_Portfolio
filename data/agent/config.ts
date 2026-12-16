import { AgentConfig } from "@/types";

export const agentConfig: AgentConfig = {
  name: "KAI",
  botPromptPrefix: "KAI",
  greeting:
    "Hello! I am KAI, Kishika's AI guide robot. Ask me anything about her AWS cloud projects, leadership as Cloud Captain, skills, or even her favorite chai! 🚀",
  playfulMode: true,
  maxInputLength: 300,
  rateLimitPerMinute: 20,
  disclaimer: "KAI is built specifically to answer questions about Kishika. Answers marked ✨ are for fun.",
  suggestedPrompts: [
    "Tell me about RightSizer",
    "Is Kishika open to internships?",
    "What is her Cloud Captain role?",
    "Why does she love cloud?",
    "Chai or coffee?",
  ],
};
