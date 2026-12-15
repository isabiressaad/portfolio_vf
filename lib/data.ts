export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: "Open source" | "Internship" | "Academic";
  context: string;
  period?: string;
  tags: string[];
  repo?: string;
}

export interface TechItem {
  name: string;
  category: "Frontend & Mobile" | "Backend & Data" | "AI & DevOps";
  description: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  type: "education" | "experience";
  location?: string;
  description: string;
  highlights: string[];
}

export const PERSONAL_INFO = {
  name: "Sabir Essaad",
  title: "AI & Automation Engineer",
  status: "Available for freelance projects",
  location: "Casablanca, Morocco",
  tagline: "AI & Automation Engineer. AI agents, RAG chatbots and workflow automation.",
  heroHeadline: "AI engineer building AI agents, chatbots and automations that save businesses time.",
  heroSubtext:
    "Engineer in Computer Science & Networks (EMSI) with a Master's in Artificial Intelligence (Université Côte d'Azur). I design AI agents, RAG chatbots and workflow automations, and deploy them as secure, production-ready systems.",
  email: "sabiressaad24@gmail.com",
  github: "https://github.com/isabiressaad",
  linkedin: "https://linkedin.com/in/sabiressaad/",
  cvUrl: "/cv.pdf",
};

export const PRINCIPLES = [
  {
    number: "01",
    title: "Ship, then refine",
    description:
      "A working v1 beats a theoretical architecture in Figma. Speed of iteration is the ultimate engine of product quality.",
  },
  {
    number: "02",
    title: "Learn fast, adapt faster",
    description:
      "Angular or React, Spring Boot or Django, web or mobile — I pick up the stack the project needs and get productive quickly.",
  },
  {
    number: "03",
    title: "Measure by outcome",
    description:
      "I judge software by the problem it solves for its users — never by the number of lines written.",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "rag-document-chatbot",
    title: "RAG Document Chatbot",
    subtitle: "AI assistant that answers from your own documents",
    description:
      "Upload PDFs, text or Markdown files and ask questions in plain language. Every answer cites the exact file and page it comes from, and the bot says so when the answer isn't in the documents instead of inventing one. Runs 100% locally with Ollama, or with any OpenAI-compatible API.",
    category: "Open source",
    context: "Freelance demo",
    period: "2026",
    tags: ["Python", "RAG", "ChromaDB", "Ollama", "OpenAI API", "Streamlit"],
  },
  {
    id: "whatsapp-ai-booking-agent",
    title: "WhatsApp AI Booking Agent",
    subtitle: "AI agent that books appointments on WhatsApp",
    description:
      "Tool-calling agent for a hair salon: it checks real availability, books, lists and cancels appointments over WhatsApp, and the owner sees every booking in a dashboard. Built-in guardrails stop the model from inventing names or slots.",
    category: "Open source",
    context: "Freelance demo",
    period: "2026",
    tags: ["Python", "AI agents", "Tool calling", "FastAPI", "Twilio WhatsApp", "SQLite"],
  },  {
    id: "n8n-ai-lead-qualifier",
    title: "AI Lead Qualifier (n8n)",
    subtitle: "n8n automation that scores leads and drafts replies",
    description:
      "n8n workflow that reads inbound leads, lets an AI score and prioritize each one (hot, warm, cold or spam), drafts a personalized reply in the lead's own language and delivers a ranked Excel report. Runs locally and for free with Ollama, or with any OpenAI-compatible API.",
    category: "Open source",
    context: "Freelance demo",
    period: "2026",
    tags: ["n8n", "Automation", "Ollama", "LLM", "JavaScript", "Docker"],
  },

  {
    id: "banking-test-automation",
    title: "Banking Test Automation Platform",
    subtitle: "PFE internship project — Development Engineer",
    description:
      "Platform that automates the testing of banking applications, with a modular back end, secure authentication and an integrated generative AI module.",
    category: "Internship",
    context: "Orchedia",
    period: "02/2026 — 07/2026",
    tags: ["React", "PostgreSQL", "Generative AI", "Test automation"],
  },
  {
    id: "smart-real-estate",
    title: "Smart Real Estate Platform",
    subtitle: "Internship project — AI & Full Stack Developer",
    description:
      "Web application to visualize and manage real estate properties, integrating interactive 3D models.",
    category: "Internship",
    context: "XAI",
    period: "08/2025 — 09/2025",
    tags: ["Angular", "Three.js", "Java", "Spring Boot", "PostgreSQL", "Python", "Docker"],
  },
  {
    id: "smart-hr",
    title: "Smart HR Solution",
    subtitle: "PFA internship project — Full Stack & Machine Learning",
    description:
      "Intelligent human resources platform that integrates AI to automate and optimize recruitment processes.",
    category: "Internship",
    context: "Norsys",
    period: "07/2025 — 08/2025",
    tags: ["Python", "Django", "React", "MySQL", "Docker", "Machine Learning"],
  },
  {
    id: "stock-management",
    title: "Stock Management System",
    subtitle: "PFA internship project — Full Stack Developer",
    description:
      "Web application for stock management with authentication and role-based access rights.",
    category: "Internship",
    context: "RIDA ANIS",
    period: "07/2024",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript", "Bootstrap", "UML"],
  },
  {
    id: "emotionlearn",
    title: "EmotionLearn",
    subtitle: "Emotion detection for education (PFA)",
    description:
      "Platform that lets teachers adapt their teaching to students' emotions in real time.",
    category: "Academic",
    context: "EMSI",
    tags: ["React", "FastAPI", "Python", "MongoDB", "WebSockets"],
  },
  {
    id: "mobicode",
    title: "MobiCode",
    subtitle: "AI-powered mobile code generation and optimization",
    description:
      "Tool that generates native Android code (Java) from text prompts, with automatic optimization using NLP models.",
    category: "Academic",
    context: "EMSI",
    tags: ["Java", "Android Studio", "Python", "NLP", "Transformers", "OpenAI API"],
  },
  {
    id: "medicare",
    title: "MediCare",
    subtitle: "Teleconsultation application",
    description:
      "Platform for remote medical consultation with appointment booking, secure video conferencing, and medical record follow-up.",
    category: "Academic",
    context: "EMSI",
    tags: ["React Native", "Spring Boot / JEE", "Docker", "Kubernetes", "CI/CD"],
  },
  {
    id: "banking-system",
    title: "Banking Management System",
    subtitle: "Secure banking application",
    description:
      "Secure banking application with account management, transactions, and JWT authentication.",
    category: "Academic",
    context: "EMSI",
    tags: ["Angular", "Spring Boot", "PostgreSQL", "JWT"],
  },
  {
    id: "clinic-management",
    title: "Medical Clinic Management System",
    subtitle: "Patient and appointment management platform",
    description:
      "Web platform for managing patients, appointments, and medical records, with analytics dashboards and real-time notifications.",
    category: "Academic",
    context: "EMSI",
    tags: ["React", "Laravel", "MySQL", "REST API"],
  },
];

export const TECH_STACK: TechItem[] = [
  // Frontend & Mobile
  { name: "React", category: "Frontend & Mobile", description: "EmotionLearn, Smart HR Solution, clinic management platform." },
  { name: "Angular", category: "Frontend & Mobile", description: "Smart Real Estate Platform, banking management system." },
  { name: "React Native", category: "Frontend & Mobile", description: "Cross-platform mobile app for MediCare." },
  { name: "Tailwind CSS", category: "Frontend & Mobile", description: "Responsive interfaces, including this portfolio." },

  // Backend & Data
  { name: "Java & Spring Boot", category: "Backend & Data", description: "REST APIs with JWT authentication." },
  { name: "Python, Django & FastAPI", category: "Backend & Data", description: "Web back ends and AI services with WebSockets." },
  { name: "PostgreSQL & MySQL", category: "Backend & Data", description: "Relational data modeling." },
  { name: "MongoDB", category: "Backend & Data", description: "Document storage for EmotionLearn." },

  // AI & DevOps
  { name: "Generative & agentic AI", category: "AI & DevOps", description: "AI agents and workflow automations at Digi Eye, GenAIoT agentic AI track." },
  { name: "NLP & Transformers", category: "AI & DevOps", description: "Code generation with the OpenAI API on MobiCode." },
  { name: "Docker", category: "AI & DevOps", description: "Containerized apps across internship projects." },
  { name: "Git & CI/CD", category: "AI & DevOps", description: "GitHub workflows and delivery pipelines." },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: "digi-eye",
    period: "09/2026 — Present",
    role: "AI & Automation Engineer Intern — Enterprise Project",
    institution: "Digi Eye (ABA Technology)",
    type: "experience",
    location: "Casablanca, Hybrid",
    description:
      "Enterprise project on the Fusion AI platforms at Digi Eye, a subsidiary of ABA Technology, as part of the GenAIoT national program (agentic AI track).",
    highlights: [
      "Designed and built workflow automations that remove repetitive manual tasks.",
      "Tested and validated the company's platforms for quality and reliability.",
      "Currently developing an AI agent.",
    ],
  },
  {
    id: "orchedia",
    period: "02/2026 — 07/2026",
    role: "Development Engineer Intern (PFE)",
    institution: "Orchedia (FinTech startup)",
    type: "experience",
    location: "Remote",
    description:
      "Platform that automates the testing of banking applications: modular back end, secure authentication and an integrated generative AI module.",
    highlights: [
      "6-month end-of-studies project (PFE).",
      "React, PostgreSQL and a generative AI module.",
    ],
  },
  {
    id: "genaiot",
    period: "2026",
    role: "GenAIoT National Program — Agentic AI Track",
    institution: "GenAIoT",
    type: "education",
    description:
      "Generative and agentic AI training program: theory, then an enterprise project at Digi Eye (ABA Technology) on the Fusion AI platforms.",
    highlights: [
      "Theory: common core, then agentic AI specialization.",
      "Practice: 4-month enterprise project at Digi Eye (ABA Technology).",
    ],
  },
  {
    id: "xai",
    period: "08/2025 — 09/2025",
    role: "AI & Full Stack Developer Intern",
    institution: "XAI",
    type: "experience",
    location: "Remote",
    description:
      "Smart Real Estate Platform: a web application to visualize and manage real estate properties, integrating interactive 3D models.",
    highlights: [
      "Angular, Three.js, Java, Spring Boot, PostgreSQL, Python, Docker.",
      "Carried out remotely, in parallel with the Norsys internship.",
    ],
  },
  {
    id: "norsys",
    period: "07/2025 — 08/2025",
    role: "Full Stack & Machine Learning Developer Intern (PFA)",
    institution: "Norsys",
    type: "experience",
    location: "Hybrid",
    description:
      "Smart HR Solution: an intelligent human resources platform integrating AI to automate and optimize recruitment processes.",
    highlights: [
      "Python, Django, React, MySQL, Docker, Machine Learning.",
    ],
  },
  {
    id: "rida-anis",
    period: "07/2024",
    role: "Full Stack Developer Intern (PFA)",
    institution: "RIDA ANIS",
    type: "experience",
    description:
      "Stock management system: a web application with authentication and role-based access rights.",
    highlights: [
      "PHP, MySQL, HTML, CSS, JavaScript, Bootstrap, XAMPP, UML.",
    ],
  },
  {
    id: "uca",
    period: "Graduated 2026",
    role: "Master's Degree in Artificial Intelligence",
    institution: "Université Côte d'Azur",
    type: "education",
    location: "France",
    description: "Double degree with the EMSI engineering program.",
    highlights: [
      "Artificial intelligence specialization, completed alongside the engineering degree.",
    ],
  },
  {
    id: "emsi",
    period: "2021 — 2026",
    role: "Engineering Degree in Computer Science & Networks",
    institution: "EMSI (École Marocaine des Sciences de l'Ingénieur)",
    type: "education",
    location: "Morocco",
    description:
      "Preparatory cycle (2021 — 2023) followed by the engineering cycle (2023 — 2026), with a double degree in AI at Université Côte d'Azur.",
    highlights: [
      "Advanced programming, web development, and databases.",
      "Network administration, DevOps, and cloud computing.",
      "Artificial intelligence.",
    ],
  },
];

export const SERVICES = [
  {
    title: "AI chatbots on your documents",
    description:
      "RAG assistants that answer from your PDFs, website or knowledge base, cite their sources and run on your site or WhatsApp.",
  },
  {
    title: "AI agents & workflow automation",
    description:
      "Agents and n8n / Python workflows that handle emails, leads, reports and CRM updates so your team doesn't have to.",
  },
  {
    title: "Private, self-hosted AI",
    description:
      "Open-source LLMs deployed on your own server with Docker, access control and monitoring, so your data stays with you.",
  },
  {
    title: "Full stack AI products",
    description:
      "From idea to production: web app, API, database and the AI features inside it, in React, Python and Spring Boot.",
  },
];

export const CERTIFICATIONS = [
  "GenAIoT National Program — Agentic AI Track",
  "Meta Developer Certificates (Front-End & Back-End)",
  "IBM — Containers with Docker, Kubernetes & OpenShift",
  "PSM I",
  "Google Data Analytics",
];

export const LANGUAGES = [
  { name: "Arabic", level: "Native" },
  { name: "French", level: "Fluent" },
  { name: "English", level: "Intermediate" },
];
