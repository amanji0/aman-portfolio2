import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectsFilterGrid } from "@/components/ProjectsFilterGrid";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects — ${PROFILE.name}`,
  description:
    "AI-powered developer tools, RAG pipelines, browser extensions, and full-stack platforms built by Aman Ji.",
};

export default function ProjectsPage() {
  return (
    <section className="portfolio-section">
      <div className="section-frame">
        <div className="section-content">
          <Link href="/" className="back-link mb-6">
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>Home</span>
          </Link>

          <h1 className="page-title">Projects</h1>
          <p className="page-lede">
            AI tools, RAG systems, and full-stack products I build to solve practical problems and
            explore how things work underneath.
          </p>

          <div className="mt-8">
            <ProjectsFilterGrid projects={PROJECTS} />
          </div>
        </div>
      </div>
    </section>
  );
}
