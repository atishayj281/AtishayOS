export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  githubUsername?: string;
  linkedin: string;
  linkedinUsername?: string;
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
    title: "GenAI / LLM Engineer",
    email: "atishay.jain1203@gmail.com",
    phone: "+91-7078007955",
    github: "https://github.com/atishayj281",
    githubUsername: "atishayj281",
    linkedin: "https://www.linkedin.com/in/atishay-jain-b086471b2/",
    linkedinUsername: "atishay-jain",
    location: "India",
    summary:
      "GenAI engineer with three years at Nagarro, the last two focused on building production LLM systems — RAG pipelines, finetuned models, and AI-driven automation — for manufacturing and QA workflows. Comfortable across the stack, from data pipelines and vector databases to the React front ends that sit on top of them.",
  } as PersonalInfo,

  skills: [
    {
      category: "Languages",
      items: ["Python", "C++"],
    },
    {
      category: "LLM & GenAI",
      items: [
        "LangChain",
        "RAG",
        "LoRA/QLoRA fine-tuning",
        "Prompt engineering",
        "Agentic pipelines",
        "OpenAI",
        "Anthropic",
        "Llama",
        "Mistral",
        "Ollama",
      ],
    },
    {
      category: "ML/DL",
      items: [
        "PyTorch",
        "TensorFlow",
        "Keras",
        "Scikit-learn",
        "XGBoost",
        "Hugging Face",
        "OpenCV",
        "YOLO",
        "Image segmentation",
        "BERT",
        "Transformers",
        "Embeddings",
      ],
    },
    {
      category: "Backend & Full-Stack",
      items: ["FastAPI", "Flask", ".NET", "REST APIs", "React"],
    },
    {
      category: "Data & Vector Stores",
      items: ["PostgreSQL", "MySQL", "MongoDB", "Firestore", "Qdrant", "Pinecone", "Weaviate"],
    },
    {
      category: "Cloud & DevOps",
      items: [
        "AWS",
        "Azure",
        "Oracle Cloud",
        "Docker",
        "Kubernetes",
        "Nginx",
        "MLflow",
        "Airflow",
        "CI/CD",
        "Firebase",
        "Supabase",
        "Stripe",
      ],
    },
    {
      category: "Tools & Frameworks",
      items: ["Git", "Jupyter", "Teamcenter", "Graph Analytics", "APQP", "FMEA", "MVVM", "MVC"],
    },
  ] as SkillCategory[],

  experience: [
    {
      role: "Engineer",
      company: "Nagarro",
      location: "Dehradun",
      period: "Apr 2025 – Present",
      bullets: [
        "Built a closed-loop AI quality-assurance system for FMEA workflows, pairing fine-tuned local LLMs (Ollama) with structured pipelines; cut manual review effort by 70% and improved defect-detection accuracy.",
        "Fine-tuned models with LoRA on 50,000+ FMEA records, improving response relevance and reducing hallucinations in production use.",
        "Automated weekly FMEA/APQP reporting, removing manual report assembly and improving accuracy.",
        "Analyzed 100,000+ FMEA data points, helping cut high-risk component failures by 25%.",
        "Integrated these systems into existing enterprise tools with low-latency, API-based access, keeping confidential data within approved boundaries.",
      ],
    },
    {
      role: "Associate Software Engineer",
      company: "Nagarro",
      location: "Dehradun",
      period: "Feb 2024 – Apr 2025",
      bullets: [
        "Led a generative AI QA platform handling 2,000+ tickets a month, cutting resolution effort by 70% across three departments.",
        "Sped up delivery by 20% through targeted ML automation.",
        "Built an LLM-driven podcast generation pipeline producing 200+ hours of content, lifting engagement by 45% through personalization.",
      ],
    },
    {
      role: "Trainee",
      company: "Nagarro",
      location: "Dehradun",
      period: "Mar 2023 – Feb 2024",
      bullets: [
        "Supported the ML lifecycle end to end: data preprocessing, model training, and deployment integration.",
        "Built predictive models for structured datasets, reaching 88% accuracy.",
        "Maintained 95%+ test coverage on delivered services.",
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      title: "Aegis Pipeline Studio",
      stack: ["FastAPI", "React", "React Flow", "pandas", "LiteLLM", "Firestore", "Stripe"],
      link: "https://github.com/atishayj281/aegis-pipeline-studio",
      featured: true,
      description: [
        "Built an agentic data-analysis tool where users upload a CSV or Excel file, describe what they want to learn from it in chat, and get back an editable pipeline on a visual canvas (React Flow) — not a black-box answer.",
        "Designed the system privacy-first: the LLM only ever sees column names, types, and null rates, never the underlying row data.",
        "Found and closed a remote-code-execution risk in the pipeline's expression evaluator by replacing it with a custom AST-based whitelist.",
        "Deployed the full production stack: FastAPI backend on Oracle Cloud, React frontend on Vercel, Nginx with Let's Encrypt for TLS.",
        "Implemented a three-tier membership model with Stripe billing and usage-based feature gating.",
      ],
    },
    {
      title: "AI-Powered Room Design Generator",
      stack: ["Hugging Face", "ESRGAN", "Flask", "Spring Boot"],
      link: "https://github.com/atishayj281/Design-Flair",
      featured: true,
      description: [
        "Built a room-design generator on Hugging Face models, processing 10,000+ design requests.",
        "Fine-tuned on 10,000+ images for a 4x quality improvement with ESRGAN, and deployed via Spring Boot and Flask to serve 500+ concurrent users.",
      ],
    },
    {
      title: "SuperGinger",
      stack: ["Microsoft Bot Composer", "Azure AI", "Ollama Mistral", "Hugging Face", "OpenAI"],
      link: "https://github.com/atishayj281/SuperGinger",
      featured: true,
      description: [
        "Built a support bot on Microsoft Bot Composer and Azure AI Document Intelligence, processing 1,000+ documents a day.",
        "Reached 90% response accuracy combining Ollama Mistral, Hugging Face, and OpenAI models.",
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

  let ctx = `NAME: ${p.name}\nTITLE: ${p.title}\nLOCATION: ${p.location}\nEMAIL: ${p.email}\nPHONE: ${p.phone}\nGITHUB: ${p.github}\nLINKEDIN: ${p.linkedin}\n\n`;

  ctx += `SUMMARY:\n${p.summary}\n\n`;

  ctx += `EDUCATION:\n${e.degree} from ${e.institution} (${e.year}) - Grade: ${e.grade}\n\n`;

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
