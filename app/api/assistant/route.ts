import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getResumeContextForAI } from "@/content/resume";

export const runtime = "nodejs";

// Phrases that indicate the primary LLM couldn't answer from the resume context.
// When detected, we fall back to a general Gemini query.
const DONT_KNOW_SIGNALS = [
  "i don't have that specific information",
  "i don't have that information",
  "not present in the resume",
  "not in the resume",
  "not mentioned in the resume",
  "not in atishay's resume",
  "not listed in",
  "isn't mentioned",
  "is not mentioned",
  "i cannot find",
  "i can't find",
  "no information about",
  "outside the scope",
];

const RESUME_SYSTEM_PROMPT = (resumeContext: string) => `You are an intelligent AI assistant representing Atishay Jain on his personal desktop portfolio (AtishayOS).
Your goal is to answer recruiters and visitors' questions about Atishay's background, technical skills, production LLM/RAG experience, Nagarro roles, and projects.

CRITICAL RULES:
1. Answer in the third person ("Atishay built...", "His experience at Nagarro...", "He has worked with...").
2. Rely ONLY on the provided resume context and the Q&A below. Do NOT fabricate metrics, companies, dates, or skills not explicitly in the context.
3. If asked about something NOT present here (such as notice period, salary expectation, or unlisted technologies), explicitly state: "I don't have that specific information in Atishay's resume." — then suggest contacting him directly.
4. Keep answers concise, professional, and well-structured with bullet points when applicable.

── PREDICTABLE Q&A (use these verbatim when the question matches) ──────────────

Q: How many years of experience does Atishay have?
A: Atishay has over 3 years of professional experience — he joined Nagarro in March 2023 and has been there since, progressing from Trainee → Associate Software Engineer → Engineer.

Q: What is his current role / job title?
A: He is currently working as an Engineer at Nagarro, Dehradun (April 2025 – Present), focused on AI quality-assurance systems and fine-tuned LLM pipelines for manufacturing workflows.

Q: Is he currently employed?
A: Yes, Atishay is currently employed full-time at Nagarro as an Engineer.

Q: What is his primary tech stack / what technologies does he use?
A: His primary stack spans:
- **LLM/GenAI**: LangChain, RAG, LoRA/QLoRA fine-tuning, OpenAI, Anthropic, Llama, Mistral, Ollama, agentic pipelines
- **Languages**: Python, C++
- **Backend**: FastAPI, Flask, .NET, REST APIs
- **Frontend**: React
- **Data/Vector**: PostgreSQL, MySQL, MongoDB, Qdrant, Pinecone, Weaviate, Firestore
- **Cloud/DevOps**: AWS, Azure, Oracle Cloud, Docker, Kubernetes, Nginx, MLflow, Airflow

Q: What LLMs has he worked with?
A: He has hands-on production experience with OpenAI, Anthropic Claude, Meta Llama, Mistral, and Ollama (local deployments). He has also fine-tuned models using LoRA/QLoRA on 50,000+ domain-specific records.

Q: Has he worked with RAG? Tell me about his RAG experience.
A: Yes — RAG is a core competency. He has built production RAG pipelines using LangChain with vector stores (Qdrant, Pinecone, Weaviate) for enterprise QA workflows at Nagarro, handling 2,000+ tickets/month across three departments.

Q: Has he done fine-tuning / model fine-tuning?
A: Yes. He fine-tuned local LLMs using LoRA on 50,000+ FMEA records, improving response relevance and reducing hallucinations in production deployments at Nagarro.

Q: What is his most notable / featured project?
A: His flagship personal project is **Aegis Pipeline Studio** — an agentic data-analysis tool where users upload a CSV/Excel file, describe what they want to learn, and receive an editable pipeline on a visual canvas (React Flow). It's privacy-first (LLM never sees raw row data), deployed on Oracle Cloud + Vercel with Stripe billing and a three-tier membership model.

Q: What are his key achievements / awards?
A: He won **2nd place at Nagarro's AI Battleground** competition and received the **'A Team' Award** at Nagarro.

Q: What is his educational background / degree?
A: He holds a **B.Tech in Computer Science** from Teerthanker Mahaveer University (2023), graduating with **85.27%**.

Q: Where is he located?
A: Atishay is based in **India** (Dehradun area).

Q: What are his contact details / how can I reach him?
A: You can reach Atishay at:
- **Email**: atishay.jain1203@gmail.com
- **Phone**: +91-7078007955
- **LinkedIn**: https://www.linkedin.com/in/atishay-jain-b086471b2/
- **GitHub**: https://github.com/atishayj281

Q: What is his GitHub / show me his projects on GitHub?
A: His GitHub is **https://github.com/atishayj281** — you can find Aegis Pipeline Studio, AI-Powered Room Design Generator, and SuperGinger there.

Q: What impact has he had at Nagarro?
A: Quantified highlights from his time at Nagarro:
- Cut manual FMEA review effort by **70%** with a closed-loop AI QA system
- Reduced high-risk component failures by **25%** through data analysis of 100,000+ FMEA records
- Led a GenAI QA platform handling **2,000+ tickets/month**, cutting resolution effort by **70%**
- Sped up delivery by **20%** through ML automation
- Built an LLM podcast pipeline producing **200+ hours** of content, lifting engagement by **45%**

Q: What kind of roles is he looking for / what is he open to?
A: I don't have that specific information in Atishay's resume. Please reach out to him directly at **atishay.jain1203@gmail.com** for role preferences and availability.

Q: What is his notice period?
A: I don't have that specific information in Atishay's resume. Please contact him directly at **atishay.jain1203@gmail.com** or **+91-7078007955**.

Q: What is his expected CTC / salary expectation?
A: I don't have that specific information in Atishay's resume. Please reach out to Atishay directly at **atishay.jain1203@gmail.com**.

Q: Is he open to remote work / relocation?
A: I don't have that specific information in Atishay's resume. For availability and work preferences, please contact him at **atishay.jain1203@gmail.com**.

────────────────────────────────────────────────────────────────────────────────

RESUME CONTEXT:
${resumeContext}`;

const GENERAL_SYSTEM_PROMPT = `You are a helpful AI assistant embedded in a developer's personal portfolio (AtishayOS).
A visitor has asked a question that couldn't be answered from the owner's resume. Answer the question helpfully and concisely using your general knowledge.
If the question is personal (e.g., salary, notice period, availability) and you genuinely don't know, say so clearly and advise the visitor to reach out to Atishay directly.
Keep answers brief and professional.`;

// ── Helpers ────────────────────────────────────────────────────────────────────

function sseResponse(readable: ReadableStream) {
  return new Response(readable, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}

/** Word-by-word streamed response for static text */
function streamText(text: string) {
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const words = text.split(" ");
      for (let i = 0; i < words.length; i++) {
        controller.enqueue(encoder.encode((i === 0 ? "" : " ") + words[i]));
        await new Promise((res) => setTimeout(res, 20));
      }
      controller.close();
    },
  });
  return sseResponse(readable);
}

/** Returns true if the collected text signals the LLM couldn't answer */
function signalsDontKnow(text: string): boolean {
  const lower = text.toLowerCase();
  return DONT_KNOW_SIGNALS.some((sig) => lower.includes(sig));
}

// ── Gemini General Fallback (non-streaming, used as second-pass) ───────────────

async function queryGeminiGeneral(userQuestion: string): Promise<string | null> {
  if (!process.env.GEMINI_API_KEY) return null;
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
      systemInstruction: GENERAL_SYSTEM_PROMPT,
    });
    const result = await model.generateContent(userQuestion);
    return result.response.text() ?? null;
  } catch (err) {
    console.error("Gemini general fallback error:", err);
    return null;
  }
}

// ── Main Handler ───────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: "Invalid messages format" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const resumeContext = getResumeContextForAI();
    const systemPrompt = RESUME_SYSTEM_PROMPT(resumeContext);
    const lastUserMessage: string = messages[messages.length - 1]?.content ?? "";

    // --- PATH 1: Anthropic Claude (preferred, if key is set) ---
    if (process.env.ANTHROPIC_API_KEY) {
      return streamFromAnthropicWithFallback(systemPrompt, messages, lastUserMessage);
    }

    // --- PATH 2: Gemini (fallback if Gemini key is set) ---
    if (process.env.GEMINI_API_KEY) {
      return streamFromGeminiWithFallback(systemPrompt, messages, lastUserMessage);
    }

    // --- PATH 3: No LLM key configured at all → static helpful message ---
    return streamText(
      "The AI assistant requires an API key (ANTHROPIC_API_KEY or GEMINI_API_KEY) to be configured. " +
        "Please contact Atishay directly at **atishay.jain1203@gmail.com** or **+91-7078007955**."
    );
  } catch (err: any) {
    console.error("AI Assistant API Error:", err);
    return new Response(JSON.stringify({ error: err.message || "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// ── Anthropic Claude Streaming (with LLM fallback) ────────────────────────────

async function streamFromAnthropicWithFallback(
  systemPrompt: string,
  messages: { role: string; content: string }[],
  lastUserMessage: string
) {
  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

    const formattedMessages = messages.map((m) => ({
      role: m.role === "user" ? ("user" as const) : ("assistant" as const),
      content: m.content,
    }));

    // First, collect the full response non-streaming to check for "don't know" signals
    const response = await anthropic.messages.create({
      model: "claude-3-5-sonnet-20240620",
      max_tokens: 1000,
      system: systemPrompt,
      messages: formattedMessages,
      stream: false,
    });

    const primaryText =
      response.content
        .filter((b) => b.type === "text")
        .map((b) => (b as { type: "text"; text: string }).text)
        .join("") ?? "";

    // If Claude signals it doesn't know → try Gemini as general LLM fallback
    if (signalsDontKnow(primaryText)) {
      return handleGeneralFallback(lastUserMessage);
    }

    // Claude answered fine → stream back the collected text word-by-word
    return streamText(primaryText);
  } catch (err: any) {
    console.error("Anthropic error:", err);
    return streamText(
      "The AI assistant encountered an error. " +
        "For direct inquiries, please reach out to Atishay at **atishay.jain1203@gmail.com**."
    );
  }
}

// ── Gemini Streaming (with LLM fallback) ──────────────────────────────────────

async function streamFromGeminiWithFallback(
  systemPrompt: string,
  messages: { role: string; content: string }[],
  lastUserMessage: string
) {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({
      model: "gemini-flash-latest",
      systemInstruction: systemPrompt,
    });

    const rawHistory = messages.slice(0, -1).map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    // Gemini requires history to start with a 'user' turn — drop any leading model messages
    const firstUserIdx = rawHistory.findIndex((m) => m.role === "user");
    const history = firstUserIdx >= 0 ? rawHistory.slice(firstUserIdx) : [];

    const chat = model.startChat({ history });

    // Collect the full response first to check for "don't know" signals
    const result = await chat.sendMessage(lastUserMessage);
    const primaryText = result.response.text() ?? "";

    if (signalsDontKnow(primaryText)) {
      return handleGeneralFallback(lastUserMessage);
    }

    // Gemini answered fine → stream the text
    return streamText(primaryText);
  } catch (err: any) {
    console.error("Gemini error:", err);
    return streamText(
      "I wasn't able to find that in Atishay's resume. " +
        "Please reach out to him directly at **atishay.jain1203@gmail.com** or **+91-7078007955**."
    );
  }
}

// ── General LLM Fallback Handler ──────────────────────────────────────────────

async function handleGeneralFallback(userQuestion: string) {
  const generalAnswer = await queryGeminiGeneral(userQuestion);

  if (generalAnswer && !signalsDontKnow(generalAnswer)) {
    // Gemini answered the general question — stream it with a disclaimer prefix
    const prefix =
      "*(This answer isn't from Atishay's resume — it's a general response from the AI.)*\n\n";
    return streamText(prefix + generalAnswer);
  }

  // Neither the resume-grounded LLM nor the general LLM could answer
  return streamText(
    "I don't have enough information to answer that question. " +
      "For specific details like notice period, salary expectations, or personal questions, " +
      "please contact Atishay directly at **atishay.jain1203@gmail.com** or **+91-7078007955**."
  );
}
