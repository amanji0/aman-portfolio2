import Link from "next/link";
import contribData from "@/data/contributions.json";
import { PROFILE, PROJECTS } from "@/data/portfolio";

export function TelemetryStrip() {
  return (
    <dl className="stat-row" aria-label="Engineering summary">
      <a href="#contributions" className="group block transition-colors hover:bg-(--accent-05) rounded-md px-2 -mx-2">
        <dt>2026 Commits</dt>
        <dd className="group-hover:text-(--orange) transition-colors">
          {contribData.total}
        </dd>
      </a>
      <Link href="/projects" className="group block transition-colors hover:bg-(--accent-05) rounded-md">
        <dt>Shipped &amp; Building</dt>
        <dd className="group-hover:text-(--orange) transition-colors">
          {PROJECTS.length}
        </dd>
      </Link>
      <a
        href={PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group block transition-colors hover:bg-(--accent-05) rounded-md"
      >
        <dt>Public Repos</dt>
        <dd className="group-hover:text-(--orange) transition-colors">
          {PROFILE.repoCount}
        </dd>
      </a>
      <a href="#experience" className="group block transition-colors hover:bg-(--accent-05) rounded-md">
        <dt>Graduation</dt>
        <dd className="group-hover:text-(--orange) transition-colors">
          &apos;27
        </dd>
      </a>
    </dl>
  );
}
