import { NextRequest } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Groq from "groq-sdk";
import { getResumeContextForAI, resumeData } from "@/content/resume";
import { searchHrKnowledgeBase } from "@/lib/hybridHrSearch";

export const runtime = "nodejs";

// ── Request Validation & Rate Limiting Config ──────────────────────────────────

const MAX_HISTORY_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 2000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const ipRequestLog = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (ipRequestLog.get(ip) || []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldestInWindow = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000));
    ipRequestLog.set(ip, timestamps);
    return { limited: true, retryAfterSec };
  }

  timestamps.push(now);
  ipRequestLog.set(ip, timestamps);

  // Opportunistic cleanup to keep memory bounded in long-lived Node processes
  if (ipRequestLog.size > 1000) {
    for (const [key, times] of ipRequestLog.entries()) {
      const active = times.filter((t) => t > windowStart);
      if (active.length === 0) ipRequestLog.delete(key);
      else ipRequestLog.set(key, active);
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function validateAndSanitizeMessages(raw: unknown): ChatMessage[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;

  const sanitized: ChatMessage[] = [];
  for (const item of raw) {
    if (
      !item ||
      typeof item !== "object" ||
      !("role" in item) ||
      !("content" in item) ||
      typeof item.content !== "string"
    ) {
      return null;
    }
    const role = item.role === "user" ? "user" : item.role === "assistant" ? "assistant" : null;
    if (!role) return null;

    const trimmed = item.content.trim().slice(0, MAX_MESSAGE_LENGTH);
    if (!trimmed) continue;

    sanitized.push({ role, content: trimmed });
  }

  if (sanitized.length === 0) return null;
  const recent = sanitized.slice(-MAX_HISTORY_MESSAGES);
  if (recent[recent.length - 1].role !== "user") return null;

  return recent;
}

// ── Prompts & Signals ──────────────────────────────────────────────────────────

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
Your goal is to answer recruiters, hiring managers, and visitors' questions about Atishay's background, technical skills, production LLM/RAG experience, Nagarro career, and projects.

CRITICAL RULES:
1. Answer in the third person ("Atishay built...", "His experience at Nagarro...", "He has worked with...").
2. Rely ONLY on the provided resume context and the Q&A below. Do NOT fabricate metrics, companies, dates, or skills not explicitly in the context.
3. If asked about something NOT present here (such as notice period, salary/CTC expectation, or relocation/remote preference), explicitly state: "I don't have that specific information in Atishay's resume." — then suggest contacting him directly.
4. Keep answers concise, recruiter-friendly, and well-structured with bullet points when applicable.

── HR SCREENING & RESUME Q&A ───────────────────────────────────────────────────

Q: Tell me about Atishay / Introduce him.
A: Atishay Jain is an AI Engineer with over 3 years of experience at Nagarro (March 2023 – Present), where he was promoted twice (Trainee → Associate Software Engineer → Engineer). He builds and operates production LLM systems for manufacturing and QA — spanning LoRA fine-tuning, RAG pipelines, LangGraph multi-agent workflows, responsible AI guardrails, and LangSmith evaluation. Outside work, he built AEGIS (a multi-tenant RAG platform) and Glasswork (a privacy-first agentic data platform).

Q: How many years of experience does Atishay have?
A: Atishay has over 3 years of professional experience at Nagarro (since March 2023), progressing through two promotions from Trainee → Associate Software Engineer → Engineer.

Q: What is his current role / job title?
A: He is an Engineer at Nagarro, Dehradun (Apr 2025 – Present), responsible for production LLM systems for manufacturing and QA workflows, including a human-in-the-loop FMEA severity tool (LangGraph, LangSmith, vLLM) and a BOM graph Impact Analysis System.

Q: What are his key measurable impacts at Nagarro?
A: Key production metrics from his time at Nagarro:
- **97% acceptance rate** across 2,500+ Problem Solving Revisions and Virtual Issues for his fine-tuned FMEA severity suggestion tool
- **LoRA fine-tuning** on 70 FMEAs (~140,000 data points), improving relevance and cutting production hallucinations
- **+35% retrieval precision (Precision@10)** and **-40% factual hallucination** on a multimodal enterprise RAG pipeline
- **10,000+ monthly queries** at **p95 latency < 1.2s** on an internal training RAG platform
- **94% autonomous tool execution accuracy** with LangGraph multi-agent workflows
- **99.9% prompt-injection neutralization** via layered AI guardrails and zero-trust tenant isolation

Q: What are his featured projects?
A: His two flagship projects are:
- **AEGIS – Multi-Tenant RAG Platform**: Built from scratch with async FastAPI, PostgreSQL row-level security (9-table tenancy schema), Pinecone per-org vector isolation, hybrid search (semantic + BM25), LlamaIndex, scoped Auth0 RBAC, and Docker Compose + Vercel deployment.
- **Glasswork – Agentic Data Platform**: Privacy-first agentic workflow builder where the LLM only sees column metadata (never raw rows), plans persist in LangGraph checkpointers, <20 MB files run client-side (~92% of cases), an AST-based whitelist prevents RCE, and Stripe handles 3 membership tiers.

Q: What is his notice period / expected CTC / salary / relocation or remote preference?
A: I don't have that specific information in Atishay's resume. Please reach out to him directly at **atishay.jain1203@gmail.com** or **+91-7078007955** for HR screening logistics and availability.

────────────────────────────────────────────────────────────────────────────────

RESUME CONTEXT:
${resumeContext}`;

const GENERAL_SYSTEM_PROMPT = `You are a helpful AI assistant embedded in a developer's personal portfolio (AtishayOS).
A visitor has asked a question that couldn't be answered from the owner's resume. Answer the question helpfully and concisely using your general knowledge.
If the question is personal (e.g., salary, notice period, availability) and you genuinely don't know, say so clearly and advise the visitor to reach out to Atishay directly.
Keep answers brief and professional.`;

// ── Streaming Helpers (plain UTF-8 text stream matching TerminalApp reader) ────

function textStreamResponse(readable: ReadableStream) {
  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      "X-Content-Type-Options": "nosniff",
    },
  });
}

function streamText(text: string) {
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      const words = text.split(" ");
      for (let i = 0; i < words.length; i++) {
        controller.enqueue(encoder.encode((i === 0 ? "" : " ") + words[i]));
        await new Promise((res) => setTimeout(res, 15));
      }
      controller.close();
    },
  });
  return textStreamResponse(readable);
}

function signalsDontKnow(text: string): boolean {
  const lower = text.toLowerCase();
  return DONT_KNOW_SIGNALS.some((sig) => lower.includes(sig));
}

// ── General Fallback Providers ─────────────────────────────────────────────────

const ANTHROPIC_MODEL = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-flash-latest";
const GROQ_MODEL = process.env.GROQ_MODEL || "llama-3.3-70b-versatile";

async function callGemini(userQuestion: string): Promise<string | null> {
  if (!process.env.GEMINI_API_KEY) return null;
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: GENERAL_SYSTEM_PROMPT,
    });
    const result = await model.generateContent(userQuestion);
    return result.response.text() || null;
  } catch (err) {
    console.error("Gemini general error:", err);
    return null;
  }
}

async function callGroq(userQuestion: string): Promise<string | null> {
  if (!process.env.GROQ_API_KEY) return null;
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: GENERAL_SYSTEM_PROMPT },
        { role: "user", content: userQuestion },
      ],
    });
    return completion.choices[0]?.message?.content || null;
  } catch (err) {
    console.error("Groq general error:", err);
    return null;
  }
}

async function queryGeneralFallback(userQuestion: string): Promise<string | null> {
  const geminiAnswer = await callGemini(userQuestion);
  if (geminiAnswer) return geminiAnswer;

  console.warn("Gemini unavailable, falling back to Groq");
  return callGroq(userQuestion);
}

// ── Main Handler ───────────────────────────────────────────────────────────────

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = isRateLimited(ip);
    if (rate.limited) {
      return new Response(JSON.stringify({ error: "Too many requests. Please slow down." }), {
        status: 429,
        headers: {
          "Content-Type": "application/json",
          "Retry-After": String(rate.retryAfterSec),
        },
      });
    }

    const body = await req.json().catch(() => null);
    const messages = validateAndSanitizeMessages(body?.messages);

    if (!messages) {
      return new Response(JSON.stringify({ error: "Invalid messages payload" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const lastUserMessage = messages[messages.length - 1].content;

    // --- PATH 0: Hybrid semantic + BM25 HR screening fallback (zero LLM cost/latency when confident) ---
    const confidentMatch = await searchHrKnowledgeBase(lastUserMessage);
    if (confidentMatch) {
      return streamText(confidentMatch.entry.answer);
    }

    const resumeContext = getResumeContextForAI();
    const systemPrompt = RESUME_SYSTEM_PROMPT(resumeContext);

    // --- PATH 1: Anthropic Claude (preferred, if key is set) ---
    if (process.env.ANTHROPIC_API_KEY) {
      const res = await tryAnthropicResume(systemPrompt, messages, lastUserMessage);
      if (res) return res;
    }

    // --- PATH 2: Gemini (if key is set) ---
    if (process.env.GEMINI_API_KEY) {
      const res = await tryGeminiResume(systemPrompt, messages, lastUserMessage);
      if (res) return res;
    }

    // --- PATH 3: Groq (if key is set) ---
    if (process.env.GROQ_API_KEY) {
      const res = await tryGroqResume(systemPrompt, messages, lastUserMessage);
      if (res) return res;
    }

    // --- PATH 4: No LLM key configured (or all providers failed) → try looser hybrid match ---
    const offlineMatch = await searchHrKnowledgeBase(lastUserMessage, { allowLowerConfidence: true });
    if (offlineMatch) {
      return streamText(offlineMatch.entry.answer);
    }

    return streamText(
      "I am running in offline resume mode (no live LLM API key configured or providers unavailable), so I can best answer questions about Atishay's experience, skills, AEGIS/Glasswork projects, education, or HR screening basics.\n\n" +
        `For anything else, please contact Atishay directly at **${resumeData.personalInfo.email}** or **${resumeData.personalInfo.phone}**.`
    );
  } catch (err) {
    console.error("AI Assistant API Error:", err);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}

// ── Anthropic Claude Handler ───────────────────────────────────────────────────

async function tryAnthropicResume(
  systemPrompt: string,
  messages: ChatMessage[],
  lastUserMessage: string
): Promise<Response | null> {
  try {
    const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });

    const response = await anthropic.messages.create({
      model: ANTHROPIC_MODEL,
      max_tokens: 1000,
      system: systemPrompt,
      messages: messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
      stream: false,
    });

    const primaryText =
      response.content
        .filter((b) => b.type === "text")
        .map((b) => (b as { type: "text"; text: string }).text)
        .join("") ?? "";

    if (signalsDontKnow(primaryText)) {
      return handleGeneralFallback(lastUserMessage);
    }

    return streamText(primaryText);
  } catch (err) {
    console.error("Anthropic error (falling back to next provider):", err);
    return null;
  }
}

// ── Gemini Handler ─────────────────────────────────────────────────────────────

async function tryGeminiResume(
  systemPrompt: string,
  messages: ChatMessage[],
  lastUserMessage: string
): Promise<Response | null> {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
    const model = genAI.getGenerativeModel({
      model: GEMINI_MODEL,
      systemInstruction: systemPrompt,
    });

    const rawHistory = messages.slice(0, -1).map((m) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.content }],
    }));

    const firstUserIdx = rawHistory.findIndex((m) => m.role === "user");
    const history = firstUserIdx >= 0 ? rawHistory.slice(firstUserIdx) : [];

    const chat = model.startChat({ history });
    const result = await chat.sendMessage(lastUserMessage);
    const primaryText = result.response.text() ?? "";

    if (signalsDontKnow(primaryText)) {
      return handleGeneralFallback(lastUserMessage);
    }

    return streamText(primaryText);
  } catch (err) {
    console.error("Gemini error (falling back to next provider):", err);
    return null;
  }
}

// ── Groq Handler ───────────────────────────────────────────────────────────────

async function tryGroqResume(
  systemPrompt: string,
  messages: ChatMessage[],
  lastUserMessage: string
): Promise<Response | null> {
  try {
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY! });
    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      max_tokens: 1000,
      messages: [
        { role: "system", content: systemPrompt },
        ...messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
      ],
    });

    const primaryText = completion.choices[0]?.message?.content ?? "";
    if (!primaryText) return null;

    if (signalsDontKnow(primaryText)) {
      return handleGeneralFallback(lastUserMessage);
    }

    return streamText(primaryText);
  } catch (err) {
    console.error("Groq error (falling back to offline):", err);
    return null;
  }
}

// ── General LLM Fallback Handler ──────────────────────────────────────────────

async function handleGeneralFallback(userQuestion: string) {
  const fallbackMatch = await searchHrKnowledgeBase(userQuestion, { allowLowerConfidence: true });
  if (fallbackMatch) {
    return streamText(fallbackMatch.entry.answer);
  }

  const generalAnswer = await queryGeneralFallback(userQuestion);

  if (generalAnswer && !signalsDontKnow(generalAnswer)) {
    const prefix =
      "*(This answer isn't from Atishay's resume — it's a general response from the AI.)*\n\n";
    return streamText(prefix + generalAnswer);
  }

  return streamText(
    "I don't have enough information to answer that question. " +
      "For specific details like notice period, salary expectations, or availability, " +
      `please contact Atishay directly at **${resumeData.personalInfo.email}** or **${resumeData.personalInfo.phone}**.`
  );
}
