export type Project = {
  title: string;
  description: string;
  technologies: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  metrics?: { label: string; value: string }[];
  details: string[];
};

export const featuredProjects: Project[] = [
  {
    title: "ApolloX AI Retrieval Platform",
    description:
      "A source-grounded retrieval-augmented question-answering platform for scientific documents.",
    technologies: [
      "Python",
      "FastAPI",
      "Azure OpenAI",
      "ChromaDB",
      "Hybrid Retrieval",
      "BM25",
      "RAGAS",
    ],
    metrics: [
      { label: "Faithfulness", value: "98.46%" },
      { label: "Context Recall", value: "100%" },
      { label: "Context Precision", value: "93.53%" },
      { label: "Answer Relevancy", value: "82.42%" },
    ],
    repositoryUrl: "https://github.com/arunyeldi/mars-rag-system",
    details: [
      "Combines semantic retrieval with BM25 keyword search.",
      "Provides answers with citations from retrieved scientific documents.",
      "Evaluates retrieval and generation quality with RAGAS.",
    ],
  },
  {
    title: "ArogyaSaathi",
    description:
      "A multilingual real-time voice assistant supporting Hinglish and Indian-language conversations.",
    technologies: ["LiveKit", "WebRTC", "Deepgram", "Google Gemini", "Murf AI"],
    repositoryUrl: "https://github.com/arunyeldi/ArogyaSaathi-Voice-Agent",
    details: [
      "Uses LiveKit and WebRTC for real-time voice interaction.",
      "Coordinates speech-to-text, language-model responses, and text-to-speech.",
      "Includes voice safety guardrails where implemented.",
    ],
  },
  {
    title: "FeeFlow",
    description:
      "A finance and operations application for independent tutors and small tuition centres.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Pydantic",
      "Jinja2",
      "HTMX",
      "Chart.js",
    ],
    repositoryUrl: "https://github.com/arunyeldi/FeeFlow",
    details: [
      "Supports student management, invoicing, partial payments, expenses, and financial summaries.",
      "Includes cash-flow forecasting and read-only what-if simulation.",
      "Uses Decimal-based backend calculations and business-level data ownership.",
    ],
  },
];

export const additionalProjects: Project[] = [
  {
    title: "Thelawala Grocery Search",
    description:
      "A multilingual grocery search project with typo recovery and constraint-aware product retrieval.",
    technologies: ["Python"],
    repositoryUrl: "https://github.com/arunyeldi/thelawala-search",
    details: [
      "Addresses query understanding, brand and budget constraints, and pack-size matching.",
      "Accounts for stock-aware product retrieval.",
    ],
  },
  {
    title: "Askora-RAG",
    description:
      "A retrieval-augmented question-answering project combining vector and keyword-oriented search.",
    technologies: ["Streamlit", "Gemini", "FAISS", "TF-IDF", "LangChain"],
    repositoryUrl: "https://github.com/arunyeldi/askora-rag",
    details: [
      "Uses FAISS for vector retrieval.",
      "Adds TF-IDF and LangChain components for document-oriented question answering.",
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "SQL", "TypeScript", "JavaScript"],
  },
  {
    title: "AI Engineering",
    skills: [
      "RAG",
      "Hybrid retrieval",
      "Embeddings",
      "Vector databases",
      "LLM applications",
      "Prompt engineering",
      "RAG evaluation",
      "Agent orchestration",
      "Tool calling",
      "Speech AI",
    ],
  },
  {
    title: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "Pydantic", "SQLAlchemy"],
  },
  {
    title: "Cloud & Observability",
    skills: [
      "Azure OpenAI",
      "Azure services",
      "OpenTelemetry",
      "Azure Service Bus",
    ],
  },
  {
    title: "Data & Storage",
    skills: ["PostgreSQL", "ChromaDB", "FAISS"],
  },
  {
    title: "Tools",
    skills: ["Git", "GitHub", "Docker", "Pytest"],
  },
];
