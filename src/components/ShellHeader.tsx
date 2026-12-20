"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitFork, Moon, Search, Sun, Terminal, Volume2, VolumeX } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { isSoundEnabled, playTick, setSoundEnabled } from "@/lib/sound";
import { CommandPalette } from "./CommandPalette";
import { InteractiveTerminal } from "./InteractiveTerminal";

export function ShellHeader() {
  const pathname = usePathname();
  const [cmdOpen, setCmdOpen] = useState(false);
  const [termOpen, setTermOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [isMac, setIsMac] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    setIsMac(navigator.platform?.toLowerCase().includes("mac") ?? true);
    const root = document.documentElement;
    setIsDark(!root.classList.contains("light"));
    setSoundOn(isSoundEnabled());

    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      setScrollPct(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTermOpen(false);
        setCmdOpen((prev) => !prev);
      } else if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setCmdOpen(false);
        setTermOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function toggleTheme() {
    const root = document.documentElement;
    const nextDark = !isDark;
    if (nextDark) {
      root.classList.remove("light");
      root.classList.add("dark");
      root.style.colorScheme = "dark";
      try {
        localStorage.setItem("theme", "dark");
      } catch {}
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
      root.style.colorScheme = "light";
      try {
        localStorage.setItem("theme", "light");
      } catch {}
    }
    setIsDark(nextDark);
    playTick("soft");
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playTick("pop");
  }

  return (
    <>
      <header className="titlebar">
        <nav className="tb-tabs" aria-label="Primary">
          <Link
            className="tb-tab"
            href="/"
            aria-current={pathname === "/" ? "page" : undefined}
          >
            Home
          </Link>
          <Link
            className="tb-tab"
            href="/projects"
            aria-current={pathname.startsWith("/projects") ? "page" : undefined}
          >
            Projects
          </Link>
        </nav>

        <div className="tb-actions">
          <button
            type="button"
            className="nav-search"
            aria-label="Search (Cmd K)"
            onClick={() => setCmdOpen(true)}
          >
            <Search size={14} strokeWidth={1.75} aria-hidden="true" />
            <span className="nav-kbds" aria-hidden="true">
              <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
              <kbd>K</kbd>
            </span>
          </button>

          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-gh"
            aria-label={`GitHub profile, ${PROFILE.repoCount} public repositories`}
            title={`${PROFILE.repoCount} public repositories on GitHub`}
          >
            <GitFork size={14} strokeWidth={1.75} aria-hidden="true" />
            <span>{PROFILE.repoCount}</span>
          </a>

          <span className="nav-sep" aria-hidden="true" />

          <button
            type="button"
            className="theme-toggle"
            onClick={() => {
              playTick("click");
              setCmdOpen(false);
              setTermOpen((prev) => !prev);
            }}
            aria-label="Open interactive terminal (Ctrl `)"
            title="Interactive terminal (Ctrl `)"
          >
            <Terminal size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
            title={soundOn ? "Sound: On" : "Sound: Off"}
          >
            {soundOn ? (
              <Volume2 size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <VolumeX size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
          >
            {isDark ? (
              <Moon size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Sun size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <span
          className="scroll-progress"
          style={{ width: `${scrollPct}%` }}
          aria-hidden="true"
        />
      </header>

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => {
          setCmdOpen(false);
          setTermOpen(true);
        }}
      />

      <InteractiveTerminal
        open={termOpen}
        onClose={() => setTermOpen(false)}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}
