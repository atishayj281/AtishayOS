export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  githubUsername?: string;
  linkedin: string;
  linkedinUsername?: string;
  website?: string;
  location: string;
  summary: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ProjectItem {
  title: string;
  stack: string[];
  link: string;
  description: string[];
  featured?: boolean;
}

export interface AchievementItem {
  title: string;
  organization: string;
  iconName?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  grade: string;
}

export const resumeData = {
  personalInfo: {
    name: "Atishay Jain",
    title: "AI Engineer",
    email: "atishay.jain1203@gmail.com",
    phone: "+91-7078007955",
    github: "https://github.com/atishayj281",
    githubUsername: "atishayj281",
    linkedin: "https://www.linkedin.com/in/atishay-jain-b086471b2/",
    linkedinUsername: "atishay-jain",
    website: "https://atishay-os.vercel.app",
    location: "India",
    summary:
      "AI engineer with three years at Nagarro, promoted twice, now responsible for LLM systems running in production for manufacturing and QA. My work covers machine learning model training and fine-tuning (LoRA), RAG pipelines, guardrails, and model observation and evaluation in LangSmith. I also built and run a multi-tenant RAG platform on my own infrastructure, from the Python backend and security model to Docker deployment.",
  } as PersonalInfo,

  skills: [
    {
      category: "Languages",
      items: ["Python", "C++"],
    },
    {
      category: "Machine Learning & Deep Learning",
      items: [
        "PyTorch",
        "TensorFlow",
        "scikit-learn",
        "XGBoost",
        "Hugging Face",
        "BERT",
        "Transformers",
        "embeddings",
        "LoRA/QLoRA fine-tuning",
        "model evaluation",
        "OpenCV",
        "YOLO",
      ],
    },
    {
      category: "LLM & GenAI",
      items: [
        "RAG",
        "semantic search",
        "hybrid search (BM25)",
        "LlamaIndex",
        "LangChain",
        "LangGraph",
        "LangSmith",
        "prompt engineering",
        "LLM guardrails",
        "LLM evaluation and observability",
        "agentic pipelines",
        "vLLM",
        "OpenAI",
        "Anthropic",
        "Llama",
        "Mistral",
        "Ollama",
      ],
    },
    {
      category: "Data & Backend",
      items: [
        "pandas",
        "data pipelines",
        "FastAPI",
        "Flask",
        "REST APIs",
        "React",
        "PostgreSQL (RLS)",
        "MongoDB",
        "Firestore",
        "Qdrant",
        "Pinecone",
        "Weaviate",
      ],
    },
    {
      category: "MLOps, Cloud & DevOps",
      items: [
        "MLflow",
        "Airflow",
        "CI/CD",
        "Docker",
        "AWS (Amazon Web Services)",
        "Azure",
        "Oracle Cloud",
        "Auth0",
      ],
    },
    {
      category: "Domain",
      items: ["Manufacturing/QA workflows", "FMEA", "APQP"],
    },
  ] as SkillCategory[],

  experience: [
    {
      role: "Engineer",
      company: "Nagarro",
      location: "Dehradun",
      period: "Apr 2025 – Present",
      bullets: [
        "Built the user-facing side of a human-in-the-loop tool for writing master FMEA sheets using LangGraph and LangSmith. Fine-tuned local LLMs (served with vLLM) suggest severity ratings from historical structured FMEA data, and engineers confirm before import — achieving 97% acceptance across 2,500+ Problem Solving Revisions and Virtual Issues on Azure.",
        "Built the retrieval, grounding, and indexing layer of the Impact Analysis System for Change Requests, including a graph pipeline that converts BOM line items into typed part and assembly relationships so affected components come from the graph rather than LLM inference.",
        "Fine-tuned models with LoRA on 70 FMEAs (about 140,000 data points), improving response relevance and reducing hallucinations in production.",
        "Replaced a slow FMEA/APQP report that had drawn 5 support tickets with a daily snapshot-based report generator; built and handed to QA in one day, deployed by the end of the sprint.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Nagarro",
      location: "Dehradun",
      period: "Feb 2024 – Apr 2025",
      bullets: [
        "Architected a scalable production multimodal RAG pipeline over unstructured enterprise documents (100+ page PDFs, text, images) on Azure AI Search and Azure AI Foundry with Azure OpenAI SDK, combining dense + BM25 indexing and semantic reranking to lift retrieval precision by 35% (Precision@10) and cut factual hallucination by 40%.",
        "Engineered the retrieval, grounding, and indexing layer of the internal training platform serving 10,000+ monthly queries at p95 latency under 1.2 seconds, giving new hires 24/7 guidance on engineering solutions and corporate policies.",
        "Built state-driven multi-agent workflows with LangGraph and LangChain using supervisor specialist routing, ReAct reasoning, tool calling, and Human-in-the-Loop (HITL) gatekeeping to reach 94% autonomous tool execution accuracy.",
        "Deployed responsible AI guardrails across input, retrieval, and output layers — including PII masking, RBAC context isolation, confidence thresholds, and prompt-injection defense — neutralizing 99.9% of prompt injection attempts.",
        "Enforced zero-trust security and tenant isolation across multi-tenant vector indices and microservices with Microsoft Entra ID (OAuth 2.0 RBAC) and Azure Key Vault.",
      ],
    },
    {
      role: "Trainee",
      company: "Nagarro",
      location: "Dehradun",
      period: "Mar 2023 – Feb 2024",
      bullets: [
        "Supported the machine learning lifecycle end to end: data preprocessing, model training, and deployment integration.",
        "Placed 2nd in Nagarro's internal AI Battleground hackathon with a predictive model on structured data, reaching 88% cross-validated accuracy.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: "AEGIS – Multi-Tenant RAG Platform",
      stack: ["Python", "FastAPI", "PostgreSQL", "Pinecone", "Auth0", "Redis", "Docker"],
      link: "https://github.com/atishayj281/AEGIS",
      featured: true,
      description: [
        "Built a multi-tenant RAG platform from scratch: an async FastAPI backend in Python, PostgreSQL with row-level security (RLS) across a 9-table tenancy schema, per-organization vector isolation in Pinecone, hybrid retrieval (semantic search + BM25), and LlamaIndex for unstructured data.",
        "Added scoped RBAC and Auth0 authentication with custom org, team, and role claims so document retrieval follows tenant and role boundaries by default rather than by convention.",
        "Moved the vector layer from Qdrant to Pinecone and gRPC to REST, fixing connection instability in containerized setups.",
        "Containerized and deployed the backend and frontend independently (Docker Compose, Vercel); a multi-stage build cut image size.",
      ],
    },
    {
      title: "Glasswork – Agentic Data Platform",
      stack: ["Python", "FastAPI", "React", "React Flow", "pandas", "LiteLLM", "Stripe"],
      link: "https://github.com/atishayj281/glasswork",
      featured: true,
      description: [
        "Built an agent that reads a file's column names, types, and metadata, plans the workflow for the user's question, and generates an editable data pipeline. Plans persist per user session in LangGraph state and checkpointers.",
        "Kept confidential data out of the model: the agent never sees row data. Files under 20 MB are processed on the client side (~92% of cases), and larger files run on the server in an isolated environment.",
        "Found a remote-code-execution risk in the pipeline's expression evaluator and fixed it with a custom AST-based whitelist.",
        "Shipped three membership tiers with Stripe billing and usage-based feature gating.",
      ],
    },
  ] as ProjectItem[],

  achievements: [
    {
      title: "2nd place, AI Battleground",
      organization: "Nagarro",
      iconName: "Trophy",
    },
    {
      title: "'A Team' Award",
      organization: "Nagarro",
      iconName: "Award",
    },
  ] as AchievementItem[],

  education: {
    degree: "B.Tech in Computer Science",
    institution: "Teerthanker Mahaveer University",
    year: "2023",
    grade: "85.27%",
  } as EducationItem,
};

export function getResumeContextForAI(): string {
  const p = resumeData.personalInfo;
  const e = resumeData.education;

  let ctx = `NAME: ${p.name}\nTITLE: ${p.title}\nLOCATION: ${p.location}\nEMAIL: ${p.email}\nPHONE: ${p.phone}\nGITHUB: ${p.github}\nLINKEDIN: ${p.linkedin}\nWEBSITE: ${p.website}\n\n`;

  ctx += `SUMMARY:\n${p.summary}\n\n`;

  ctx += `EDUCATION:\n${e.degree} from ${e.institution} (${e.year}) - Aggregate: ${e.grade}\n\n`;

  ctx += `SKILLS:\n`;
  resumeData.skills.forEach((s) => {
    ctx += `- ${s.category}: ${s.items.join(", ")}\n`;
  });
  ctx += `\n`;

  ctx += `WORK EXPERIENCE:\n`;
  resumeData.experience.forEach((exp) => {
    ctx += `### ${exp.role} at ${exp.company} (${exp.location}) | ${exp.period}\n`;
    exp.bullets.forEach((b) => (ctx += `  * ${b}\n`));
  });
  ctx += `\n`;

  ctx += `PROJECTS:\n`;
  resumeData.projects.forEach((proj) => {
    ctx += `### ${proj.title}\nStack: ${proj.stack.join(", ")}\nGitHub: ${proj.link}\n`;
    proj.description.forEach((d) => (ctx += `  * ${d}\n`));
  });
  ctx += `\n`;

  ctx += `ACHIEVEMENTS:\n`;
  resumeData.achievements.forEach((ach) => {
    ctx += `- ${ach.title} (${ach.organization})\n`;
  });

  return ctx;
}
