"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";

interface ProjectsFilterGridProps {
  projects: ProjectItem[];
}

type FilterKey = "all" | "ai" | "fullstack" | "tools";

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "AI / ML" },
  { key: "fullstack", label: "Full Stack" },
  { key: "tools", label: "Tools" },
];

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [active, setActive] = useState<FilterKey>("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  const counts: Record<FilterKey, number> = {
    all: projects.length,
    ai: projects.filter((p) => p.category === "ai").length,
    fullstack: projects.filter((p) => p.category === "fullstack").length,
    tools: projects.filter((p) => p.category === "tools").length,
  };

  useEffect(() => {
    const btn = btnRefs.current[active];
    if (btn) {
      setIndicator({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [active]);

  const visible =
    active === "all" ? projects : projects.filter((p) => p.category === active);

  return (
    <div>
      <div className="seg" role="tablist" aria-label="Filter projects" ref={containerRef}>
        {indicator && (
          <span
            className="seg-indicator"
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
            }}
            aria-hidden="true"
          />
        )}
        {FILTERS.map((f) => (
          <button
            key={f.key}
            ref={(el) => {
              btnRefs.current[f.key] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active === f.key}
            className="seg-item"
            onClick={() => setActive(f.key)}
          >
            <span>{f.label}</span>
            <span className="seg-count">{counts[f.key]}</span>
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visible.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            burstIndex={idx % 2 === 0 ? 1 : 2}
          />
        ))}
      </div>
    </div>
  );
}
