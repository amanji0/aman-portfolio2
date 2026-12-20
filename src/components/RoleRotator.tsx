"use client";

import { useEffect, useState } from "react";

interface RoleRotatorProps {
  roles: string[];
}

export function RoleRotator({ roles }: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLeaving(true);
      const t = setTimeout(() => {
        setIndex((prev) => (prev + 1) % roles.length);
        setLeaving(false);
      }, 280);
      return () => clearTimeout(t);
    }, 3400);

    return () => clearInterval(interval);
  }, [roles.length]);

  const current = roles[index];

  return (
    <span className="bst">
      <span className="sr-only">{roles.join(", ")}</span>
      <span
        key={current}
        className="bst-word"
        aria-hidden="true"
        data-leaving={leaving ? "true" : undefined}
      >
        {Array.from(current).map((ch, i) => (
          <span
            key={i}
            className="bst-char"
            style={{ "--i": i } as React.CSSProperties}
          >
            {ch === " " ? "\u00A0" : ch}
          </span>
        ))}
      </span>
    </span>
  );
}
