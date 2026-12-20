"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function ContactConstellationCard() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  return (
    <div id="connect" className="contact-card scroll-mt-16">
      <svg
        className="stars-travel"
        data-playing="true"
        viewBox="0 0 600 260"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M-20 40 Q 220 90 620 20" style={{ animationDelay: "0s" }} />
        <path d="M-20 130 Q 300 70 620 160" style={{ animationDelay: "0.7s" }} />
        <path d="M-20 210 Q 280 150 620 230" style={{ animationDelay: "1.3s" }} />
        <path d="M620 60 Q 320 130 -20 90" style={{ animationDelay: "1.9s" }} />
      </svg>

      <p className="section-label mb-0" data-tone="peach">
        Let&apos;s build something
      </p>

      <h2 className="contact-title">Have an idea, product, or role in mind?</h2>
      <p className="contact-sub">
        Always open to collaborating on AI systems, developer tools, and full-stack software.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2.5 mt-2">
        <a href={`mailto:${PROFILE.email}`} className="contact-cta gap-2">
          <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
          <span>Say hello</span>
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="btn-ghost h-10 rounded-[0.625rem] mt-3 px-3.5 cursor-pointer"
        >
          {copied ? (
            <>
              <Check size={14} className="text-(--green)" aria-hidden="true" />
              <span>Copied {PROFILE.email}</span>
            </>
          ) : (
            <>
              <Copy size={14} aria-hidden="true" />
              <span>{PROFILE.email}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
