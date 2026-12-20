"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  ExternalLink,
  FolderGit2,
  Home,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/portfolio";

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: "home" | "projects" | "project" | "copy" | "theme" | "external" | "terminal" | "sparkles";
  action: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenTerminal?: () => void;
}

export function CommandPalette({
  open,
  onClose,
  isDark,
  onToggleTheme,
  onOpenTerminal,
}: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedMsg, setCopiedMsg] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "nav-home",
        group: "Pages",
        label: "Home",
        hint: "/",
        icon: "home",
        action: () => {
          router.push("/");
          onClose();
        },
      },
      {
        id: "nav-projects",
        group: "Pages",
        label: "All Projects",
        hint: "/projects",
        icon: "projects",
        action: () => {
          router.push("/projects");
          onClose();
        },
      },
      {
        id: "sec-contributions",
        group: "Sections",
        label: "Contributions",
        hint: "#contributions",
        icon: "home",
        action: () => {
          router.push("/#contributions");
          onClose();
        },
      },
      {
        id: "sec-experience",
        group: "Sections",
        label: "Experience",
        hint: "#experience",
        icon: "home",
        action: () => {
          router.push("/#experience");
          onClose();
        },
      },
      {
        id: "sec-opensource",
        group: "Sections",
        label: "Open Source",
        hint: "#open-source",
        icon: "home",
        action: () => {
          router.push("/#open-source");
          onClose();
        },
      },
      {
        id: "sec-skills",
        group: "Sections",
        label: "Tech Stack",
        hint: "#skills",
        icon: "home",
        action: () => {
          router.push("/#skills");
          onClose();
        },
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.slug}`,
        group: "Projects",
        label: p.name,
        hint: p.statusLabel,
        keywords: `${p.tagline} ${p.stack.map((s) => s.name).join(" ")}`,
        icon: "project" as const,
        action: () => {
          router.push(`/projects/${p.slug}`);
          onClose();
        },
      })),
      {
        id: "act-terminal",
        group: "Actions",
        label: "Open interactive terminal",
        hint: "whoami · stack · projects",
        keywords: "terminal shell zsh whoami stack clear",
        icon: "terminal",
        action: () => {
          onOpenTerminal?.();
        },
      },
      {
        id: "act-random-project",
        group: "Actions",
        label: "Surprise me — random project",
        hint: "Random",
        keywords: "random surprise easter egg",
        icon: "sparkles",
        action: () => {
          const pick = PROJECTS[Math.floor(Math.random() * PROJECTS.length)];
          router.push(`/projects/${pick.slug}`);
          onClose();
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: isDark ? "Switch to light theme" : "Switch to dark theme",
        hint: "Theme",
        icon: "theme",
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: "act-copy-email",
        group: "Actions",
        label: `Copy email (${PROFILE.email})`,
        hint: copiedMsg ? "Copied!" : "Copy",
        icon: "copy",
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email);
          setCopiedMsg(true);
          setTimeout(() => {
            setCopiedMsg(false);
            onClose();
          }, 500);
        },
      },
      {
        id: "ext-github",
        group: "Links",
        label: "GitHub (@amanji0)",
        hint: "External",
        icon: "external",
        action: () => {
          window.open(PROFILE.github, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-linkedin",
        group: "Links",
        label: "LinkedIn",
        hint: "External",
        icon: "external",
        action: () => {
          window.open(PROFILE.linkedin, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
      {
        id: "ext-lotusfields",
        group: "Links",
        label: "LotusFields (lotusfields.in)",
        hint: "External",
        icon: "external",
        action: () => {
          window.open(PROFILE.website, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ],
    [router, onClose, isDark, onToggleTheme, copiedMsg]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.keywords && item.keywords.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query, open]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, filtered, selectedIdx, onClose]);

  if (!open) return null;

  const grouped: { group: string; items: { item: CommandItem; flatIndex: number }[] }[] = [];
  filtered.forEach((item, flatIndex) => {
    const existing = grouped.find((g) => g.group === item.group);
    if (existing) {
      existing.items.push({ item, flatIndex });
    } else {
      grouped.push({ group: item.group, items: [{ item, flatIndex }] });
    }
  });

  function renderIcon(kind: CommandItem["icon"]) {
    switch (kind) {
      case "home":
        return <Home size={14} strokeWidth={1.75} />;
      case "projects":
      case "project":
        return <FolderGit2 size={14} strokeWidth={1.75} />;
      case "copy":
        return <Copy size={14} strokeWidth={1.75} />;
      case "theme":
        return isDark ? <Sun size={14} strokeWidth={1.75} /> : <Moon size={14} strokeWidth={1.75} />;
      case "external":
        return <ExternalLink size={14} strokeWidth={1.75} />;
      case "terminal":
        return <Terminal size={14} strokeWidth={1.75} />;
      case "sparkles":
        return <Sparkles size={14} strokeWidth={1.75} />;
    }
  }

  return (
    <div className="cmdk-root" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="cmdk-backdrop" onClick={onClose} />
      <div className="cmdk">
        <div className="cmdk-input">
          <Search size={15} strokeWidth={1.75} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, sections, or actions..."
            aria-label="Search commands"
          />
          <kbd>Esc</kbd>
        </div>

        <div className="cmdk-list" role="listbox">
          {grouped.length === 0 ? (
            <p className="cmdk-empty">No matching results for &ldquo;{query}&rdquo;.</p>
          ) : (
            grouped.map((grp) => (
              <div key={grp.group}>
                <div className="cmdk-group">{grp.group}</div>
                {grp.items.map(({ item, flatIndex }) => (
                  <button
                    key={item.id}
                    type="button"
                    role="option"
                    aria-selected={flatIndex === selectedIdx}
                    className="cmdk-item"
                    onMouseEnter={() => setSelectedIdx(flatIndex)}
                    onClick={item.action}
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      <span className="text-(--fg-muted)">{renderIcon(item.icon)}</span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span className="cmdk-hint">
                        <span>{item.hint}</span>
                        <ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>

        <div className="cmdk-foot">
          <span className="inline-flex items-center gap-1.5">
            <kbd>↑</kbd>
            <kbd>↓</kbd>
            <span>navigate</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <kbd>↵</kbd>
            <span>select</span>
          </span>
        </div>
      </div>
    </div>
  );
}
