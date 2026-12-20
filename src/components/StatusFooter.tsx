"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Globe, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function StatusFooter() {
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    const formatIST = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(now);
      setIstTime(`${formatted} IST`);
    };

    formatIST();
    const timer = setInterval(formatIST, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="statusbar">
      <div className="sb-group">
        <span className="sb-item sb-hide-sm">© 2026 {PROFILE.name}</span>
        <nav aria-label="Footer" className="sb-links">
          <Link className="sb-item" href="/">
            Home
          </Link>
          <Link className="sb-item" href="/projects">
            Projects
          </Link>
        </nav>
      </div>

      <div className="sb-group">
        <a
          href={PROFILE.linkedin}
          aria-label="LinkedIn"
          title="LinkedIn"
          className="sb-item sb-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a
          href={`mailto:${PROFILE.email}`}
          aria-label="Email"
          title="Email"
          className="sb-item sb-icon"
        >
          <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a
          href={PROFILE.github}
          aria-label="GitHub"
          title="GitHub"
          className="sb-item sb-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Github size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
        <a
          href={PROFILE.website}
          aria-label="LotusFields"
          title="LotusFields"
          className="sb-item sb-icon"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Globe size={14} strokeWidth={1.75} aria-hidden="true" />
        </a>
        {istTime && <span className="sb-item sb-clock">{istTime}</span>}
      </div>
    </footer>
  );
}
