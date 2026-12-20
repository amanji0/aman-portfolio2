"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { EXPERIENCES, PROFILE, PROJECTS } from "@/data/portfolio";

interface LogEntry {
  id: number;
  command?: string;
  lines: { text: string; tone?: "muted" | "accent" | "green" | "orange"; href?: string }[];
}

interface InteractiveTerminalProps {
  open: boolean;
  onClose: () => void;
  onToggleTheme: () => void;
}

const INITIAL_LOGS: LogEntry[] = [
  {
    id: 1,
    command: "whoami",
    lines: [
      {
        text: `${PROFILE.name} — Final-year B.Tech CS & AI (2023–2027), Co-founder @ lotusfields.in`,
        tone: "accent",
      },
      { text: "Type 'help' to see available commands. Press Esc to close.", tone: "muted" },
    ],
  },
];

export function InteractiveTerminal({
  open,
  onClose,
  onToggleTheme,
}: InteractiveTerminalProps) {
  const router = useRouter();
  const [logs, setLogs] = useState<LogEntry[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>(["whoami"]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function runCommand(raw: string) {
    const cmd = raw.trim();
    if (!cmd) return;

    const lower = cmd.toLowerCase();
    const id = Date.now() + Math.random();
    setHistory((prev) => [cmd, ...prev.slice(0, 24)]);
    setHistIdx(-1);

    if (lower === "clear" || lower === "cls") {
      setLogs([]);
      return;
    }

    if (lower === "help" || lower === "?") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [
            { text: "whoami          — quick bio & current status", tone: "accent" },
            { text: "projects        — list all shipped & active projects", tone: "accent" },
            { text: "open <slug>     — jump to project page (e.g. open usepdf)", tone: "accent" },
            { text: "experience      — show roles & B.Tech (2023–2027)", tone: "accent" },
            { text: "stack           — core languages, AI/ML & tools", tone: "accent" },
            { text: "socials         — GitHub, LinkedIn, LotusFields, Email", tone: "accent" },
            { text: "theme           — toggle dark / light mode", tone: "accent" },
            { text: "clear           — clear terminal output", tone: "muted" },
          ],
        },
      ]);
      return;
    }

    if (lower === "whoami") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [
            { text: `${PROFILE.name} (@${PROFILE.handle})`, tone: "green" },
            { text: "B.Tech CS & AI (2023–2027) · Co-founder @ lotusfields.in" },
            { text: "Building UsePDF, DocTalk, FactMatch, and full-stack tools." },
          ],
        },
      ]);
      return;
    }

    if (lower === "projects" || lower === "ls" || lower === "ls projects") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: PROJECTS.map((p) => ({
            text: `[${p.statusLabel.padEnd(8)}] ${p.slug.padEnd(23)} — ${p.tagline}`,
            tone: p.status === "building" ? "orange" : "green",
            href: `/projects/${p.slug}`,
          })),
        },
      ]);
      return;
    }

    if (lower.startsWith("open ")) {
      const target = lower.replace("open ", "").trim();
      const match = PROJECTS.find(
        (p) => p.slug === target || p.name.toLowerCase() === target
      );
      if (match) {
        setLogs((prev) => [
          ...prev,
          {
            id,
            command: cmd,
            lines: [{ text: `Opening /projects/${match.slug}...`, tone: "green" }],
          },
        ]);
        setTimeout(() => {
          router.push(`/projects/${match.slug}`);
          onClose();
        }, 250);
      } else {
        setLogs((prev) => [
          ...prev,
          {
            id,
            command: cmd,
            lines: [
              {
                text: `Project '${target}' not found. Run 'projects' to see slugs.`,
                tone: "orange",
              },
            ],
          },
        ]);
      }
      return;
    }

    if (lower === "experience" || lower === "exp") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: EXPERIENCES.map((e) => ({
            text: `• ${e.title} @ ${e.org} (${e.period})`,
            tone: e.current ? "green" : "accent",
          })),
        },
      ]);
      return;
    }

    if (lower === "stack" || lower === "skills") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [
            { text: "Languages : Python, TypeScript, JavaScript, PHP", tone: "accent" },
            { text: "AI / ML   : LangChain, FAISS, RAG, TensorFlow, Ollama", tone: "green" },
            { text: "Web / DB  : React, Next.js, FastAPI, Flask, Laravel, MySQL", tone: "accent" },
            { text: "Infra     : Docker, Git, GitHub, Vercel, Linux", tone: "muted" },
          ],
        },
      ]);
      return;
    }

    if (lower === "socials" || lower === "contact") {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [
            { text: `Email     : ${PROFILE.email}`, tone: "accent", href: `mailto:${PROFILE.email}` },
            { text: `GitHub    : ${PROFILE.github}`, tone: "accent", href: PROFILE.github },
            { text: `LinkedIn  : ${PROFILE.linkedin}`, tone: "accent", href: PROFILE.linkedin },
            { text: `Website   : ${PROFILE.website}`, tone: "green", href: PROFILE.website },
          ],
        },
      ]);
      return;
    }

    if (lower === "theme") {
      onToggleTheme();
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [{ text: "Switched color theme.", tone: "green" }],
        },
      ]);
      return;
    }

    if (lower === "sudo" || lower.startsWith("sudo ")) {
      setLogs((prev) => [
        ...prev,
        {
          id,
          command: cmd,
          lines: [{ text: "Nice try — you already have read-only fun access :)", tone: "orange" }],
        },
      ]);
      return;
    }

    setLogs((prev) => [
      ...prev,
      {
        id,
        command: cmd,
        lines: [
          {
            text: `zsh: command not found: ${cmd}. Try 'help'.`,
            tone: "orange",
          },
        ],
      },
    ]);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(histIdx + 1, history.length - 1);
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (histIdx > 0) {
        const nextIdx = histIdx - 1;
        setHistIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistIdx(-1);
        setInput("");
      }
    }
  }

  if (!open) return null;

  return (
    <div className="cmdk-root" role="dialog" aria-modal="true" aria-label="Interactive terminal">
      <div className="cmdk-backdrop" onClick={onClose} />
      <div className="term-modal">
        <div className="term-head">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-xs text-(--fg-muted)">
              <TerminalIcon size={12} aria-hidden="true" />
              aman@portfolio — zsh
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="icon-btn"
            aria-label="Close terminal"
          >
            <X size={14} />
          </button>
        </div>

        <div ref={scrollRef} className="term-body font-mono">
          {logs.map((entry) => (
            <div key={entry.id} className="mb-3">
              {entry.command && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-(--orange)">❯</span>
                  <span className="text-(--fg)">{entry.command}</span>
                </div>
              )}
              <div className="mt-1 space-y-0.5 pl-4 text-xs leading-relaxed">
                {entry.lines.map((line, i) => {
                  const color =
                    line.tone === "green"
                      ? "text-(--green)"
                      : line.tone === "orange"
                        ? "text-(--orange)"
                        : line.tone === "muted"
                          ? "text-(--fg-muted)"
                          : "text-(--fg-secondary)";
                  if (line.href) {
                    const isExternal = line.href.startsWith("http") || line.href.startsWith("mailto:");
                    return (
                      <div key={i}>
                        <a
                          href={line.href}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          onClick={!isExternal ? onClose : undefined}
                          className={`${color} hover:underline underline-offset-2`}
                        >
                          {line.text}
                        </a>
                      </div>
                    );
                  }
                  return (
                    <div key={i} className={`${color} whitespace-pre-wrap`}>
                      {line.text}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="term-input-row font-mono">
          <span className="text-(--orange) text-xs">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type 'help', 'projects', 'stack', 'open usepdf'..."
            aria-label="Terminal command input"
            autoComplete="off"
            spellCheck={false}
          />
          <div className="hidden sm:flex items-center gap-1">
            {["help", "projects", "stack"].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => runCommand(q)}
                className="rounded border border-(--line-strong) px-1.5 py-0.5 text-[10px] text-(--fg-muted) hover:text-(--fg) hover:bg-(--accent-05) cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
