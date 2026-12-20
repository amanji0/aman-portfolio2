import type { ProjectItem } from "@/data/portfolio";

interface ProjectStagePreviewProps {
  project: ProjectItem;
  large?: boolean;
}

export function ProjectStagePreview({ project, large = false }: ProjectStagePreviewProps) {
  const { theme } = project;

  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden p-3.5 text-white select-none"
      style={{ background: theme.gradient }}
    >
      {/* Subtle grid + radial highlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 80% 15%, rgba(255,255,255,0.45), transparent 50%), linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 24px 24px, 24px 24px",
        }}
      />

      {/* Mini browser chrome */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-white/60" />
          <span className="text-[10px] font-medium tracking-tight text-white/90">
            {project.name}
          </span>
        </div>
        <span className="rounded-full border border-white/25 bg-black/20 px-2 py-0.5 text-[9px] font-medium text-white/90 backdrop-blur-xs">
          {theme.badge}
        </span>
      </div>

      {/* Center hero + mini widget */}
      <div className={`relative z-10 my-auto grid items-center gap-3 ${large ? "grid-cols-[1.2fr_1fr] px-4 py-6" : "grid-cols-[1.15fr_0.9fr] pt-2"}`}>
        <div className="min-w-0">
          <p
            className={`font-semibold tracking-tight text-white leading-tight ${
              large ? "text-xl sm:text-2xl" : "text-[13px] sm:text-sm"
            }`}
          >
            {theme.headline}
          </p>
          <p
            className={`mt-1 text-white/80 leading-snug ${
              large ? "text-xs sm:text-sm max-w-md" : "text-[9.5px] line-clamp-2"
            }`}
          >
            {theme.subline}
          </p>
        </div>

        {/* Floating dark UI card inside preview */}
        <div className="rounded-lg border border-white/15 bg-[#111216]/90 p-2 shadow-xl backdrop-blur-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-1.5">
            <span className="font-mono text-[8px] text-white/60">live telemetry</span>
            <span
              className="h-1.5 w-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: theme.accent }}
            />
          </div>
          <div className="mt-1.5 space-y-1">
            {theme.metrics.map((m) => (
              <div
                key={m.label}
                className="flex items-center justify-between rounded bg-white/5 px-1.5 py-1 text-[8.5px]"
              >
                <span className="text-white/60">{m.label}</span>
                <span className="font-mono font-medium text-white/95">{m.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
