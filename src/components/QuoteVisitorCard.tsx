"use client";

import { useEffect, useRef, useState } from "react";
import { Quote } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

function getOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export function QuoteVisitorCard() {
  const [targetCount, setTargetCount] = useState<number | null>(null);
  const [displayVal, setDisplayVal] = useState<number | null>(null);
  const displayRef = useRef<number | null>(null);
  const hasIncrementedRef = useRef(false);
  const animRef = useRef<number | null>(null);

  // Increment on visit & sync live via BroadcastChannel + polling
  useEffect(() => {
    const channel =
      typeof BroadcastChannel !== "undefined"
        ? new BroadcastChannel("aman_visitors")
        : null;

    if (channel) {
      channel.onmessage = (e: MessageEvent<{ count?: number }>) => {
        if (typeof e.data?.count === "number") {
          setTargetCount(e.data.count);
        }
      };
    }

    async function registerVisit() {
      if (hasIncrementedRef.current) return;
      hasIncrementedRef.current = true;
      try {
        const res = await fetch("/api/visitors", {
          method: "POST",
          cache: "no-store",
        });
        if (!res.ok) throw new Error("Failed to register visit");
        const data = (await res.json()) as { count: number };
        setTargetCount(data.count);
        channel?.postMessage({ count: data.count });
      } catch {
        // Fallback if API is unavailable (e.g. static export)
        setTargetCount((prev) => prev ?? PROFILE.visitorBase + 1);
      }
    }

    async function refreshCount() {
      if (document.visibilityState !== "visible") return;
      try {
        const res = await fetch("/api/visitors", { cache: "no-store" });
        if (!res.ok) return;
        const data = (await res.json()) as { count: number };
        setTargetCount((prev) =>
          prev === null || data.count > prev ? data.count : prev
        );
      } catch {}
    }

    registerVisit();
    const poll = setInterval(refreshCount, 12000);

    return () => {
      clearInterval(poll);
      channel?.close();
    };
  }, []);

  // Smooth count-up roll animation whenever targetCount updates
  useEffect(() => {
    if (targetCount === null) return;
    const goal = targetCount;
    const startVal =
      displayRef.current !== null
        ? displayRef.current
        : Math.max(PROFILE.visitorBase, goal - 12);
    if (startVal === goal) {
      displayRef.current = goal;
      setDisplayVal(goal);
      return;
    }

    const duration = 550;
    const startTime = performance.now();

    function step(now: number) {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (goal - startVal) * eased);
      displayRef.current = current;
      setDisplayVal(current);
      if (progress < 1) {
        animRef.current = requestAnimationFrame(step);
      }
    }

    animRef.current = requestAnimationFrame(step);
    return () => {
      if (animRef.current !== null) cancelAnimationFrame(animRef.current);
    };
  }, [targetCount]);

  const formatted = displayVal !== null ? displayVal.toLocaleString("en-US") : "—";
  const suffix = displayVal !== null ? getOrdinal(displayVal) : "";

  return (
    <div className="quote-card">
      <figure className="quote-body">
        <Quote size={16} strokeWidth={1.75} className="quote-mark" aria-hidden="true" />
        <div>
          <blockquote>{PROFILE.quote}</blockquote>
        </div>
      </figure>

      <div className="quote-divider" aria-hidden="true" />

      <div className="flex flex-col items-center gap-1">
        <p className="quote-visitor">
          You are the <b>{formatted}</b>
          {suffix && <sup>{suffix}</sup>} visitor
        </p>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-(--fg-muted)">
          <span
            className="h-1.5 w-1.5 rounded-full bg-(--green) animate-pulse"
            aria-hidden="true"
          />
          <span>live count</span>
        </span>
      </div>
    </div>
  );
}
