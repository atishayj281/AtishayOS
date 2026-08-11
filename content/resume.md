# Atishay Jain

atishay.jain1203@gmail.com | +91-7078007955 | github.com/atishayj281 | linkedin.com/in/atishay-jain | India

## Summary

GenAI engineer with three years at Nagarro, the last two focused on building production LLM systems — RAG pipelines, finetuned models, and AI-driven automation — for manufacturing and QA workflows. Comfortable across the stack, from data pipelines and vector databases to the React front ends that sit on top of them.

## Skills

- **Languages**: Python, C++
- **LLM & GenAI**: LangChain, RAG, LoRA/QLoRA fine-tuning, prompt engineering, agentic pipelines, OpenAI, Anthropic, Llama, Mistral, Ollama
- **ML/DL**: PyTorch, TensorFlow, Keras, Scikit-learn, XGBoost, Hugging Face, OpenCV, YOLO, image segmentation, BERT, Transformers, embeddings
- **Backend & Full-Stack**: FastAPI, Flask, .NET, REST APIs, React
- **Data & Vector Stores**: PostgreSQL, MySQL, MongoDB, Firestore, Qdrant, Pinecone, Weaviate
- **Cloud & DevOps**: AWS, Azure, Oracle Cloud, Docker, Kubernetes, Nginx, MLflow, Airflow, CI/CD, Firebase, Supabase, Stripe
- **Tools**: Git, Jupyter, Teamcenter, Graph Analytics, APQP, FMEA, MVVM, MVC

## Experience

### Engineer — Nagarro, Dehradun
**Apr 2025 – Present**

- Built a closed-loop AI quality-assurance system for FMEA workflows, pairing fine-tuned local LLMs (Ollama) with structured pipelines; cut manual review effort by 70% and improved defect-detection accuracy
- Fine-tuned models with LoRA on 50,000+ FMEA records, improving response relevance and reducing hallucinations in production use
- Automated weekly FMEA/APQP reporting, removing manual report assembly and improving accuracy
- Analyzed 100,000+ FMEA data points, helping cut high-risk component failures by 25%
- Integrated these systems into existing enterprise tools with low-latency, API-based access, keeping confidential data within approved boundaries

### Associate Software Engineer — Nagarro, Dehradun
**Feb 2024 – Apr 2025**

- Led a generative AI QA platform handling 2,000+ tickets a month, cutting resolution effort by 70% across three departments
- Sped up delivery by 20% through targeted ML automation
- Built an LLM-driven podcast generation pipeline producing 200+ hours of content, lifting engagement by 45% through personalization

### Trainee — Nagarro, Dehradun
**Mar 2023 – Feb 2024**

- Supported the ML lifecycle end to end: data preprocessing, model training, and deployment integration
- Built predictive models for structured datasets, reaching 88% accuracy
- Maintained 95%+ test coverage on delivered services

## Projects

### Aegis Pipeline Studio
**Stack**: FastAPI, React, React Flow, pandas, LiteLLM, Firestore, Stripe
**Link**: github.com/atishayj281/aegis-pipeline-studio

- Built an agentic data-analysis tool where users upload a CSV or Excel file, describe what they want to learn from it in chat, and get back an editable pipeline on a visual canvas (React Flow) — not a black-box answer
- Designed the system privacy-first: the LLM only ever sees column names, types, and null rates, never the underlying row data
- Found and closed a remote-code-execution risk in the pipeline's expression evaluator by replacing it with a custom AST-based whitelist
- Deployed the full production stack: FastAPI backend on Oracle Cloud, React frontend on Vercel, Nginx with Let's Encrypt for TLS
- Implemented a three-tier membership model with Stripe billing and usage-based feature gating

### AI-Powered Room Design Generator
**Stack**: Hugging Face, ESRGAN, Flask
**Link**: github.com/atishayj281/Design-Flair

- Built a room-design generator on Hugging Face models, processing 10,000+ design requests
- Fine-tuned on 10,000+ images for a 4x quality improvement with ESRGAN, and deployed via Spring Boot and Flask to serve 500+ concurrent users

### SuperGinger
**Stack**: Microsoft Bot Composer, Azure AI
**Link**: github.com/atishayj281/SuperGinger

- Built a support bot on Microsoft Bot Composer and Azure AI Document Intelligence, processing 1,000+ documents a day
- Reached 90% response accuracy combining Ollama Mistral, Hugging Face, and OpenAI models

## Achievements

- 2nd place, AI Battleground, Nagarro
- 'A Team' award, Nagarro

## Education

**B.Tech in Computer Science** — Teerthanker Mahaveer University, 2023 — 85.27%