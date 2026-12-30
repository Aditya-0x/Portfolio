"use client";

import React, { useState } from "react";
import { content } from "@/data/content";

const TERRITORY_PROJECTS: Record<string, { label: string; href: string }[]> = {
  "01": [
    { label: "Med-Verify Pro", href: "#case-med-verify-pro" },
    { label: "RepoLens", href: "#case-repolens" },
    { label: "Cruux", href: "#case-cruux" },
    { label: "Recall", href: "#case-recall" },
  ],
  "02": [
    { label: "Med-Verify Pro", href: "#case-med-verify-pro" },
    { label: "RepoLens", href: "#case-repolens" },
    { label: "Kinetic Canvas", href: "#case-kinetic-canvas" },
    { label: "Recall", href: "#case-recall" },
  ],
  "03": [
    { label: "Med-Verify Pro", href: "#case-med-verify-pro" },
    { label: "RepoLens", href: "#case-repolens" },
    { label: "Cruux", href: "#case-cruux" },
    { label: "Recall", href: "#case-recall" },
  ],
  "04": [
    { label: "Med-Verify Pro", href: "#case-med-verify-pro" },
    { label: "RepoLens", href: "#case-repolens" },
    { label: "Cruux", href: "#case-cruux" },
    { label: "Kinetic Canvas", href: "#case-kinetic-canvas" },
  ],
};

/**
 * Clean Linear/Vercel-inspired 2x2 hairline architecture matrix (zero 3D rotated card clipping!).
 * Hovering a project chip highlights every territory where that shipped system runs.
 */
export function ArchitectureMatrix() {
  const [highlight, setHighlight] = useState<string | null>(null);

  return (
    <section
      id="stack"
      aria-label="Engineering Architecture Matrix"
      className="relative bg-[#08080a] border-t border-[#222228] py-20 sm:py-28 px-[var(--gutter)] scroll-mt-14"
    >
      <div className="max-w-[1380px] mx-auto space-y-12">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#ff4d1c]">
              03 / Architecture Matrix
            </div>
            <h2 className="t-heading text-[clamp(2.2rem,5vw,4.6rem)] font-semibold uppercase text-[#f4f4f5]">
              Four <span className="t-serif-pivot lowercase font-normal">territories</span>, zero bloat
            </h2>
          </div>
          <p className="t-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8e98]">
            {highlight ? `Highlighting: ${highlight}` : "Hover a project chip to trace its stack"}
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#222228] border border-[#222228]">
          {content.method.territories.map((t) => {
            const projs = TERRITORY_PROJECTS[t.number] ?? [];
            const cellActive = highlight ? projs.some((p) => p.label === highlight) : true;
            return (
              <div
                key={t.number}
                className={`bg-[#0e0e11] p-6 sm:p-8 flex flex-col justify-between gap-8 transition-opacity duration-200 ${
                  cellActive ? "opacity-100" : "opacity-40"
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="t-heading text-2xl sm:text-3xl font-semibold uppercase text-[#f4f4f5]">
                      {t.title}
                    </h3>
                    <span className="t-mono text-[12px] text-[#ff4d1c]">{t.number}</span>
                  </div>

                  <ul className="flex flex-wrap gap-x-4 gap-y-2 t-mono text-[12px] text-[#a1a1aa]">
                    {t.subServices.map((s) => (
                      <li key={s} className="inline-flex items-center gap-2">
                        <span className="w-1 h-1 bg-[#32323a]" aria-hidden="true" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#222228] pt-4 flex flex-wrap items-center gap-2">
                  <span className="t-mono text-[10px] uppercase tracking-[0.1em] text-[#8e8e98] mr-1">
                    Ships in:
                  </span>
                  {projs.map((p) => {
                    const isMatch = highlight === p.label;
                    return (
                      <a
                        key={`${t.number}-${p.label}`}
                        href={p.href}
                        onMouseEnter={() => setHighlight(p.label)}
                        onMouseLeave={() => setHighlight(null)}
                        onFocus={() => setHighlight(p.label)}
                        onBlur={() => setHighlight(null)}
                        className={`inline-flex items-center min-h-[36px] sm:min-h-[30px] px-2.5 rounded-[2px] border t-mono text-[10.5px] uppercase tracking-[0.06em] transition-colors ${
                          isMatch
                            ? "border-[#ff4d1c] bg-[#ff4d1c] text-[#08080a] font-medium"
                            : "border-[#32323a] text-[#f4f4f5] hover:border-[#ff4d1c] hover:text-[#ff4d1c]"
                        }`}
                      >
                        {p.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
