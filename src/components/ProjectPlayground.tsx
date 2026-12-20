"use client";

import { useState } from "react";
import { CheckCircle2, FileText, ShieldCheck, Sparkles } from "lucide-react";
import { playTick } from "@/lib/sound";

interface ProjectPlaygroundProps {
  slug: string;
}

export function ProjectPlayground({ slug }: ProjectPlaygroundProps) {
  const [docQuestion, setDocQuestion] = useState("What vector store does DocTalk use?");
  const [pdfOp, setPdfOp] = useState<"merge" | "compress" | "convert" | "secure">("compress");
  const [role, setRole] = useState<"Admin" | "Sales" | "Warehouse" | "Accounts">("Admin");
  const [claimIdx, setClaimIdx] = useState(0);
  const [tokens, setTokens] = useState(42500);

  if (slug === "doctalk") {
    const qaMap: Record<string, { ans: string; cite: string }> = {
      "What vector store does DocTalk use?": {
        ans: "DocTalk embeds document chunks locally using FAISS for fast similarity search, paired with LangChain conversational retrieval memory.",
        cite: "README.md · Architecture (chunk #2, 0.94 similarity)",
      },
      "Can it run completely offline?": {
        ans: "Yes — switch inference to Ollama to run local open-weight LLMs with zero cloud API calls, or toggle OpenAI when needed.",
        cite: "app.py · LLM Provider Config (chunk #5, 0.91 similarity)",
      },
      "Which file formats are supported?": {
        ans: "DocTalk ingests PDF, DOCX, and plain TXT files, preserving page and chunk metadata for source citations.",
        cite: "ingest.py · Document Loaders (chunk #1, 0.96 similarity)",
      },
    };
    const current = qaMap[docQuestion] ?? Object.values(qaMap)[0];

    return (
      <div className="rounded-xl border border-(--line-strong) bg-(--bg-card) p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--fg)">
            <Sparkles size={13} className="text-(--green)" />
            Interactive RAG Preview
          </span>
          <span className="font-mono text-[11px] text-(--fg-muted)">FAISS · LangChain</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {Object.keys(qaMap).map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => {
                playTick("pop");
                setDocQuestion(q);
              }}
              className={`rounded-full border px-2.5 py-1 text-xs cursor-pointer transition ${
                docQuestion === q
                  ? "border-(--fg-muted) bg-(--accent-10) text-(--fg)"
                  : "border-(--line) text-(--fg-muted) hover:text-(--fg)"
              }`}
            >
              {q}
            </button>
          ))}
        </div>
        <div className="mt-3 rounded-lg border border-(--line) bg-(--bg) p-3">
          <p className="text-sm text-(--fg-secondary)">{current.ans}</p>
          <p className="mt-2 font-mono text-[11px] text-(--green)">↳ Source: {current.cite}</p>
        </div>
      </div>
    );
  }

  if (slug === "usepdf") {
    const ops = {
      merge: { title: "Merge PDFs", detail: "Combine 4 files (48 pages) → merged.pdf (4.2 MB) locally in Docker", badge: "0 external calls" },
      compress: { title: "Compress PDF", detail: "report_scan.pdf: 18.4 MB → 2.1 MB (-88.5%) preserving crisp vector text", badge: "Local Ghostscript/PyMuPDF" },
      convert: { title: "Convert Office", detail: "contract.pdf ↔ contract.docx / slides.pptx / sheet.xlsx", badge: "Bidirectional" },
      secure: { title: "Encrypt / Unlock", detail: "AES-256 password protection applied in-memory without disk leaks", badge: "Privacy-first" },
    };
    const cur = ops[pdfOp];
    return (
      <div className="rounded-xl border border-(--line-strong) bg-(--bg-card) p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--fg)">
            <FileText size={13} className="text-(--orange)" />
            Local Pipeline Simulator
          </span>
          <span className="font-mono text-[11px] text-(--fg-muted)">Docker · Offline</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["compress", "merge", "convert", "secure"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                playTick("click");
                setPdfOp(k);
              }}
              className={`rounded-full border px-3 py-1 text-xs capitalize cursor-pointer transition ${
                pdfOp === k
                  ? "border-(--orange-50) bg-(--orange-10) text-(--fg)"
                  : "border-(--line) text-(--fg-muted) hover:text-(--fg)"
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-(--line) bg-(--bg) p-3">
          <div>
            <p className="text-xs font-semibold text-(--fg)">{cur.title}</p>
            <p className="mt-0.5 text-sm text-(--fg-secondary)">{cur.detail}</p>
          </div>
          <span className="rounded-full border border-(--line-strong) px-2.5 py-0.5 font-mono text-[11px] text-(--fg-muted)">
            {cur.badge}
          </span>
        </div>
      </div>
    );
  }

  if (slug === "factchecker") {
    const claims = [
      { claim: "Retrieval-augmented generation reduces static LLM hallucinations via live search.", verdict: "Supported", sources: "3 matching · 0 contradicting" },
      { claim: "Async concurrent queries check multiple claims faster than sequential prompts.", verdict: "Supported", sources: "FastAPI asyncio benchmark · 2.8x faster" },
    ];
    const cur = claims[claimIdx];
    return (
      <div className="rounded-xl border border-(--line-strong) bg-(--bg-card) p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-(--fg)">
            <ShieldCheck size={13} className="text-(--blue)" />
            Async Claim Verifier Preview
          </span>
          <button
            type="button"
            onClick={() => {
              playTick("pop");
              setClaimIdx((i) => (i + 1) % claims.length);
            }}
            className="rounded-md border border-(--line-strong) px-2 py-0.5 text-[11px] text-(--fg-muted) hover:text-(--fg) cursor-pointer"
          >
            Next sample claim →
          </button>
        </div>
        <div className="rounded-lg border border-(--line) bg-(--bg) p-3">
          <p className="text-sm text-(--fg)">&ldquo;{cur.claim}&rdquo;</p>
          <div className="mt-2 flex items-center gap-2 font-mono text-[11px]">
            <span className="inline-flex items-center gap-1 text-(--green)">
              <CheckCircle2 size={12} />
              {cur.verdict}
            </span>
            <span className="text-(--fg-muted)">· {cur.sources}</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "clearflow") {
    const perms: Record<typeof role, string[]> = {
      Admin: ["Full KPI Telemetry", "RBAC User Approvals", "Audit & Financial Overview"],
      Sales: ["Order Creation", "Customer CRM Pipeline", "Quote & Follow-up Tracking"],
      Warehouse: ["Dispatch Challans", "Bin & Stock Adjustments", "Shipment Verification"],
      Accounts: ["GST Invoicing", "Payment Reconciliation", "Ledger & Aging Reports"],
    };
    return (
      <div className="rounded-xl border border-(--line-strong) bg-(--bg-card) p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-(--fg)">RBAC Role Switcher Preview</span>
          <span className="font-mono text-[11px] text-(--fg-muted)">4 roles</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {(["Admin", "Sales", "Warehouse", "Accounts"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                playTick("click");
                setRole(r);
              }}
              className={`rounded-full border px-3 py-1 text-xs cursor-pointer transition ${
                role === r
                  ? "border-(--fg-muted) bg-(--accent-10) text-(--fg)"
                  : "border-(--line) text-(--fg-muted) hover:text-(--fg)"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <ul className="mt-3 grid gap-1.5 sm:grid-cols-3">
          {perms[role].map((p) => (
            <li key={p} className="rounded-lg border border-(--line) bg-(--bg) px-3 py-2 text-xs text-(--fg-secondary)">
              {p}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  if (slug === "claude-token-counter") {
    const pct = Math.min(100, Math.round((tokens / 200000) * 100));
    return (
      <div className="rounded-xl border border-(--line-strong) bg-(--bg-card) p-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-xs font-semibold text-(--fg)">200k Context Meter Simulator</span>
          <span className="font-mono text-[11px] text-(--fg-muted)">
            {tokens.toLocaleString()} / 200,000 ({pct}%)
          </span>
        </div>
        <input
          type="range"
          min={5000}
          max={195000}
          step={2500}
          value={tokens}
          onChange={(e) => setTokens(Number(e.target.value))}
          aria-label="Simulate token count"
          className="w-full accent-(--orange) cursor-pointer"
        />
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-(--bg)">
          <div
            className="h-full rounded-full transition-all duration-150"
            style={{
              width: `${pct}%`,
              background: pct > 80 ? "var(--orange)" : "var(--green)",
            }}
          />
        </div>
      </div>
    );
  }

  return null;
}
