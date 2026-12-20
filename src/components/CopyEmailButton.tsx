"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface CopyEmailButtonProps {
  email: string;
}

export function CopyEmailButton({ email }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard contexts
      const el = document.createElement("textarea");
      el.value = email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="copy-btn"
      data-copied={copied ? "true" : undefined}
      aria-label={`Copy email ${email}`}
      title={copied ? "Copied!" : `Copy ${email}`}
    >
      <Copy size={14} strokeWidth={1.75} className="copy-icon copy-icon-idle" aria-hidden="true" />
      <Check size={14} strokeWidth={2} className="copy-icon copy-icon-done" aria-hidden="true" />
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${email} to clipboard` : ""}
      </span>
    </button>
  );
}
