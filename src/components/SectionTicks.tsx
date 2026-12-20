"use client";

import { useEffect, useState } from "react";

const SECTIONS = [
  { id: "about", num: "01", label: "About" },
  { id: "projects", num: "02", label: "Work" },
  { id: "experience", num: "03", label: "Experience" },
  { id: "open-source", num: "04", label: "Open Source" },
  { id: "skills", num: "05", label: "Stack" },
  { id: "connect", num: "06", label: "Connect" },
];

export function SectionTicks() {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 }
    );

    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="ticks" aria-label="Section navigation">
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          className="tick"
          aria-current={active === s.id ? "true" : undefined}
        >
          <span className="tick-line" aria-hidden="true" />
          <span className="tick-label">
            <span className="tick-num">{s.num}</span>
            <span>{s.label}</span>
          </span>
        </a>
      ))}
    </nav>
  );
}
