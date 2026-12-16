import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { agentPersona } from "@/data/agent/persona";
import { agentFaqs } from "@/data/agent/faq";
import { agentFunFacts } from "@/data/agent/fun-facts";
import { agentBoundaries } from "@/data/agent/boundaries";
import { profileData } from "@/data/profile";
import { projectsData } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { leadershipData } from "@/data/experience";

// Simple in-memory rate limiting map (IP -> timestamp array)
const rateLimitMap = new Map<string, number[]>();

export async function POST(req: NextRequest) {
  try {
    const ip = req.headers.get("x-forwarded-for") || "local-client";
    const now = Date.now();
    const timestamps = rateLimitMap.get(ip) || [];
    const recent = timestamps.filter((t) => now - t < 60000);

    if (recent.length >= 25) {
      return NextResponse.json(
        { reply: "Rate limit reached. Please wait a moment before querying again." },
        { status: 429 }
      );
    }
    recent.push(now);
    rateLimitMap.set(ip, recent);

    const body = await req.json();
    const message = (body.message || "").trim();

    if (!message) {
      return NextResponse.json({ reply: "Please enter a question." }, { status: 400 });
    }

    if (message.length > 300) {
      return NextResponse.json(
        { reply: "Query exceeds the maximum length of 300 characters." },
        { status: 400 }
      );
    }

    const cleanLower = message.toLowerCase();

    // 1. Strict Boundary Check
    const touchesRedacted = agentBoundaries.redactedCategories.some((cat) =>
      cleanLower.includes(cat)
    );
    if (touchesRedacted) {
      return NextResponse.json({
        reply: agentBoundaries.safeRefusalResponse,
        isPlayful: false,
      });
    }

    // 2. Direct Fun Facts Matcher
    const funMatch = agentFunFacts.find((f) => cleanLower.includes(f.trigger));
    if (funMatch) {
      return NextResponse.json({
        reply: funMatch.answer,
        isPlayful: true,
      });
    }

    // 3. Direct FAQ Matcher
    for (const faq of agentFaqs) {
      if (faq.matchKeywords.some((kw) => cleanLower.includes(kw))) {
        return NextResponse.json({
          reply: faq.answer,
          isPlayful: false,
        });
      }
    }

    // 4. If GEMINI_API_KEY is available, use Google Gemini Flash
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({
          model: "gemini-1.5-flash",
          systemInstruction: `
${agentPersona.systemPromptBase}

FACTUAL CONTEXT:
Name: ${profileData.name}
Role: ${profileData.role}
Headline: ${profileData.headline}
Summary: ${profileData.summary}
Leadership: ${leadershipData.role} at ${leadershipData.organization} (${leadershipData.period}).
Projects:
${projectsData
  .map(
    (p) =>
      `- ${p.title} (${p.category}): ${p.summary} Architecture: ${p.architecture.overview}. Solved bug: ${p.architecture.solvedBugOrChallenge}. Tech: ${p.techStack.join(", ")}`
  )
  .join("\n")}
Top Skills: ${skillsData.map((s) => `${s.name} (${s.proficiency})`).join(", ")}
`,
        });

        const result = await model.generateContent(message);
        const replyText = result.response.text();
        return NextResponse.json({
          reply: replyText,
          isPlayful: replyText.includes("✨"),
        });
      } catch (geminiError) {
        console.warn("Gemini API call failed, falling back to rule-based matcher:", geminiError);
      }
    }

    // 5. Safe Off-topic Fallback
    return NextResponse.json({
      reply: agentBoundaries.offTopicResponse,
      isPlayful: false,
    });
  } catch (error) {
    console.error("Agent API error:", error);
    return NextResponse.json(
      { reply: "An internal server error occurred. Please try again." },
      { status: 500 }
    );
  }
}
