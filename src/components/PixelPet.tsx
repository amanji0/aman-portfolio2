"use client";

import { useEffect, useState } from "react";
import { playTick } from "@/lib/sound";

type PetState = "sleep" | "idle" | "walk" | "happy";

export function PixelPet() {
  const [state, setState] = useState<PetState>("sleep");
  const [xOffset, setXOffset] = useState(0);
  const [facingLeft, setFacingLeft] = useState(false);
  const [stepFrame, setStepFrame] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);

  // Subtle autonomous walk / nap cycle
  useEffect(() => {
    const cycle = setInterval(() => {
      setState((prev) => {
        if (prev === "happy") return "idle";
        const roll = Math.random();
        if (roll < 0.45) return "sleep";
        if (roll < 0.75) return "walk";
        return "idle";
      });
    }, 3600);
    return () => clearInterval(cycle);
  }, []);

  // Walking step animation
  useEffect(() => {
    if (state !== "walk") return;
    const stepTimer = setInterval(() => {
      setStepFrame((f) => (f + 1) % 2);
      setXOffset((prev) => {
        const next = prev + (facingLeft ? -6 : 6);
        if (next > 58) {
          setFacingLeft(true);
          return 58;
        }
        if (next < -6) {
          setFacingLeft(false);
          return -6;
        }
        return next;
      });
    }, 240);
    return () => clearInterval(stepTimer);
  }, [state, facingLeft]);

  function handlePoke() {
    playTick("pop");
    setState("happy");
    const msgs = ["meow!", "shipping!", "coffee?", "✦", "purr~"];
    setBubble(msgs[Math.floor(Math.random() * msgs.length)]);
    setTimeout(() => setBubble(null), 1500);
  }

  return (
    <button
      type="button"
      onClick={handlePoke}
      aria-label="Interactive pixel cat companion — click to pet"
      title="Click to say hi"
      className="pixel-pet-btn group relative inline-flex items-end select-none cursor-pointer"
      style={{
        transform: `translateX(${xOffset}px)`,
        transition: "transform 220ms linear",
      }}
    >
      {/* Sleep Zzz or Happy Bubble */}
      {state === "sleep" && !bubble && (
        <span className="pixel-pet-zzz" aria-hidden="true">
          z
        </span>
      )}
      {bubble && (
        <span className="pixel-pet-bubble" aria-hidden="true">
          {bubble}
        </span>
      )}

      {/* 16x12 Pixel Cat SVG */}
      <svg
        width="34"
        height="26"
        viewBox="0 0 16 12"
        shapeRendering="crispEdges"
        className={`transition-transform duration-150 ${
          state === "happy" ? "-translate-y-1.5 scale-105" : ""
        }`}
        style={{
          transform: `${facingLeft ? "scaleX(-1)" : ""} ${
            state === "happy" ? "translateY(-4px)" : ""
          }`,
        }}
        aria-hidden="true"
      >
        {state === "sleep" ? (
          <>
            {/* Curled sleeping cat */}
            <rect x="3" y="5" width="2" height="2" fill="var(--fg-secondary)" />
            <rect x="7" y="5" width="2" height="2" fill="var(--fg-secondary)" />
            <rect x="2" y="7" width="10" height="4" fill="var(--fg)" />
            <rect x="11" y="8" width="3" height="3" fill="var(--fg-secondary)" />
            <rect x="13" y="6" width="2" height="3" fill="var(--fg-muted)" />
            {/* Closed sleepy eyes */}
            <rect x="4" y="8" width="2" height="1" fill="var(--bg)" />
            <rect x="7" y="8" width="2" height="1" fill="var(--bg)" />
            {/* Nose */}
            <rect x="6" y="9" width="1" height="1" fill="var(--orange)" />
          </>
        ) : (
          <>
            {/* Ears */}
            <rect x="3" y="1" width="2" height="2" fill="var(--fg)" />
            <rect x="9" y="1" width="2" height="2" fill="var(--fg)" />
            <rect x="4" y="2" width="1" height="1" fill="var(--orange)" />
            <rect x="9" y="2" width="1" height="1" fill="var(--orange)" />
            {/* Head */}
            <rect x="3" y="3" width="8" height="4" fill="var(--fg)" />
            {/* Eyes */}
            <rect
              x="4"
              y="4"
              width="1"
              height={state === "happy" ? 1 : 2}
              fill={state === "happy" ? "var(--orange)" : "var(--bg)"}
            />
            <rect
              x="9"
              y="4"
              width="1"
              height={state === "happy" ? 1 : 2}
              fill={state === "happy" ? "var(--orange)" : "var(--bg)"}
            />
            {/* Nose */}
            <rect x="6" y="5" width="2" height="1" fill="var(--orange)" />
            {/* Body */}
            <rect x="4" y="7" width="8" height="3" fill="var(--fg)" />
            {/* Tail */}
            <rect x="12" y="6" width="2" height="1" fill="var(--fg-secondary)" />
            <rect
              x="13"
              y={stepFrame === 0 ? 4 : 5}
              width="1"
              height="2"
              fill="var(--fg-secondary)"
            />
            {/* Legs */}
            <rect
              x={state === "walk" && stepFrame === 0 ? 4 : 5}
              y="10"
              width="2"
              height="2"
              fill="var(--fg-secondary)"
            />
            <rect
              x={state === "walk" && stepFrame === 1 ? 10 : 9}
              y="10"
              width="2"
              height="2"
              fill="var(--fg-secondary)"
            />
          </>
        )}
      </svg>
    </button>
  );
}
