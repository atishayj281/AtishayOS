import { GoogleGenerativeAI } from "@google/generative-ai";
import { resumeData } from "@/content/resume";

export interface HrQaEntry {
  id: string;
  canonicalQuestion: string;
  variants: string[];
  keywords: string[];
  /** Always allow short-circuiting even if technical words appear (e.g. logistics/contact) */
  bypassTechnicalDefer?: boolean;
  answer: string;
}

export interface HybridMatchResult {
  entry: HrQaEntry;
  semanticScore: number;
  keywordScore: number;
  hybridScore: number;
  confident: boolean;
}

const p = resumeData.personalInfo;

export const HR_QA_KNOWLEDGE_BASE: HrQaEntry[] = [
  {
    id: "hr-logistics",
    canonicalQuestion: "What is Atishay's notice period, expected CTC, salary, or relocation preference?",
    variants: [
      "What is his notice period and when can he join?",
      "What are his salary expectations or expected CTC?",
      "Is he open to relocation, remote, hybrid, or onsite work?",
      "What kind of roles is he looking for and what is his availability?",
    ],
    keywords: [
      "notice",
      "period",
      "joining",
      "availability",
      "ctc",
      "salary",
      "compensation",
      "package",
      "pay",
      "relocate",
      "relocation",
      "remote",
      "hybrid",
      "onsite",
      "looking",
    ],
    bypassTechnicalDefer: true,
    answer:
      "I don't have details on Atishay's notice period, compensation expectations, or work-mode/relocation preferences in his resume.\n\n" +
      `For HR screening logistics, please reach out to him directly:\n` +
      `- **Email**: ${p.email}\n` +
      `- **Phone**: ${p.phone}\n` +
      `- **LinkedIn**: ${p.linkedin}`,
  },
  {
    id: "intro-summary",
    canonicalQuestion: "Tell me about Atishay Jain and his background.",
    variants: [
      "Introduce Atishay",
      "Who is Atishay Jain?",
      "Walk me through his resume and profile summary",
      "Give me an overview of Atishay's AI engineering background",
    ],
    keywords: ["about", "introduce", "who", "overview", "background", "summary", "profile", "walk"],
    answer:
      `**Atishay Jain** is an **AI Engineer** with **3+ years of experience at Nagarro** (March 2023 – Present), where he was **promoted twice** (Trainee → Associate Software Engineer → Engineer).\n\n` +
      `- **Production Focus**: Leads LLM systems in production for manufacturing and QA workflows — covering LoRA fine-tuning, RAG pipelines, LangGraph multi-agent workflows, guardrails, and LangSmith evaluation/observability.\n` +
      `- **Key Impact**: 97% engineer acceptance on fine-tuned FMEA severity ratings (2,500+ issues), 35% higher Precision@10 & 40% fewer hallucinations on multimodal RAG, and 99.9% prompt-injection defense.\n` +
      `- **Independent Systems**: Built **AEGIS** (multi-tenant RAG platform with PostgreSQL RLS, Pinecone, Auth0, Docker) and **Glasswork** (privacy-first agentic data platform).`,
  },
  {
    id: "experience-promotions",
    canonicalQuestion: "How many years of experience does Atishay have and what is his current role at Nagarro?",
    variants: [
      "Summarize his Nagarro career and promotions",
      "What is his current job title and is he currently employed?",
      "How long has he worked at Nagarro and how did he progress?",
      "Tell me about his work experience",
    ],
    keywords: [
      "years",
      "experience",
      "nagarro",
      "role",
      "title",
      "promotion",
      "promotions",
      "career",
      "employed",
      "progression",
    ],
    answer:
      `Atishay has **3+ years of full-time experience at Nagarro, Dehradun**, with **two promotions**:\n` +
      `- **Engineer** (Apr 2025 – Present): Built human-in-the-loop FMEA tools with LangGraph, LangSmith, and LoRA-tuned local LLMs (vLLM, 70 FMEAs / ~140k data points) achieving 97% rating acceptance across 2,500+ issues, plus a BOM graph Impact Analysis System.\n` +
      `- **Associate Software Engineer** (Feb 2024 – Apr 2025): Architected multimodal RAG (+35% Precision@10, -40% hallucinations), internal training RAG (10,000+ monthly queries, p95 < 1.2s), LangGraph multi-agent workflows (94% tool accuracy), and zero-trust AI guardrails.\n` +
      `- **Trainee** (Mar 2023 – Feb 2024): End-to-end ML lifecycle and 2nd place in Nagarro's AI Battleground hackathon (88% CV accuracy).`,
  },
  {
    id: "strengths-impact",
    canonicalQuestion: "Why should we hire Atishay and what are his key strengths and measurable impact?",
    variants: [
      "What makes Atishay stand out as an AI engineer?",
      "What is his biggest achievement or production impact?",
      "What are his core strengths?",
    ],
    keywords: ["hire", "strength", "strengths", "stand", "impact", "metrics", "measurable", "value"],
    answer:
      `Atishay combines **production GenAI engineering** with **end-to-end ownership and security discipline**:\n` +
      `- **Measurable Production Impact**: 97% user acceptance on fine-tuned FMEA suggestions, 35% Precision@10 lift, 40% hallucination reduction, and p95 latency under 1.2s at 10,000+ queries/month.\n` +
      `- **Security & Guardrails**: Implemented PII masking, prompt-injection defense (99.9% neutralization), Microsoft Entra ID OAuth 2.0 RBAC, and PostgreSQL row-level security (RLS).\n` +
      `- **Full-Stack Delivery**: Ships from Python/FastAPI/LangGraph backends and LoRA fine-tuning up to React frontends and Dockerized deployments.`,
  },
  {
    id: "tech-stack",
    canonicalQuestion: "What is Atishay's primary tech stack and technical skills?",
    variants: [
      "What technologies, frameworks, and languages does he use?",
      "List his AI, LLM, backend, and cloud skills",
      "What tools is he proficient in?",
    ],
    keywords: [
      "tech",
      "stack",
      "skills",
      "technologies",
      "tools",
      "frameworks",
      "languages",
      "cloud",
      "databases",
    ],
    answer:
      `Atishay's core stack includes:\n` +
      `- **Languages**: Python, C++\n` +
      `- **LLM & GenAI**: RAG, hybrid search (BM25), LlamaIndex, LangChain, LangGraph, LangSmith, vLLM, Ollama, LoRA/QLoRA, LLM guardrails & evaluation, OpenAI, Anthropic, Llama, Mistral\n` +
      `- **ML/DL**: PyTorch, TensorFlow, scikit-learn, XGBoost, Hugging Face, BERT, Transformers, OpenCV, YOLO\n` +
      `- **Backend & Data**: FastAPI, Flask, React, PostgreSQL (RLS), MongoDB, Firestore, Pinecone, Qdrant, Weaviate, pandas\n` +
      `- **Cloud & MLOps**: Azure (AI Search, AI Foundry, Entra ID, Key Vault), AWS, Oracle Cloud, Docker, CI/CD, MLflow, Airflow, Auth0`,
  },
  {
    id: "projects-overview",
    canonicalQuestion: "What are Atishay's featured projects (AEGIS and Glasswork)?",
    variants: [
      "Tell me about his personal projects on GitHub",
      "What are AEGIS and Glasswork?",
      "Show me his portfolio projects",
    ],
    keywords: ["projects", "project", "aegis", "glasswork", "github", "portfolio", "built"],
    answer:
      `Atishay's featured projects on GitHub (${p.github}):\n` +
      `- **AEGIS – Multi-Tenant RAG Platform**: Async FastAPI backend, PostgreSQL with row-level security (9-table tenancy schema), per-org Pinecone vector isolation, hybrid search (semantic + BM25), LlamaIndex, scoped Auth0 RBAC, and Docker Compose + Vercel deployment.\n` +
      `- **Glasswork – Agentic Data Platform**: Privacy-first agent that reads column metadata (never raw rows) to build editable React Flow pipelines persisted via LangGraph checkpointers, client-side processing for <20 MB files (~92% of cases), AST-whitelisted expression evaluator, and 3-tier Stripe billing.`,
  },
  {
    id: "education-awards-contact",
    canonicalQuestion: "What is Atishay's education, awards, location, and contact information?",
    variants: [
      "Where did he graduate from and what was his grade or CGPA?",
      "What awards or achievements has he won?",
      "How can I contact Atishay and where is he located?",
    ],
    keywords: [
      "education",
      "degree",
      "college",
      "university",
      "btech",
      "cgpa",
      "grade",
      "award",
      "awards",
      "achievement",
      "achievements",
      "contact",
      "email",
      "phone",
      "location",
      "where",
    ],
    bypassTechnicalDefer: true,
    answer:
      `- **Education**: B.Tech in Computer Science, Teerthanker Mahaveer University (2023) — 85.27%\n` +
      `- **Awards**: 2nd place, AI Battleground (Nagarro) | 'A Team' Award (Nagarro)\n` +
      `- **Location**: India (Nagarro, Dehradun)\n` +
      `- **Contact**: ${p.email} | ${p.phone} | [LinkedIn](${p.linkedin}) | [GitHub](${p.github})`,
  },
];

// ── Intent Guard (Defer nuanced/deep technical questions to full LLM) ──────────

const DEEP_TECHNICAL_INTENT =
  /\b(how|why|explain|elaborate|compare|comparison|difference|architecture|design|implement|debug|fix|rce|ast|rls|pinecone|qdrant|grpc|langgraph|langsmith|vllm|lora|bom|guardrail|prompt[- ]injection|stripe|checkpointer|previous|that|more about)\b/;

// ── Tokenization & BM25 Keyword Scoring ────────────────────────────────────────

const STOP_WORDS = new Set([
  "a", "an", "the", "is", "are", "was", "were", "be", "been", "to", "of", "in", "on", "for",
  "with", "and", "or", "at", "by", "from", "his", "her", "he", "she", "it", "this", "that",
  "what", "which", "who", "do", "does", "did", "has", "have", "can", "could", "would", "me",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length > 1 && !STOP_WORDS.has(t));
}

function getDocText(entry: HrQaEntry): string {
  return [entry.canonicalQuestion, ...entry.variants, ...entry.keywords].join(" ");
}

const docTokensList = HR_QA_KNOWLEDGE_BASE.map((e) => tokenize(getDocText(e)));
const avgDocLen =
  docTokensList.reduce((sum, tokens) => sum + tokens.length, 0) / Math.max(1, docTokensList.length);

// Precompute IDF across KB documents
const docFreq = new Map<string, number>();
for (const tokens of docTokensList) {
  for (const term of new Set(tokens)) {
    docFreq.set(term, (docFreq.get(term) ?? 0) + 1);
  }
}

function computeBm25Score(queryTokens: string[], docIdx: number): number {
  if (queryTokens.length === 0) return 0;

  const docTokens = docTokensList[docIdx];
  const docLen = docTokens.length;
  const k1 = 1.5;
  const b = 0.75;
  const N = HR_QA_KNOWLEDGE_BASE.length;

  const tfMap = new Map<string, number>();
  for (const t of docTokens) {
    tfMap.set(t, (tfMap.get(t) ?? 0) + 1);
  }

  let score = 0;
  let maxPossible = 0;

  for (const qt of new Set(queryTokens)) {
    const df = docFreq.get(qt) ?? 0;
    const idf = Math.log(1 + (N - df + 0.5) / (df + 0.5));
    maxPossible += idf * (k1 + 1);

    const tf = tfMap.get(qt) ?? 0;
    if (tf > 0) {
      const numerator = tf * (k1 + 1);
      const denominator = tf + k1 * (1 - b + b * (docLen / avgDocLen));
      score += idf * (numerator / denominator);
    }
  }

  // Boost if explicit curated keywords appear in query
  const entryKeywords = HR_QA_KNOWLEDGE_BASE[docIdx].keywords;
  const keywordHits = queryTokens.filter((qt) => entryKeywords.includes(qt)).length;
  const keywordBoost = Math.min(0.25, keywordHits * 0.1);

  const normalizedBm25 = maxPossible > 0 ? score / maxPossible : 0;
  return Math.min(1, normalizedBm25 + keywordBoost);
}

// ── Local Trigram Cosine Fallback (when embedding API is unavailable) ──────────

function charTrigrams(text: string): Map<string, number> {
  const clean = `  ${text.toLowerCase().replace(/[^a-z0-9\s]/g, " ").trim()}  `;
  const map = new Map<string, number>();
  for (let i = 0; i <= clean.length - 3; i++) {
    const tri = clean.slice(i, i + 3);
    map.set(tri, (map.get(tri) ?? 0) + 1);
  }
  return map;
}

function cosineSimilarityMaps(a: Map<string, number>, b: Map<string, number>): number {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (const [k, v] of a.entries()) {
    normA += v * v;
    const bv = b.get(k);
    if (bv) dot += v * bv;
  }
  for (const v of b.values()) {
    normB += v * v;
  }

  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}

function cosineSimilarityVectors(a: number[], b: number[]): number {
  if (a.length !== b.length || a.length === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom > 0 ? dot / denom : 0;
}

// ── Cached Gemini Embeddings for KB Documents ──────────────────────────────────

const EMBEDDING_MODEL = "text-embedding-004";
let cachedDocEmbeddings: number[][] | null = null;
let embeddingPromise: Promise<number[][] | null> | null = null;

async function getKbEmbeddings(apiKey: string): Promise<number[][] | null> {
  if (cachedDocEmbeddings) return cachedDocEmbeddings;
  if (embeddingPromise) return embeddingPromise;

  embeddingPromise = (async () => {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });
      const vectors = await Promise.all(
        HR_QA_KNOWLEDGE_BASE.map(async (entry) => {
          const res = await model.embedContent(
            `${entry.canonicalQuestion}\n${entry.variants.join("\n")}`
          );
          return res.embedding.values;
        })
      );
      cachedDocEmbeddings = vectors;
      return vectors;
    } catch (err) {
      console.warn("KB embedding failed, using local trigram semantic fallback:", err);
      return null;
    } finally {
      embeddingPromise = null;
    }
  })();

  return embeddingPromise;
}

async function computeSemanticScores(query: string): Promise<number[]> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey) {
    try {
      const docVectors = await getKbEmbeddings(apiKey);
      if (docVectors) {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: EMBEDDING_MODEL });
        const qRes = await model.embedContent(query);
        const qVec = qRes.embedding.values;
        return docVectors.map((dv) => Math.max(0, cosineSimilarityVectors(qVec, dv)));
      }
    } catch (err) {
      console.warn("Query embedding failed, falling back to trigram similarity:", err);
    }
  }

  // Offline / no-key semantic similarity via character trigram cosine
  const qTri = charTrigrams(query);
  return HR_QA_KNOWLEDGE_BASE.map((entry) =>
    cosineSimilarityMaps(qTri, charTrigrams(`${entry.canonicalQuestion} ${entry.variants.join(" ")}`))
  );
}

// ── Public Hybrid Search API ───────────────────────────────────────────────────

const CONFIDENT_HYBRID_THRESHOLD = 0.42;
const CONFIDENT_MARGIN_THRESHOLD = 0.06;

export async function searchHrKnowledgeBase(
  query: string,
  options: { allowLowerConfidence?: boolean } = {}
): Promise<HybridMatchResult | null> {
  const trimmed = query.trim();
  if (!trimmed) return null;

  const queryLower = trimmed.toLowerCase();
  const hasDeepTechnicalIntent = DEEP_TECHNICAL_INTENT.test(queryLower);

  const queryTokens = tokenize(trimmed);
  const semanticScores = await computeSemanticScores(trimmed);

  const scored: HybridMatchResult[] = HR_QA_KNOWLEDGE_BASE.map((entry, idx) => {
    const keywordScore = computeBm25Score(queryTokens, idx);
    const semanticScore = semanticScores[idx] ?? 0;
    // Weighted hybrid fusion: 60% semantic + 40% BM25 keyword
    const hybridScore = 0.6 * semanticScore + 0.4 * keywordScore;

    return {
      entry,
      semanticScore,
      keywordScore,
      hybridScore,
      confident: false,
    };
  }).sort((a, b) => b.hybridScore - a.hybridScore);

  const top = scored[0];
  const second = scored[1];
  if (!top) return null;

  if (hasDeepTechnicalIntent && !top.entry.bypassTechnicalDefer && !options.allowLowerConfidence) {
    return null;
  }

  const margin = second ? top.hybridScore - second.hybridScore : top.hybridScore;
  const threshold = options.allowLowerConfidence ? 0.28 : CONFIDENT_HYBRID_THRESHOLD;
  const marginReq = options.allowLowerConfidence ? 0.02 : CONFIDENT_MARGIN_THRESHOLD;

  const confident = top.hybridScore >= threshold && margin >= marginReq;
  if (!confident) return null;

  return { ...top, confident: true };
}

