import Link from "next/link";
import { ArrowRight, Github, Globe, Linkedin, Mail } from "lucide-react";
import { AskAmanWidget } from "@/components/AskAmanWidget";
import { ContactConstellationCard } from "@/components/ContactConstellationCard";
import { ContributionsHeatmap } from "@/components/ContributionsHeatmap";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { OpenSourceLogo } from "@/components/OpenSourceLogo";
import { PixelPet } from "@/components/PixelPet";
import { ProjectCard } from "@/components/ProjectCard";
import { QuoteVisitorCard } from "@/components/QuoteVisitorCard";
import { RoleRotator } from "@/components/RoleRotator";
import { SectionTicks } from "@/components/SectionTicks";
import { TechIcon } from "@/components/TechIcon";
import { TelemetryStrip } from "@/components/TelemetryStrip";
import {
  EXPERIENCES,
  OPEN_SOURCE_ACTIVITY,
  OPEN_SOURCE_TILES,
  PROFILE,
  PROJECTS,
  TECH_STACK_LIST,
} from "@/data/portfolio";

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);

  return (
    <>
      <SectionTicks />

      {/* Intro & Contributions */}
      <section id="intro" className="portfolio-section portfolio-section--intro">
        <div className="section-frame">
          <div className="section-content">
            <div id="about" className="scroll-mt-16">
              <div className="intro-id enter" style={{ "--d": "0ms" } as React.CSSProperties}>
                <div className="intro-avatar">
                  <img
                    src={PROFILE.avatar}
                    alt={PROFILE.name}
                    width={64}
                    height={64}
                    fetchPriority="high"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-end gap-2">
                    <h1 className="intro-name">{PROFILE.name}</h1>
                    <PixelPet />
                  </div>
                  <p className="intro-role">
                    <RoleRotator roles={PROFILE.roles} />
                  </p>
                </div>
              </div>

              <p className="bio enter" style={{ "--d": "60ms" } as React.CSSProperties}>
                I&apos;m a final-year CS &amp; AI <strong>developer</strong> and co-founder of{" "}
                <a
                  href={PROFILE.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bio-product"
                >
                  lotusfields.in
                </a>
                , turning ideas into AI-powered tools and full-stack software where clean interfaces
                meet solid backend engineering.
              </p>

              <p className="bio enter" style={{ "--d": "110ms" } as React.CSSProperties}>
                Currently, I&apos;m building{" "}
                <Link className="bio-product" href="/projects/usepdf">
                  UsePDF
                </Link>{" "}
                – a self-hosted, local-first PDF toolkit, and{" "}
                <Link className="bio-product" href="/projects/doctalk">
                  DocTalk
                </Link>{" "}
                – a RAG document assistant with local FAISS indexing and citations.
              </p>

              <p className="bio enter" style={{ "--d": "150ms" } as React.CSSProperties}>
                You can find more of my work in{" "}
                <Link className="hl hl-yellow" href="/projects">
                  projects
                </Link>
                , and me on{" "}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hl hl-green"
                >
                  linkedin
                </a>{" "}
                and{" "}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hl hl-purple"
                >
                  github
                </a>
                . Got something in mind?{" "}
                <span className="whitespace-nowrap">
                  <a href={`mailto:${PROFILE.email}`} className="hl hl-peach">
                    work with me
                  </a>
                  <CopyEmailButton email={PROFILE.email} />
                </span>
              </p>
            </div>

            <div className="presence-card enter" style={{ "--d": "190ms" } as React.CSSProperties}>
              <p className="np-line">
                <span className="np-dot" aria-hidden="true" />
                <span>
                  Available for collaboration · Co-founder @{" "}
                  <a
                    href={PROFILE.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-(--line-strong) underline-offset-4 hover:text-(--fg)"
                  >
                    lotusfields.in
                  </a>
                </span>
              </p>

              <div className="tip-row presence-socials">
                <a
                  href={PROFILE.linkedin}
                  className="tech-icon tech-icon-sm presence-icon"
                  aria-label="LinkedIn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tech-tooltip" role="tooltip">
                    LinkedIn
                  </span>
                </a>
                <a
                  href={PROFILE.github}
                  className="tech-icon tech-icon-sm presence-icon"
                  aria-label="GitHub"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tech-tooltip" role="tooltip">
                    GitHub
                  </span>
                </a>
                <a
                  href={PROFILE.website}
                  className="tech-icon tech-icon-sm presence-icon"
                  aria-label="LotusFields Website"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tech-tooltip" role="tooltip">
                    LotusFields
                  </span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="tech-icon tech-icon-sm presence-icon"
                  aria-label="Email"
                >
                  <Mail size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span className="tech-tooltip" role="tooltip">
                    Email
                  </span>
                </a>
              </div>
            </div>

            <TelemetryStrip />

            <AskAmanWidget />

            <ContributionsHeatmap />
          </div>
        </div>
      </section>

      {/* Featured work */}
      <section id="projects" className="portfolio-section scroll-mt-16">
        <div className="section-frame">
          <div className="section-content">
            <div className="section-head">
              <h2 className="section-label" data-tone="violet">
                Featured work
              </h2>
              <Link className="text-link" href="/projects">
                <span>All projects</span>
                <ArrowRight size={12} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {featuredProjects.map((project, idx) => (
                <ProjectCard
                  key={project.slug}
                  project={project}
                  burstIndex={idx % 2 === 0 ? 1 : 2}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="portfolio-section scroll-mt-16">
        <div className="section-frame">
          <div className="section-content">
            <h2 className="section-label" data-tone="navy">
              Experience
            </h2>
            <ExperienceTimeline items={EXPERIENCES} />
          </div>
        </div>
      </section>

      {/* Open source */}
      <section id="open-source" className="portfolio-section scroll-mt-16">
        <div className="section-frame">
          <div className="section-content">
            <h2 className="section-label" data-tone="blue">
              Open source
            </h2>

            <div className="osg">
              <ul className="osg-grid" aria-label="Open source projects and contributions">
                {OPEN_SOURCE_TILES.map((tile, idx) => (
                  <li
                    key={tile.repo}
                    className="stagger-item"
                    style={{ "--i": idx } as React.CSSProperties}
                  >
                    <a
                      href={tile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="osg-tile"
                      title={tile.repo}
                    >
                      <OpenSourceLogo logoKey={tile.logoKey} size="md" />
                      <span className="osg-text">
                        <span className="osg-name">{tile.name}</span>
                        <span className="osg-count">{tile.meta}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <p className="osg-label">latest activity</p>

              <ul className="osg-prs">
                {OPEN_SOURCE_ACTIVITY.map((act) => (
                  <li key={act.url}>
                    <a
                      href={act.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="osg-pr"
                    >
                      <OpenSourceLogo logoKey={act.logoKey} size="sm" />
                      <span className="osg-pr-title">{act.title}</span>
                      <span className="osg-pr-meta">
                        {act.repo} {act.ref}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section id="skills" className="portfolio-section scroll-mt-16">
        <div className="section-frame">
          <div className="section-content">
            <h2 className="section-label" data-tone="red">
              Tech stack
            </h2>
            <div className="tip-row mt-4 flex flex-wrap items-center gap-x-4 gap-y-4">
              {TECH_STACK_LIST.map((item, idx) => (
                <TechIcon key={item.name} item={item} size="md" staggerIndex={idx} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Connect Constellation */}
      <section className="portfolio-section">
        <div className="section-frame">
          <div className="section-content">
            <ContactConstellationCard />
          </div>
        </div>
      </section>

      {/* Quote & Visitor counter */}
      <section className="portfolio-section">
        <div className="section-frame">
          <div className="section-content">
            <QuoteVisitorCard />
          </div>
        </div>
      </section>
    </>
  );
}
