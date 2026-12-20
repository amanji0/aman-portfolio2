"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CornerDownLeft, Sparkles } from "lucide-react";
import { EXPERIENCES, PROFILE, PROJECTS } from "@/data/portfolio";
import { playTick } from "@/lib/sound";

interface SourceLink {
  label: string;
  href: string;
  external?: boolean;
}

interface KnowledgeChunk {
  id: string;
  keywords: string[];
  answer: string;
  sources: SourceLink[];
}

const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "rag-ai",
    keywords: [
      "ai",
      "rag",
      "langchain",
      "faiss",
      "llm",
      "ollama",
      "nlp",
      "doctalk",
      "fact",
      "factmatch",
      "ml",
      "tensorflow",
    ],
    answer:
      "Aman specializes in applied AI and RAG architectures. He built DocTalk (LangChain + FAISS + Ollama/OpenAI document QA with page citations), FactMatch (async RAG claim verifier using live Tavily web search), and Smart Farmer Assistant (TensorFlow plant disease diagnosis via FastAPI).",
    sources: [
      { label: "DocTalk", href: "/projects/doctalk" },
      { label: "FactMatch", href: "/projects/factchecker" },
      { label: "Smart Farmer", href: "/projects/smart-farmer-assistant" },
    ],
  },
  {
    id: "lotusfields",
    keywords: ["lotus", "lotusfields", "startup", "cofounder", "co-founder", "bihar", "business", "storefront"],
    answer:
      "Aman is Co-founder & Engineer at lotusfields.in, building the brand and online storefront bringing premium agricultural and artisanal products from Bihar to modern online buyers.",
    sources: [
      { label: "lotusfields.in", href: PROFILE.website, external: true },
      { label: "Experience", href: "#experience" },
    ],
  },
  {
    id: "usepdf-tools",
    keywords: ["usepdf", "pdf", "docker", "privacy", "local", "extension", "claude", "token", "tools"],
    answer:
      "For developer and productivity tooling, Aman is building UsePDF — a free, Dockerized local-first alternative to cloud PDF tools (merge, split, compress, Word/Excel/PPT conversion, encryption) — and shipped Claude Token Counter, a glassmorphic browser extension for real-time token & cache tracking on claude.ai.",
    sources: [
      { label: "UsePDF", href: "/projects/usepdf" },
      { label: "Claude Token Counter", href: "/projects/claude-token-counter" },
    ],
  },
  {
    id: "fullstack-erp",
    keywords: ["fullstack", "full-stack", "clearflow", "erp", "crm", "jain", "automobiles", "php", "laravel", "react", "next", "mysql"],
    answer:
      "On the full-stack side, Aman built ClearFlow (a 4-role RBAC ERP & CRM portal for wholesale distribution) and is actively building a custom inventory & parts management system for Jain Automobiles to replace manual warehouse bookkeeping.",
    sources: [
      { label: "ClearFlow", href: "/projects/clearflow" },
      { label: "Jain Automobiles", href: "/projects/jain-automobiles" },
    ],
  },
  {
    id: "opensource",
    keywords: ["open", "source", "pr", "openai", "agents", "github", "contributions", "commits"],
    answer:
      "Aman actively contributes to open source — including PR #3999 on openai/openai-agents-python (adding arithmetic operators and copy() to Usage), with 333 GitHub contributions in 2026 across 21 public repositories.",
    sources: [
      { label: "openai-agents-python #3999", href: "https://github.com/openai/openai-agents-python/pull/3999", external: true },
      { label: "GitHub (@amanji0)", href: PROFILE.github, external: true },
    ],
  },
  {
    id: "hire-edu",
    keywords: ["hire", "available", "contact", "email", "internship", "job", "role", "btech", "education", "degree", "college", "2027"],
    answer:
      `Aman is in his final stretch of B.Tech in Computer Science & AI (2023–2027) and is open to collaborations, software engineering roles, and AI/full-stack product work. Reach him directly at ${PROFILE.email} or on LinkedIn.`,
    sources: [
      { label: "Email Aman", href: `mailto:${PROFILE.email}`, external: true },
      { label: "LinkedIn", href: PROFILE.linkedin, external: true },
      { label: "Experience", href: "#experience" },
    ],
  },
];

const PRESET_PROMPTS = [
  "What has Aman built with AI & RAG?",
  "Tell me about LotusFields",
  "Show his open source work",
  "Is he open to roles or collabs?",
];

function retrieveAnswer(query: string): KnowledgeChunk {
  const tokens = query
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  let bestChunk = KNOWLEDGE_BASE[0];
  let bestScore = -1;

  for (const chunk of KNOWLEDGE_BASE) {
    let score = 0;
    for (const token of tokens) {
      for (const kw of chunk.keywords) {
        if (kw === token) score += 3;
        else if (kw.includes(token) || token.includes(kw)) score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestChunk = chunk;
    }
  }

  if (bestScore <= 0) {
    return {
      id: "overview",
      keywords: [],
      answer: `Aman Ji is a B.Tech CS & AI student (2023–2027) and Co-founder @ lotusfields.in. Across ${PROJECTS.length} featured builds and ${EXPERIENCES.length} active tracks, his focus spans local-first developer tools (UsePDF), RAG systems (DocTalk, FactMatch), and full-stack operations software (ClearFlow, Jain Automobiles).`,
      sources: [
        { label: "All Projects", href: "/projects" },
        { label: "GitHub", href: PROFILE.github, external: true },
      ],
    };
  }

  return bestChunk;
}

export function AskAmanWidget() {
  const [query, setQuery] = useState("");
  const [activePrompt, setActivePrompt] = useState<string>(PRESET_PROMPTS[0]);
  const [streamedText, setStreamedText] = useState<string>("");
  const [sources, setSources] = useState<SourceLink[]>(KNOWLEDGE_BASE[0].sources);
  const [isStreaming, setIsStreaming] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function ask(question: string) {
    const trimmed = question.trim();
    if (!trimmed) return;

    playTick("pop");
    if (timerRef.current) clearInterval(timerRef.current);

    setActivePrompt(trimmed);
    const match = retrieveAnswer(trimmed);
    setSources(match.sources);
    setStreamedText("");
    setIsStreaming(true);

    const words = match.answer.split(" ");
    let idx = 0;
    timerRef.current = setInterval(() => {
      idx += 2;
      setStreamedText(words.slice(0, idx).join(" "));
      if (idx >= words.length) {
        if (timerRef.current) clearInterval(timerRef.current);
        setIsStreaming(false);
      }
    }, 24);
  }

  useEffect(() => {
    setStreamedText(KNOWLEDGE_BASE[0].answer);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  return (
    <div className="ask-card">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-5 w-5 items-center justify-center rounded-md bg-(--orange-10) text-(--orange)">
            <Sparkles size={12} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold text-(--fg)">Ask Aman&apos;s Portfolio</span>
          <span className="rounded-full border border-(--line-strong) px-2 py-0.5 font-mono text-[10px] text-(--fg-muted)">
            instant RAG
          </span>
        </div>
        <span className="font-mono text-[11px] text-(--fg-muted)">
          grounded in {PROJECTS.length} projects &amp; bio
        </span>
      </div>

      {/* Preset prompt pills */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {PRESET_PROMPTS.map((p) => {
          const isActive = activePrompt === p;
          return (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuery(p);
                ask(p);
              }}
              className={`rounded-full border px-2.5 py-1 text-xs transition cursor-pointer ${
                isActive
                  ? "border-(--fg-muted) bg-(--accent-10) text-(--fg)"
                  : "border-(--line) bg-(--bg) text-(--fg-muted) hover:border-(--border-hover) hover:text-(--fg)"
              }`}
            >
              {p}
            </button>
          );
        })}
      </div>

      {/* Custom input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          ask(query);
        }}
        className="mt-3 flex items-center gap-2 rounded-lg border border-(--line-strong) bg-(--bg) px-3 py-2 focus-within:border-(--border-hover)"
      >
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Ask anything — e.g. 'How does DocTalk work?' or 'What is his stack?'"
          aria-label="Ask a question about Aman Ji"
          className="min-w-0 flex-1 bg-transparent text-xs text-(--fg) outline-none placeholder:text-(--fg-muted)"
        />
        <button
          type="submit"
          className="inline-flex items-center gap-1 rounded-md bg-(--accent-10) px-2 py-1 text-[11px] font-medium text-(--fg-secondary) hover:bg-(--accent-25) hover:text-(--fg) cursor-pointer"
        >
          <span>Ask</span>
          <CornerDownLeft size={11} aria-hidden="true" />
        </button>
      </form>

      {/* Retrieved Answer + Citations */}
      <div className="mt-3 rounded-lg border border-(--line) bg-(--bg)/70 p-3">
        <p className="text-sm leading-relaxed text-(--fg-secondary)">
          {streamedText}
          {isStreaming && (
            <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse bg-(--orange) align-middle" />
          )}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-(--line) pt-2.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-(--fg-muted) mr-1">
            Sources
          </span>
          {sources.map((src) =>
            src.external ? (
              <a
                key={src.label}
                href={src.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-(--line-strong) bg-(--bg-card) px-2 py-0.5 text-[11px] text-(--fg-secondary) hover:border-(--border-hover) hover:text-(--fg)"
              >
                <span>{src.label}</span>
                <ArrowUpRight size={10} aria-hidden="true" />
              </a>
            ) : (
              <Link
                key={src.label}
                href={src.href}
                className="inline-flex items-center gap-1 rounded-md border border-(--line-strong) bg-(--bg-card) px-2 py-0.5 text-[11px] text-(--fg-secondary) hover:border-(--border-hover) hover:text-(--fg)"
              >
                <span>{src.label}</span>
                <ArrowUpRight size={10} aria-hidden="true" />
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  );
}
