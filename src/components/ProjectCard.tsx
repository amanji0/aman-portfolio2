"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectStagePreview } from "./ProjectStagePreview";
import { TechIcon } from "./TechIcon";

interface ProjectCardProps {
  project: ProjectItem;
  burstIndex?: 1 | 2;
}

export function ProjectCard({ project, burstIndex = 1 }: ProjectCardProps) {
  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <article className="pcard" onMouseMove={handleMouseMove}>
      <span className="pcard-corner pcard-corner-tl" aria-hidden="true" />
      <span className="pcard-corner pcard-corner-tr" aria-hidden="true" />
      <span className="pcard-corner pcard-corner-bl" aria-hidden="true" />
      <span className="pcard-corner pcard-corner-br" aria-hidden="true" />

      <div className="pcard-media">
        <div className="pcard-stage" aria-hidden="true">
          <span
            className="pcard-burst"
            style={{
              background:
                burstIndex === 1
                  ? "radial-gradient(circle at 30% 20%, rgba(129,168,255,0.22), transparent 65%)"
                  : "radial-gradient(circle at 70% 20%, rgba(245,78,0,0.22), transparent 65%)",
            }}
          />
          <div className="pcard-shot">
            <ProjectStagePreview project={project} />
          </div>
        </div>
      </div>

      <div className="pcard-body">
        <div className="pcard-title">
          <h3>
            <Link className="pcard-link" href={`/projects/${project.slug}`}>
              {project.name}
            </Link>
          </h3>
          <div className="pcard-actions">
            <span className="pcard-pill" data-status={project.status}>
              {project.statusLabel}
            </span>

            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className={project.stars ? "icon-btn pcard-gh" : "icon-btn"}
                aria-label={`${project.name} on GitHub`}
                title="View source on GitHub"
              >
                <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                {project.stars ? (
                  <span className="inline-flex items-center gap-0.5 text-xs">
                    {project.stars}
                  </span>
                ) : null}
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn"
                aria-label={`${project.name} live demo`}
                title="Open live deployment"
              >
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}

            <span className="icon-btn pcard-arrow" aria-hidden="true">
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </span>
          </div>
        </div>

        <p className="pcard-desc">{project.description}</p>

        <div className="pcard-icons-wrap">
          <ul className="pcard-icons" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <li key={tech.name}>
                <TechIcon item={tech} size="sm" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
