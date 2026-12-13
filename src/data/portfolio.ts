export type FeaturedProject = {
  number: string;
  title: string;
  category: string;
  description: string;
  built: string[];
  stack: string[];
  accent: "coral" | "lavender" | "sage";
  image?: string;
  github: string;
  live?: string;
};
import pactelleImage from "../assets/projects/pactelle.png";
import medintelImage from "../assets/projects/medintel.png";
import beliefgraphImage from "../assets/projects/beliefgraph.png";

export const featuredProjects: FeaturedProject[] = [
  {
    number: "01",
    title: "Pactelle",
    category: "Agreement Intelligence · Document Workflows · Risk Monitoring",
    description:
      "An agreement-intelligence workspace that brings contracts, obligations, and portfolio risks into one accountable view. Pactelle helps teams review agreements, track commitments, monitor renewals, and turn evidence-led findings into action.",
    built: [
      "Agreement workspace with contract and document overview",
      "Portfolio intelligence and open-risk findings",
      "Obligation and action tracking",
      "Renewal monitoring and review workflow",
    ],
    stack: [],
    accent: "sage",
    image: pactelleImage,
    github: "https://github.com/Simi268/PACTELLE",
    live: "https://pactelle.onrender.com",
  },
  {
    number: "02",
    title: "MedIntel AI",
    category: "Full-Stack AI · RAG · Healthcare",
    description:
      "An AI-powered healthcare application for symptom conversations, medical-report analysis, medication-safety checks, and health utilities in one interface.",
    built: [
      "Conversational healthcare assistant",
      "Medical report analysis and document extraction",
      "Medication interaction and safety analysis",
      "BMI utility and persistent conversation workspace",
    ],
    stack: ["React", "TypeScript", "FastAPI", "LangChain", "PostgreSQL", "Groq API", "Tesseract OCR", "PyMuPDF"],
    accent: "lavender",
    image: medintelImage,
    github: "https://github.com/Simi268/Medintel-AI",
    live: "https://medintel-ai-f9gv.vercel.app/",
  },
  {
    number: "03",
    title: "BeliefGraph",
    category: "Agent Systems · Dependency Graphs · Recovery",
    description:
      "A dependency-aware recovery system for AI-agent workflows. It models how beliefs, conclusions, plans, and actions depend on one another, so changed assumptions can trigger targeted recovery instead of a full restart.",
    built: [
      "Interactive dependency graph for agent workflow state",
      "Downstream impact analysis when assumptions change",
      "Selective invalidation and recovery of affected nodes",
      "Execution replay and graph-session inspection",
    ],
    stack: ["Python", "FastAPI", "Pydantic", "PostgreSQL", "Docker", "Pytest", "React", "TypeScript"],
    accent: "coral",
    image: beliefgraphImage,
    github: "https://github.com/Simi268/belief-graph",
    live: "https://beliefgraph-frontend.onrender.com/",
  },
];

/* =========================================================
   MORE PROJECTS
   ========================================================= */

export const moreProjects = [
  {
    title: "AI Learning Companion",
    category: "Generative AI · Hybrid RAG · Semantic Memory",
    description:
      "A document-aware learning assistant combining PDF retrieval, semantic memory, vector search, and conversational AI to provide contextual answers grounded in uploaded study material.",
    stack: ["Python", "Streamlit", "LangChain", "ChromaDB", "Sentence Transformers", "Groq API", "PyPDF"],
    github: "https://github.com/Simi268/ai-learning-companion-rag",
  },

  {
    title: "AI News Classifier",
    category: "NLP · Transformer Classification",
    description:
      "A BERT-based news classification application that predicts news categories from text, with preprocessing, tokenization, inference, and a deployed interactive demo.",
    stack: ["Python", "PyTorch", "BERT", "Hugging Face Transformers", "Streamlit"],
    github: "https://github.com/Simi268/News-classifier",
  },

  {
    title: "TalentIQ",
    category: "AI Recruitment · Resume Intelligence · Candidate Matching",
    description:
      "An AI-assisted recruitment platform that evaluates resumes against job descriptions using semantic relevance, skill matching, experience analysis, and evidence-based scoring. It provides explainable candidate evaluations, rankings, and comparison insights.",
    stack: ["Python", "FastAPI", "React", "TypeScript", "LangChain", "Groq API", "SQLite"],
    github: "https://github.com/Simi268/TalentIQ",
  },

{
    title: "Next Word Prediction",
    category: "Deep Learning · NLP",
    description:
      "An LSTM-based language modelling project that predicts the next likely word from a given text sequence.",
    stack: [
      "LSTM",
      "TensorFlow",
      "Keras",
      "NLP",
    ],
    github:
      "https://github.com/Simi268/next-word-prediction",
  },

  {
    title: "Movie Sentiment Analyzer",
    category: "NLP · Deep Learning",
    description:
      "A natural-language processing application for analysing movie reviews and predicting their sentiment.",
    stack: [
      "Python",
      "NLP",
      "Deep Learning",
      "Streamlit",
    ],
    github:
      "https://github.com/Simi268/Movie-sentiment-analyzer-",
  },

  {
    title: "Sentiment Analysis",
    category: "Natural Language Processing",
    description:
      "A sentiment analysis project focused on extracting and classifying sentiment from textual data.",
    stack: [
      "Python",
      "NLP",
      "Machine Learning",
      "Pandas",
    ],
    github:
      "https://github.com/Simi268/Sentiment-analysis",
  },
  {
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    description:
      "A predictive machine learning application for identifying customers at risk of churn from customer behaviour and account data.",
    stack: [
      "Python",
      "TensorFlow",
      "Pandas",
      "Streamlit",
    ],
    github:
      "https://github.com/Simi268/Customer-churn-prediction",
  },
  {
    title: "Student Performance Predictor",
    category: "Machine Learning",
    description:
      "A production-ready end-to-end Machine Learning application that predicts a student’s Maths score based on demographic and academic features. The project covers the entire ML lifecycle — from data ingestion and model training to Dockerized deployment",
    stack: [
      "Python",
      "Scikit-learn",
      "Docker",
      "Flask",
    ],
    github:
      "https://github.com/Simi268/MLproject",
  },
  {
    title: "Heart Disease Prediction",
    category: "Machine Learning",
    description:
      "A classification-based application for estimating heart disease risk using patient health attributes.",
    stack: [
      "Python",
      "Scikit-learn",
      "Flask",
      "SQLite",
    ],
    github:
      "https://github.com/Simi268/heart-disease-prediction",
  },
];

/* =========================================================
   SKILLS
   ========================================================= */

export const skillGroups = [
  {
    title: "Programming & Core CS",
    accent: "coral",
    skills: [
      "Python",
      "JavaScript",
      "SQL",
      "C++",
      "OOP",
      "Data Structures & Algorithms",
      "Problem Solving",
      "DBMS"
    ]
  },

  {
    title: "Frontend Development",
    accent: "lavender",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Responsive Design",
      "REST API Integration"
    ]
  },

  {
    title: "Backend & APIs",
    accent: "blue",
    skills: [
      "Python",
      "FastAPI",
      "Node.js",
      "RESTful APIs",
      "API Integration",
      "Backend Development",
      "Authentication",
      "Application Architecture"
    ]
  },

  {
    title: "Databases & Data",
    accent: "green",
    skills: [
      "PostgreSQL",
      "MySQL",
      "SQL",
      "Database Design",
      "CRUD Operations",
      "Data Modeling"
    ]
  },

  {
    title: "AI & Machine Learning",
    accent: "orange",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "PyTorch",
      "TensorFlow",
      "Scikit-learn",
      "BERT",
      "Hugging Face Transformers",
      "Pandas",
      "NumPy"
    ]
  },

  {
    title: "Generative AI & LLMs",
    accent: "pink",
    skills: [
      "LLMs",
      "RAG",
      "LangChain",
      "Groq API",
      "SentenceTransformers",
      "Vector Embeddings",
      "Semantic Search",
      "ChromaDB",
      "Prompt Engineering"
    ]
  },

  {
    title: "Development & Deployment",
    accent: "yellow",
    skills: [
      "Git",
      "GitHub",
      "Docker",
      "Streamlit",
      "Hugging Face Spaces",
      "Vercel",
      "API Testing",
      "Debugging"
    ]
  }
];

/* =========================================================
   CERTIFICATIONS
   ========================================================= */
export const certifications = [
  {
    title: "Generative AI with LangChain and Hugging Face",
    issuer: "Udemy · Jun 2026",
    type: "Certification",
    status: "Completed",
    link: null,
    accent: "coral",
  },
  {
    title: "Data Science and Machine Learning",
    issuer: "Independent Learning · Dec 2025",
    type: "Coursework",
    status: "Completed",
    link: null,
    accent: "lavender",
  },
  {
    title: "Data Science with AI",
    issuer: "Internshala Trainings · Jul 2025",
    type: "Certification",
    status: "Completed",
    link: null,
    accent: "sage",
  },
];
