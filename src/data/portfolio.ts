import type { OpenSourceLogoKey } from "@/components/OpenSourceLogo";

export interface TechIconItem {
  name: string;
  slug: string;
  color: string;
  darkInvert?: boolean;
}

export interface ProjectItem {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  status: "building" | "live" | "shipped";
  statusLabel: string;
  category: "ai" | "fullstack" | "tools";
  featured?: boolean;
  stars?: number;
  forks?: number;
  github?: string;
  liveUrl?: string;
  year: string;
  role: string;
  stack: TechIconItem[];
  highlights: string[];
  architecture: { step: string; title: string; detail: string }[];
  theme: {
    gradient: string;
    accent: string;
    badge: string;
    headline: string;
    subline: string;
    metrics: { label: string; value: string }[];
  };
}

export interface ExperienceItem {
  id: string;
  title: string;
  org: string;
  type: string;
  period: string;
  current?: boolean;
  summary: string;
  bullets: string[];
  stack: TechIconItem[];
  link?: string;
}

export interface OpenSourceTile {
  name: string;
  repo: string;
  meta: string;
  url: string;
  logoKey: OpenSourceLogoKey;
}

export interface OpenSourceActivity {
  title: string;
  repo: string;
  ref: string;
  url: string;
  logoKey: OpenSourceLogoKey;
  state: "merged" | "open" | "shipped";
}

export const TECH_ICONS: Record<string, TechIconItem> = {
  python: { name: "Python", slug: "python", color: "3776AB" },
  typescript: { name: "TypeScript", slug: "typescript", color: "3178C6" },
  javascript: { name: "JavaScript", slug: "javascript", color: "F7DF1E" },
  react: { name: "React", slug: "react", color: "61DAFB" },
  nextjs: { name: "Next.js", slug: "nextdotjs", color: "ffffff", darkInvert: true },
  tailwind: { name: "Tailwind CSS", slug: "tailwindcss", color: "06B6D4" },
  fastapi: { name: "FastAPI", slug: "fastapi", color: "009688" },
  flask: { name: "Flask", slug: "flask", color: "ffffff", darkInvert: true },
  streamlit: { name: "Streamlit", slug: "streamlit", color: "FF4B4B" },
  langchain: { name: "LangChain", slug: "langchain", color: "1C3C3C", darkInvert: true },
  tensorflow: { name: "TensorFlow", slug: "tensorflow", color: "FF6F00" },
  ollama: { name: "Ollama", slug: "ollama", color: "ffffff", darkInvert: true },
  php: { name: "PHP", slug: "php", color: "777BB4" },
  laravel: { name: "Laravel", slug: "laravel", color: "FF2D20" },
  nodejs: { name: "Node.js", slug: "nodedotjs", color: "5FA04E" },
  html5: { name: "HTML5", slug: "html5", color: "E34F26" },
  css3: { name: "CSS3", slug: "css", color: "663399" },
  bootstrap: { name: "Bootstrap", slug: "bootstrap", color: "7952B3" },
  mysql: { name: "MySQL", slug: "mysql", color: "4479A1" },
  postgresql: { name: "PostgreSQL", slug: "postgresql", color: "4169E1" },
  docker: { name: "Docker", slug: "docker", color: "2496ED" },
  git: { name: "Git", slug: "git", color: "F05032" },
  github: { name: "GitHub", slug: "github", color: "ffffff", darkInvert: true },
  vercel: { name: "Vercel", slug: "vercel", color: "ffffff", darkInvert: true },
  linux: { name: "Linux", slug: "linux", color: "FCC624" },
  chrome: { name: "Extensions", slug: "googlechrome", color: "4285F4" },
};

export const PROFILE = {
  name: "Aman Ji",
  handle: "amanji0",
  avatar: "/images/avatar-sketch.png",
  email: "jiaman353@gmail.com",
  github: "https://github.com/amanji0",
  linkedin: "https://www.linkedin.com/in/aman-ji-56bb98352/",
  website: "https://lotusfields.in",
  previousPortfolio: "https://amanji0.github.io/aman-portfolio/",
  roles: [
    "Full Stack Developer",
    "AI & RAG Engineer",
    "Co-founder @ LotusFields",
    "Backend Systems Builder",
    "CS & AI Student",
  ],
  quote: "Crafting digital experiences, one line of code at a time.",
  repoCount: 21,
  visitorBase: 0,
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "usepdf",
    name: "UsePDF",
    tagline: "Self-hosted, open-source PDF toolkit running locally via Docker.",
    description:
      "A privacy-first alternative to cloud PDF tools — merge, split, compress, convert, and secure PDFs on your own hardware.",
    status: "building",
    statusLabel: "Building",
    category: "tools",
    featured: true,
    stars: 0,
    github: "https://github.com/amanji0/usepdf",
    liveUrl: "https://usepdf-hazel.vercel.app",
    year: "2026",
    role: "Creator & Systems",
    stack: [
      TECH_ICONS.python,
      TECH_ICONS.docker,
      TECH_ICONS.fastapi,
      TECH_ICONS.vercel,
    ],
    highlights: [
      "Zero third-party document exposure — files stay on local hardware inside a reproducible Docker container.",
      "Organize workflows: merge multiple PDFs, split page ranges, and rotate pages cleanly.",
      "Format conversion & security: PDF to/from JPG, DOCX, PPTX, XLSX, compression, and password encryption/unlocking.",
    ],
    architecture: [
      {
        step: "01",
        title: "Local-First Processing",
        detail:
          "Runs document pipelines locally via Python and Docker so sensitive contracts or personal records never leave your machine.",
      },
      {
        step: "02",
        title: "Document Optimization",
        detail:
          "Compresses heavy multi-page PDFs into web-ready file sizes while preserving legible vector text and layout.",
      },
      {
        step: "03",
        title: "Multi-Format Conversion",
        detail:
          "Handles bidirectional conversion across images, Word (.docx), PowerPoint (.pptx), Excel (.xlsx), and Apple Pages.",
      },
      {
        step: "04",
        title: "Encryption & Unlocking",
        detail:
          "Supports adding password protection or decrypting authorized PDFs through a unified interface.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #f54e00 0%, #d93800 55%, #8f1f00 100%)",
      accent: "#ffb18e",
      badge: "Self-hosted · Docker",
      headline: "Every PDF tool, running locally.",
      subline: "Merge, compress, convert, and encrypt documents without third-party uploads.",
      metrics: [
        { label: "Privacy", value: "100% Local" },
        { label: "Runtime", value: "Docker" },
        { label: "Formats", value: "PDF · Office" },
      ],
    },
  },
  {
    slug: "doctalk",
    name: "DocTalk",
    tagline: "Chat with PDFs, DOCX, and TXT files using local or cloud RAG.",
    description:
      "RAG document QA pipeline built with LangChain, FAISS vector store, and Streamlit — featuring chunk citations and memory.",
    status: "shipped",
    statusLabel: "Shipped",
    category: "ai",
    featured: true,
    stars: 0,
    github: "https://github.com/amanji0/doctalk",
    liveUrl: "https://doctalk0.streamlit.app",
    year: "2026",
    role: "Creator",
    stack: [
      TECH_ICONS.python,
      TECH_ICONS.langchain,
      TECH_ICONS.streamlit,
      TECH_ICONS.ollama,
    ],
    highlights: [
      "Parses PDF, DOCX, and plain-text documents into semantic chunks indexed locally with FAISS.",
      "Supports both privacy-preserving local LLMs via Ollama and hosted OpenAI models.",
      "Maintains multi-turn conversational memory and attaches page/chunk source citations to every answer.",
    ],
    architecture: [
      {
        step: "01",
        title: "Document Ingestion",
        detail:
          "Extracts and normalizes text across PDF, DOCX, and TXT uploads with page metadata preserved.",
      },
      {
        step: "02",
        title: "FAISS Vector Indexing",
        detail:
          "Embeds overlapping document chunks into a local FAISS index for low-latency semantic similarity search.",
      },
      {
        step: "03",
        title: "Conversational Retrieval",
        detail:
          "Pairs LangChain retrieval chains with chat history so follow-up questions resolve context accurately.",
      },
      {
        step: "04",
        title: "Grounded Citations",
        detail:
          "Surfaces exact retrieved excerpts and source references alongside generated responses in Streamlit.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #0d9488 0%, #0f766e 55%, #115e59 100%)",
      accent: "#5eead4",
      badge: "LangChain · FAISS · Ollama",
      headline: "Ask your documents anything.",
      subline: "Local vector indexing, multi-turn memory, and verifiable source citations.",
      metrics: [
        { label: "Vector DB", value: "FAISS" },
        { label: "Inference", value: "Local / Cloud" },
        { label: "UI", value: "Streamlit" },
      ],
    },
  },
  {
    slug: "factchecker",
    name: "FactMatch",
    tagline: "Fast, async RAG fact-verification engine powered by live web search.",
    description:
      "Extracts factual claims from pasted text, searches live sources concurrently via Tavily, and evaluates supporting vs. contradicting evidence.",
    status: "shipped",
    statusLabel: "Shipped",
    category: "ai",
    stars: 0,
    github: "https://github.com/amanji0/factchecker",
    liveUrl: "https://factmatch-zeta.vercel.app",
    year: "2026",
    role: "Creator",
    stack: [
      TECH_ICONS.python,
      TECH_ICONS.fastapi,
      TECH_ICONS.html5,
      TECH_ICONS.vercel,
    ],
    highlights: [
      "Decomposes long-form text into atomic factual claims and verifies them concurrently for fast turnaround.",
      "Queries real-time web sources via Tavily instead of relying on stale static LLM training data.",
      "Groups retrieved citations into matching and contradicting evidence with clear verdict summaries and mock-test mode.",
    ],
    architecture: [
      {
        step: "01",
        title: "Claim Decomposition",
        detail:
          "Extracts checkable factual assertions from arbitrary pasted paragraphs or articles.",
      },
      {
        step: "02",
        title: "Concurrent Live Retrieval",
        detail:
          "Dispatches async search queries via Tavily across claims in parallel to keep latency low.",
      },
      {
        step: "03",
        title: "Evidence Synthesis",
        detail:
          "Compares retrieved snippets against each claim, separating corroborating and contradicting sources.",
      },
      {
        step: "04",
        title: "Cost-Free Mock Mode",
        detail:
          "Includes a deterministic mock pipeline for local UI testing without burning external API credits.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #0891b2 0%, #0e7490 55%, #164e63 100%)",
      accent: "#67e8f9",
      badge: "Async RAG · Tavily",
      headline: "Verify claims against live sources.",
      subline: "Concurrent claim extraction, real-time evidence search, and clear verdicts.",
      metrics: [
        { label: "Execution", value: "Async" },
        { label: "Grounding", value: "Tavily Live" },
        { label: "Backend", value: "FastAPI" },
      ],
    },
  },
  {
    slug: "clearflow",
    name: "ClearFlow",
    tagline: "Modern ERP & CRM portal for wholesale and distribution teams.",
    description:
      "Role-based enterprise operations portal featuring 4 access roles, animated analytics, customer tracking, and challan workflows.",
    status: "shipped",
    statusLabel: "Shipped",
    category: "fullstack",
    stars: 0,
    github: "https://github.com/amanji0/ClearFlow",
    liveUrl: "https://clear-flow-omega.vercel.app",
    year: "2026",
    role: "Creator & Frontend",
    stack: [
      TECH_ICONS.javascript,
      TECH_ICONS.react,
      TECH_ICONS.tailwind,
      TECH_ICONS.vercel,
    ],
    highlights: [
      "Role-based access control across 4 operational personas: Admin, Sales, Warehouse, and Accounts.",
      "Real-time animated KPI counters tracking revenue, active customers, and dispatch challans.",
      "Clean, functional light-first operational UI with quick demo role switching and full signup validation.",
    ],
    architecture: [
      {
        step: "01",
        title: "Role-Based Views",
        detail:
          "Tailors navigation, permissions, and operational tables across Admin, Sales, Warehouse, and Accounts.",
      },
      {
        step: "02",
        title: "Distribution Workflows",
        detail:
          "Models wholesale order-to-challan tracking and customer account visibility in one portal.",
      },
      {
        step: "03",
        title: "Live KPI Telemetry",
        detail:
          "Presents revenue, pending dispatches, and account balances with responsive animated metrics.",
      },
      {
        step: "04",
        title: "Frictionless Demo Flow",
        detail:
          "Includes one-click role switching so stakeholders can inspect every department's dashboard immediately.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #4f46e5 0%, #4338ca 55%, #312e81 100%)",
      accent: "#a5b4fc",
      badge: "ERP · CRM · RBAC",
      headline: "Wholesale operations, unified.",
      subline: "Four-role RBAC portal for sales, warehouse dispatch, accounts, and analytics.",
      metrics: [
        { label: "Roles", value: "4 RBAC" },
        { label: "Domain", value: "ERP / CRM" },
        { label: "Deploy", value: "Vercel" },
      ],
    },
  },
  {
    slug: "smart-farmer-assistant",
    name: "Smart Farmer Assistant",
    tagline: "AI crop advisory, disease detection, and farm management platform.",
    description:
      "Graduation project combining TensorFlow plant disease detection, crop recommendations, B2B trading, and dual-role farm dashboards.",
    status: "shipped",
    statusLabel: "Shipped",
    category: "ai",
    stars: 1,
    github: "https://github.com/amanji0/Smart-Farmer-Assistant",
    liveUrl: "https://smart-crop-disease-detection-system.vercel.app",
    year: "2025–26",
    role: "Graduation Project",
    stack: [
      TECH_ICONS.python,
      TECH_ICONS.react,
      TECH_ICONS.fastapi,
      TECH_ICONS.tensorflow,
      TECH_ICONS.laravel,
      TECH_ICONS.mysql,
    ],
    highlights: [
      "TensorFlow-powered plant leaf disease detection paired with actionable treatment and crop recommendations.",
      "Dual-role farmer & admin workflows covering crops, livestock, agroforestry, weather, equipment, and silos.",
      "Includes direct B2B agricultural trading and government scheme guidance for social impact.",
    ],
    architecture: [
      {
        step: "01",
        title: "Vision Disease Model",
        detail:
          "Uses TensorFlow image classification via FastAPI to diagnose plant leaf diseases from uploaded photos.",
      },
      {
        step: "02",
        title: "Farm Operations Hub",
        detail:
          "Tracks crops, livestock, equipment, weather signals, and silo inventory inside farmer-friendly dashboards.",
      },
      {
        step: "03",
        title: "Admin Approval & Governance",
        detail:
          "Supports verified farmer onboarding, B2B marketplace listings, and agricultural scheme discovery.",
      },
      {
        step: "04",
        title: "Cross-Stack Integration",
        detail:
          "Connects React frontend experiences with Python AI inference services and relational farm data.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #16a34a 0%, #15803d 55%, #14532d 100%)",
      accent: "#86efac",
      badge: "TensorFlow · FastAPI · React",
      headline: "AI agritech for real-world farms.",
      subline: "Plant disease diagnosis, crop planning, B2B trading, and silo management.",
      metrics: [
        { label: "ML Engine", value: "TensorFlow" },
        { label: "API", value: "FastAPI" },
        { label: "Stars", value: "1 ★" },
      ],
    },
  },
  {
    slug: "claude-token-counter",
    name: "Claude Token Counter",
    tagline: "Glassmorphic browser extension for real-time Claude token & cache tracking.",
    description:
      "Displays live conversation token estimates, prompt cache countdowns, and 5-hour / 7-day usage bars right inside claude.ai.",
    status: "shipped",
    statusLabel: "Shipped",
    category: "tools",
    stars: 0,
    github: "https://github.com/amanji0/Claude-token-counter",
    year: "2026",
    role: "Creator",
    stack: [
      TECH_ICONS.javascript,
      TECH_ICONS.chrome,
      TECH_ICONS.html5,
      TECH_ICONS.css3,
    ],
    highlights: [
      "Tracks approximate conversation tokens in real time against the 200k context window.",
      "Includes a live prompt-cache timer showing when cached context expires.",
      "Surfaces session (5h) and weekly (7d) usage bars locally in the browser with zero external tracking.",
    ],
    architecture: [
      {
        step: "01",
        title: "DOM & Context Observation",
        detail:
          "Monitors active claude.ai threads locally to compute live token budgets without external servers.",
      },
      {
        step: "02",
        title: "Cache Window Timer",
        detail:
          "Counts down prompt-cache TTL after each turn so users know when continuation stays cost-efficient.",
      },
      {
        step: "03",
        title: "Native Usage Telemetry",
        detail:
          "Reads session and weekly quota endpoints in-browser to render clean progress bars and reset timers.",
      },
      {
        step: "04",
        title: "Glassmorphic Overlay",
        detail:
          "Adapts seamlessly to dark and light themes with lightweight, non-intrusive floating controls.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 55%, #4c1d95 100%)",
      accent: "#ddd6fe",
      badge: "Browser Extension",
      headline: "Live tokens & cache on claude.ai.",
      subline: "200k context meter, cache countdown, and 5h/7d usage bars — 100% local.",
      metrics: [
        { label: "Privacy", value: "Local Only" },
        { label: "Context", value: "200k Meter" },
        { label: "UI", value: "Glassmorphic" },
      ],
    },
  },
  {
    slug: "jain-automobiles",
    name: "Jain Automobiles",
    tagline: "Inventory and spare-parts management system for automotive operations.",
    description:
      "Tailored full-stack parts inventory, stock tracking, and supply-chain operations platform built for Jain Automobiles.",
    status: "building",
    statusLabel: "Building",
    category: "fullstack",
    stars: 0,
    github: "https://github.com/amanji0/jainautomobiles",
    year: "2026",
    role: "Lead Developer",
    stack: [
      TECH_ICONS.html5,
      TECH_ICONS.javascript,
      TECH_ICONS.php,
      TECH_ICONS.mysql,
    ],
    highlights: [
      "Streamlines daily parts lookup, stock-level monitoring, and supplier restocking workflows.",
      "Designed around real counter and warehouse bottlenecks in automotive spare-parts distribution.",
      "Reduces manual ledger errors with structured relational inventory tracking.",
    ],
    architecture: [
      {
        step: "01",
        title: "Parts Catalog Modeling",
        detail:
          "Structures SKUs, vehicle compatibility, and bin locations for fast counter lookup.",
      },
      {
        step: "02",
        title: "Stock Movement Tracking",
        detail:
          "Records inward purchases, sales deductions, and low-stock thresholds cleanly.",
      },
      {
        step: "03",
        title: "Operational Reliability",
        detail:
          "Built iteratively alongside real business workflows to replace error-prone manual tracking.",
      },
    ],
    theme: {
      gradient: "linear-gradient(135deg, #b45309 0%, #92400e 55%, #451a03 100%)",
      accent: "#fcd34d",
      badge: "Client Production System",
      headline: "Parts & inventory under control.",
      subline: "Real-world automotive stock, SKU lookup, and supply-chain workflow automation.",
      metrics: [
        { label: "Client", value: "Production" },
        { label: "Focus", value: "Inventory" },
        { label: "Status", value: "Active" },
      ],
    },
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "lotusfields",
    title: "Co-founder & Engineer",
    org: "LotusFields",
    type: "Startup",
    period: "Ongoing",
    current: true,
    link: "https://lotusfields.in",
    summary:
      "Co-founding lotusfields.in — building the digital storefront and brand for premium Bihar products.",
    bullets: [
      "Architecting and shipping the lotusfields.in web experience with custom editorial typography and responsive commerce UX.",
      "Bridging regional agricultural & artisanal products from Bihar directly to modern online buyers.",
    ],
    stack: [TECH_ICONS.html5, TECH_ICONS.css3, TECH_ICONS.javascript, TECH_ICONS.vercel],
  },
  {
    id: "jain-automobiles",
    title: "Full-Stack Developer",
    org: "Jain Automobiles",
    type: "Client Project",
    period: "Ongoing",
    current: true,
    link: "https://github.com/amanji0/jainautomobiles",
    summary:
      "Building a tailored inventory and parts management system to streamline stock tracking and operations.",
    bullets: [
      "Designing relational inventory workflows to handle spare-parts SKUs, stock counts, and supply-chain tracking.",
      "Collaborating directly with business operators to replace manual bookkeeping with fast searchable tooling.",
    ],
    stack: [TECH_ICONS.javascript, TECH_ICONS.php, TECH_ICONS.mysql, TECH_ICONS.html5],
  },
  {
    id: "cs-ai",
    title: "B.Tech CS & AI — Final Year",
    org: "Computer Science & AI",
    type: "Academic & Applied AI",
    period: "2023 – 2027",
    summary:
      "Specializing in RAG pipelines, NLP, full-stack systems, and applied ML — shipping Smart Farmer Assistant as a graduation project.",
    bullets: [
      "Built Smart Farmer Assistant integrating TensorFlow plant disease detection, FastAPI inference, and dual-role farm dashboards.",
      "Researched and shipped practical developer & document tools including DocTalk, FactMatch, UsePDF, and ClearFlow.",
    ],
    stack: [
      TECH_ICONS.python,
      TECH_ICONS.langchain,
      TECH_ICONS.tensorflow,
      TECH_ICONS.react,
      TECH_ICONS.fastapi,
    ],
  },
];

export const OPEN_SOURCE_TILES: OpenSourceTile[] = [
  {
    name: "openai-agents-python",
    repo: "openai/openai-agents-python",
    meta: "1 PR",
    url: "https://github.com/openai/openai-agents-python/pulls?q=is%3Apr+author%3Aamanji0",
    logoKey: "openai",
  },
  {
    name: "usepdf",
    repo: "amanji0/usepdf",
    meta: "Self-hosted",
    url: "https://github.com/amanji0/usepdf",
    logoKey: "usepdf",
  },
  {
    name: "doctalk",
    repo: "amanji0/doctalk",
    meta: "RAG · MIT",
    url: "https://github.com/amanji0/doctalk",
    logoKey: "doctalk",
  },
  {
    name: "Smart-Farmer-Assistant",
    repo: "amanji0/Smart-Farmer-Assistant",
    meta: "1 star",
    url: "https://github.com/amanji0/Smart-Farmer-Assistant",
    logoKey: "farmer",
  },
  {
    name: "Claude-token-counter",
    repo: "amanji0/Claude-token-counter",
    meta: "Extension",
    url: "https://github.com/amanji0/Claude-token-counter",
    logoKey: "claude-counter",
  },
  {
    name: "factchecker",
    repo: "amanji0/factchecker",
    meta: "Async RAG",
    url: "https://github.com/amanji0/factchecker",
    logoKey: "factchecker",
  },
];

export const OPEN_SOURCE_ACTIVITY: OpenSourceActivity[] = [
  {
    title: "feat(usage): add arithmetic operators (+, +=, -) and copy method",
    repo: "openai-agents-python",
    ref: "#3999",
    url: "https://github.com/openai/openai-agents-python/pull/3999",
    logoKey: "openai",
    state: "open",
  },
  {
    title: "UsePDF: Dockerized local PDF merge, split, compress & Office conversion",
    repo: "usepdf",
    ref: "v1.0",
    url: "https://github.com/amanji0/usepdf",
    logoKey: "usepdf",
    state: "shipped",
  },
  {
    title: "DocTalk: Local FAISS RAG QA with Ollama & OpenAI citation support",
    repo: "doctalk",
    ref: "MIT",
    url: "https://github.com/amanji0/doctalk",
    logoKey: "doctalk",
    state: "shipped",
  },
];

export const TECH_STACK_LIST: TechIconItem[] = [
  TECH_ICONS.python,
  TECH_ICONS.typescript,
  TECH_ICONS.javascript,
  TECH_ICONS.react,
  TECH_ICONS.nextjs,
  TECH_ICONS.tailwind,
  TECH_ICONS.fastapi,
  TECH_ICONS.flask,
  TECH_ICONS.streamlit,
  TECH_ICONS.langchain,
  TECH_ICONS.tensorflow,
  TECH_ICONS.ollama,
  TECH_ICONS.php,
  TECH_ICONS.laravel,
  TECH_ICONS.nodejs,
  TECH_ICONS.html5,
  TECH_ICONS.css3,
  TECH_ICONS.mysql,
  TECH_ICONS.postgresql,
  TECH_ICONS.docker,
  TECH_ICONS.git,
  TECH_ICONS.github,
  TECH_ICONS.vercel,
  TECH_ICONS.linux,
];
