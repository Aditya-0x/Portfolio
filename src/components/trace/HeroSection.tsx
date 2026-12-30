"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroFieldCanvas } from "@/components/trace/HeroFieldCanvas";
import { LiveClock } from "@/components/trace/LiveClock";
import { Magnetic } from "@/components/trace/Magnetic";

export function HeroSection({
  onOpenPalette,
  onJump,
}: {
  onOpenPalette: () => void;
  onJump: (href: string) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [hoveredNode, setHoveredNode] = useState<{ code: string; label: string; meta: string } | null>(null);

  const handleHover = useCallback(
    (node: { code: string; label: string; meta: string } | null) => setHoveredNode(node),
    []
  );

  // Subtle Hero -> Selected Work scroll release + Archivo variable-width morph
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      if (contentRef.current) {
        gsap.to(contentRef.current, {
          yPercent: 10,
          scale: 0.97,
          opacity: 0.35,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
      if (titleRef.current) {
        gsap.fromTo(
          titleRef.current,
          { fontVariationSettings: '"wdth" 114' },
          {
            fontVariationSettings: '"wdth" 96',
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Hero"
      className="relative isolate min-h-[100svh] w-full bg-[#08080a] overflow-hidden flex flex-col justify-between px-[var(--gutter)] pt-[74px] pb-16 sm:pb-10"
    >
      {/* Interactive magnetic filing lattice + 5 live clickable system nodes */}
      <HeroFieldCanvas onHoverNode={handleHover} onSelectNode={onJump} />

      {/* Lusion-style surgical `+` registration marks along outer datum */}
      <span aria-hidden="true" className="hidden md:block pointer-events-none absolute top-[68px] left-[var(--gutter)] t-mono text-[11px] text-[#32323a] z-[3]">+</span>
      <span aria-hidden="true" className="hidden md:block pointer-events-none absolute top-[68px] right-[var(--gutter)] t-mono text-[11px] text-[#32323a] z-[3]">+</span>

      {/* Top micro-telemetry rail */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="inline-flex items-center gap-2.5 t-mono text-[11px] uppercase tracking-[0.1em] text-[#a1a1aa]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#34d399]" aria-hidden="true" />
          <span>5 Live Systems</span>
          <span className="text-[#32323a]">/</span>
          <span>LPU &apos;28</span>
          <span className="hidden sm:inline text-[#32323a]">/</span>
          <span className="hidden sm:inline">Phagwara, IN</span>
        </div>

        <div className="flex items-center gap-4 t-mono text-[11px] uppercase tracking-[0.1em]">
          <span
            aria-live="polite"
            className={`transition-opacity duration-200 ${
              hoveredNode ? "text-[#ff4d1c] opacity-100" : "text-[#8e8e98] opacity-90"
            }`}
          >
            {hoveredNode ? `${hoveredNode.code} · ${hoveredNode.label} — ${hoveredNode.meta}` : "Hover a node · Click to inspect"}
          </span>
          <LiveClock className="hidden sm:inline text-[#8e8e98]" />
        </div>
      </div>

      {/* Bottom sculptural typography + hairline datum */}
      <div ref={contentRef} className="relative z-10 mt-auto pt-[26svh] sm:pt-[34svh] space-y-6 pointer-events-none">
        <div className="space-y-3">
          <div className="overflow-hidden">
            <p className="t-mask-rise t-mono text-[11px] sm:text-[12px] uppercase tracking-[0.14em] text-[#ff4d1c]">
              Full-Stack · Cloud · Systems · Applied AI
            </p>
          </div>
          <div className="overflow-hidden">
            <h1
              ref={titleRef}
              className="t-mask-rise t-display text-[clamp(3.3rem,11.6vw,10.8rem)] font-semibold uppercase text-[#f4f4f5]"
              style={{ animationDelay: "70ms" }}
            >
              Aditya Verma
            </h1>
          </div>
        </div>

        <div className="border-t border-[#222228] pt-5 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pointer-events-auto">
          <p className="text-[clamp(1.1rem,1.8vw,1.6rem)] font-normal leading-[1.3] text-[#f4f4f5] max-w-[38ch]">
            Systems that <span className="t-serif-pivot text-[#f4f4f5]">endure</span> under load.{" "}
            <span className="text-[#a1a1aa]">
              Five deployed apps — verifiable code, benchmarks, and live labs.
            </span>
          </p>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Magnetic strength={5} innerStrength={2}>
              <a href="#work" className="t-btn-signal">
                Explore Work <span aria-hidden="true">↓</span>
              </a>
            </Magnetic>
            <button type="button" onClick={onOpenPalette} className="t-btn-ghost">
              Command <kbd className="t-kbd !border-[#32323a] !text-[#a1a1aa]">⌘K</kbd>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
