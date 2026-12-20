import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Github } from "lucide-react";
import { ProjectPlayground } from "@/components/ProjectPlayground";
import { ProjectStagePreview } from "@/components/ProjectStagePreview";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: `Not found — ${PROFILE.name}` };
  return {
    title: `${project.name} — ${PROFILE.name}`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <section className="portfolio-section">
      <div className="section-frame">
        <div className="section-content">
          <Link href="/projects" className="back-link">
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>All projects</span>
          </Link>

          <div className="pd-head">
            <h1 className="page-title">{project.name}</h1>
            <span className="pcard-pill" data-status={project.status}>
              {project.statusLabel}
            </span>
          </div>

          <p className="pd-meta">
            {project.year} · {project.role}
          </p>

          <p className="page-lede">{project.tagline}</p>

          <div className="pd-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-btn"
                data-primary="true"
              >
                <span>Open live app</span>
                <ExternalLink size={14} strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pd-btn"
              >
                <Github size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>View source</span>
              </a>
            )}
          </div>

          <div className="pd-shot">
            <div className="overflow-hidden rounded-t-xl border border-b-0 border-(--line-strong) shadow-2xl">
              <div className="aspect-16/9 w-full">
                <ProjectStagePreview project={project} large />
              </div>
            </div>
          </div>

          <div className="mt-6">
            <ProjectPlayground slug={project.slug} />
          </div>

          <div className="prose-block mt-10">
            <h2>Overview</h2>
            <p className="text-(--fg-secondary) text-[1rem] leading-[1.75] max-w-[38rem]">
              {project.description}
            </p>
          </div>

          <div className="prose-block mt-10">
            <h2>Key Highlights</h2>
            <ul className="bullet-list">
              {project.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="prose-block mt-10">
            <h2>How it works</h2>
            <div className="steps">
              {project.architecture.map((step) => (
                <div key={step.step} className="step">
                  <span className="step-num">{step.step}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="prose-block mt-10">
            <h2>Built with</h2>
            <ul className="pd-stack">
              {project.stack.map((tech) => (
                <li key={tech.name}>
                  <img
                    src={`https://cdn.simpleicons.org/${tech.slug}/${tech.color}`}
                    alt=""
                    width={15}
                    height={15}
                    className={tech.darkInvert ? "invert-on-light" : undefined}
                  />
                  <span>{tech.name}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12">
            <Link href={`/projects/${nextProject.slug}`} className="pd-next group">
              <div>
                <span className="text-xs font-mono text-(--fg-muted)">Next project</span>
                <p className="mt-1 text-base font-semibold text-(--fg)">
                  {nextProject.name}
                </p>
                <p className="mt-0.5 text-sm text-(--fg-secondary)">
                  {nextProject.tagline}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-sm text-(--fg-muted) group-hover:text-(--fg)">
                <span>Read</span>
                <ArrowRight size={14} strokeWidth={1.75} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
