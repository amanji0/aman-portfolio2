export type OpenSourceLogoKey =
  | "openai"
  | "usepdf"
  | "doctalk"
  | "farmer"
  | "claude-counter"
  | "factchecker";

interface OpenSourceLogoProps {
  logoKey: OpenSourceLogoKey;
  size?: "sm" | "md";
}

export function OpenSourceLogo({ logoKey, size = "md" }: OpenSourceLogoProps) {
  const boxClass =
    size === "sm"
      ? "h-5 w-5 rounded-[5px] shrink-0"
      : "h-7 w-7 rounded-[7px] shrink-0";
  const iconSize = size === "sm" ? 13 : 17;

  switch (logoKey) {
    case "openai":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#10a37f]/30 bg-[#10a37f]/15 text-[#34d399] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
          </svg>
        </span>
      );

    case "usepdf":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#f54e00]/35 bg-[#f54e00]/15 text-[#ff7b47] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M9 14l2 2 4-4" />
          </svg>
        </span>
      );

    case "doctalk":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#14b8a6]/35 bg-[#14b8a6]/15 text-[#2dd4bf] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 14a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 8h8M8 11.5h5" />
          </svg>
        </span>
      );

    case "farmer":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#22c55e]/35 bg-[#22c55e]/15 text-[#4ade80] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
        </span>
      );

    case "claude-counter":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#a855f7]/35 bg-[#a855f7]/15 text-[#c084fc] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 14l4-4" />
            <path d="M3.34 19a10 10 0 1 1 17.32 0" />
            <circle cx="12" cy="14" r="1.5" fill="currentColor" />
          </svg>
        </span>
      );

    case "factchecker":
      return (
        <span
          className={`inline-flex items-center justify-center border border-[#38bdf8]/35 bg-[#38bdf8]/15 text-[#38bdf8] ${boxClass}`}
          aria-hidden="true"
        >
          <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </span>
      );
  }
}
