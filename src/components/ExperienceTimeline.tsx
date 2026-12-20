"use client";

import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import type { ExperienceItem } from "@/data/portfolio";
import { TechIcon } from "./TechIcon";

interface ExperienceTimelineProps {
  items: ExperienceItem[];
}

export function ExperienceTimeline({ items }: ExperienceTimelineProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [items[0]?.id ?? ""]: false,
  });

  function toggle(id: string) {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="exp-timeline">
      {items.map((exp) => {
        const isOpen = Boolean(openIds[exp.id]);
        return (
          <div
            key={exp.id}
            className={`disc exp-role ${exp.current ? "exp-role--current" : ""}`}
            data-open={isOpen ? "true" : undefined}
          >
            <button
              type="button"
              className="disc-trigger"
              aria-expanded={isOpen}
              aria-controls={`exp-panel-${exp.id}`}
              onClick={() => toggle(exp.id)}
            >
              <span className="disc-summary">
                <span className="exp-dot" aria-hidden="true" />
                <span className="exp-role-text">
                  <span className="exp-title">{exp.title}</span>
                  <span className="exp-meta">
                    <span>{exp.org}</span>
                    <i aria-hidden="true" />
                    <span>{exp.type}</span>
                    <i aria-hidden="true" className="exp-meta-sep" />
                    <span className="exp-period">{exp.period}</span>
                  </span>
                </span>
              </span>
              <ChevronDown
                size={16}
                strokeWidth={1.75}
                className="disc-chevron"
                aria-hidden="true"
              />
            </button>

            <div
              id={`exp-panel-${exp.id}`}
              className="disc-panel"
              aria-hidden={!isOpen}
            >
              <div className="disc-inner">
                <p className="exp-desc">{exp.summary}</p>
                {exp.bullets.length > 0 && (
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap items-center justify-between gap-3 exp-icons-wrap">
                  <ul className="pcard-icons" aria-label="Worked with">
                    {exp.stack.map((tech) => (
                      <li key={tech.name}>
                        <TechIcon item={tech} size="sm" />
                      </li>
                    ))}
                  </ul>
                  {exp.link && (
                    <a
                      href={exp.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      <span>Visit</span>
                      <ExternalLink size={12} strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
