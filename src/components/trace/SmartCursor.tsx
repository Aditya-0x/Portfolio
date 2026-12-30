"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * GPU-only cursor layers animated strictly via transform & opacity (zero w/h layout thrash).
 * Auto-inverts over `[data-surface="bone"]` (Credentials dossier) and hides on inputs/touch/reduced-motion.
 */
export function SmartCursor() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const visRef = useRef(false);
  const modeRef = useRef<"idle" | "hover" | "label">("idle");
  const labelRef = useRef("");
  const boneRef = useRef(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"idle" | "hover" | "label">("idle");
  const [label, setLabel] = useState("");
  const [onBone, setOnBone] = useState(false);

  useEffect(() => {
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (coarse || reduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const xTo = gsap.quickTo(wrapRef.current, "x", { duration: 0.14, ease: "power3.out" });
      const yTo = gsap.quickTo(wrapRef.current, "y", { duration: 0.14, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        xTo(e.clientX);
        yTo(e.clientY);

        const rawTarget = e.target;
        if (!(rawTarget instanceof Element)) return;
        const target = rawTarget as HTMLElement;
        if (target.closest("input, textarea, select, [contenteditable='true']")) {
          if (visRef.current) {
            visRef.current = false;
            setVisible(false);
          }
          return;
        }
        if (!visRef.current) {
          visRef.current = true;
          setVisible(true);
        }

        const inBone = Boolean(target.closest('[data-surface="bone"]'));
        if (inBone !== boneRef.current) {
          boneRef.current = inBone;
          setOnBone(inBone);
        }

        const cursorEl = target.closest("[data-cursor]") as HTMLElement | null;
        const interEl = !cursorEl ? target.closest("a, button, summary, [role='tab']") : null;

        const nextLabel = cursorEl ? cursorEl.getAttribute("data-cursor") || "" : "";
        const nextMode: "idle" | "hover" | "label" = nextLabel ? "label" : interEl ? "hover" : "idle";

        if (nextLabel !== labelRef.current) {
          labelRef.current = nextLabel;
          setLabel(nextLabel);
        }
        if (nextMode !== modeRef.current) {
          modeRef.current = nextMode;
          setMode(nextMode);
        }
      };

      const onLeave = () => {
        visRef.current = false;
        setVisible(false);
      };

      window.addEventListener("mousemove", onMove, { passive: true });
      document.addEventListener("mouseleave", onLeave);
      return () => {
        window.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseleave", onLeave);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[99999] pointer-events-none -translate-x-1/2 -translate-y-1/2 transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Layer 1: Idle precision dot */}
      <span
        className={`block w-2 h-2 rounded-full transition-[transform,opacity,background-color] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          onBone ? "bg-[#b92b08]" : "bg-[#ff4d1c]"
        } ${mode === "idle" ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
      />
      {/* Layer 2: Interactive hover ring */}
      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full border transition-[transform,opacity,border-color] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          onBone ? "border-[#101012]/70" : "border-[#ff4d1c]"
        } ${mode === "hover" ? "scale-100 opacity-100" : "scale-50 opacity-0"}`}
      />
      {/* Layer 3: Labeled pill capsule */}
      <span
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 h-7 rounded-full flex items-center justify-center whitespace-nowrap t-mono text-[10px] font-medium uppercase tracking-[0.12em] transition-[transform,opacity] duration-180 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          onBone ? "bg-[#101012] text-[#f2f0ea]" : "bg-[#ff4d1c] text-[#08080a]"
        } ${mode === "label" ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}
      >
        {label}
      </span>
    </div>
  );
}
