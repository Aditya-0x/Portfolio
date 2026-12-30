"use client";

import React from "react";
import Image from "next/image";
import { content } from "@/data/content";
import { BreakerLab, HeapLab } from "@/components/trace/InteractiveLabs";

function MetricsStrip({ items }: { items: { value: string; label: string }[] }) {
  return (
    <div className="grid grid-cols-3 border-t border-[#222228] pt-4 gap-3">
      {items.map((m, i) => (
        <div key={m.label} className={i === 1 ? "border-x border-[#222228] px-3" : ""}>
          <div className="t-heading text-lg sm:text-[22px] font-semibold text-[#f4f4f5]">{m.value}</div>
          <div className="t-mono text-[10px] uppercase tracking-[0.09em] text-[#8e8e98] mt-1">{m.label}</div>
        </div>
      ))}
    </div>
  );
}

export function CaseStudies() {
  const [med, repo, cruux, gc] = content.projects;
  const recall = content.experience.item;

  return (
    <section
      id="cases"
      aria-label="Featured Case Studies"
      className="relative bg-[#08080a] border-t border-[#222228] py-20 sm:py-28 px-[var(--gutter)] scroll-mt-14"
    >
      <div className="max-w-[1380px] mx-auto space-y-20 sm:space-y-28">
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#222228] pb-8">
          <div className="space-y-2">
            <div className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#ff4d1c]">
              02 / Case Studies &amp; Live Labs
            </div>
            <h2 className="t-heading text-[clamp(2.2rem,5vw,4.6rem)] font-semibold uppercase text-[#f4f4f5]">
              Proof under <span className="t-serif-pivot lowercase font-normal">real load</span>
            </h2>
          </div>
          <p className="text-[14px] text-[#a1a1aa] max-w-[38ch]">
            Every frame uses unclipped dark-mode screenshots from production, backed by interactive diagnostics and live deployments.
          </p>
        </header>

        {/* BAND A — 01 Med-Verify Pro (7/5 w/ always-visible Breaker Lab) */}
        <article id={`case-${med.id}`} className="scroll-mt-20 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-4">
              <span className="t-mono text-[12px] text-[#ff4d1c]">{med.index}</span>
              <h3 className="t-heading text-[clamp(1.7rem,3.4vw,3rem)] font-semibold uppercase text-[#f4f4f5]">
                {med.title}
              </h3>
            </div>
            <span className="t-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8e98]">
              {med.deploymentBadge} · {med.date}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <a
              href={med.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="lg:col-span-7 relative block aspect-[144/86] rounded-[6px] overflow-hidden border border-[#222228] bg-[#0e0e11] group"
            >
              <Image
                src={med.image}
                alt={med.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </a>
            <div className="lg:col-span-5">
              <BreakerLab />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[14.5px] leading-[1.6] text-[#a1a1aa] max-w-[62ch]">{med.summary}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 t-mono text-[11px] text-[#8e8e98]">
                {med.tags.slice(0, 6).map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <MetricsStrip
                items={[
                  { value: "15 REST", label: "API Endpoints" },
                  { value: "10 / 18", label: "Breakers / PII" },
                  { value: "22 / 22", label: "AWS Unit Tests" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-3">
                <a href={med.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open live ${med.title} (new tab)`} className="t-btn-signal">
                  Launch Live ↗
                </a>
                <a href={med.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${med.title} source code on GitHub (new tab)`} className="t-btn-ghost">
                  Source →
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* BAND B — 02 RepoLens | 03 Cruux (6/6 Bento Pair) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-6 border-t border-[#222228] pt-16 sm:pt-20">
          {[
            {
              proj: repo,
              metrics: [
                { value: "850K tok", label: "SSE Corpus" },
                { value: "9 APIs", label: "Zod Monorepo" },
                { value: "36 / 36", label: "Schema Tests" },
              ],
            },
            {
              proj: cruux,
              metrics: [
                { value: "3 Modes", label: "Quick/Notes/Deep" },
                { value: "Qwen+BART", label: "QLoRA / PEFT" },
                { value: "9 Pytest", label: "API Checks" },
              ],
            },
          ].map(({ proj, metrics }) => (
            <article
              key={proj.id}
              id={`case-${proj.id}`}
              className="scroll-mt-20 flex flex-col justify-between gap-5 p-5 sm:p-6 t-bezel rounded-[6px]"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="flex items-baseline gap-3">
                    <span className="t-mono text-[11.5px] text-[#ff4d1c]">{proj.index}</span>
                    <h3 className="t-heading text-[clamp(1.5rem,2.4vw,2.2rem)] font-semibold uppercase text-[#f4f4f5]">
                      {proj.title}
                    </h3>
                  </div>
                  <span className="t-mono text-[10.5px] uppercase tracking-[0.08em] text-[#8e8e98]">
                    {proj.deploymentBadge} · {proj.date}
                  </span>
                </div>

                <a
                  href={proj.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="relative block aspect-[144/86] rounded-[4px] overflow-hidden border border-[#222228] bg-[#08080a] group"
                >
                  <Image
                    src={proj.image}
                    alt={proj.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                  />
                </a>

                <p className="text-[14px] leading-[1.58] text-[#a1a1aa]">{proj.summary}</p>
              </div>

              <div className="space-y-4">
                <MetricsStrip items={metrics} />
                <div className="flex flex-wrap items-center gap-2.5">
                  <a href={proj.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open live ${proj.title} (new tab)`} className="t-btn-signal">
                    Live ↗
                  </a>
                  <a href={proj.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${proj.title} source code on GitHub (new tab)`} className="t-btn-ghost">
                    Source →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* BAND C — 04 Kinetic Canvas (Reversed 5/7: always-visible GC Heap Lab left) */}
        <article id={`case-${gc.id}`} className="scroll-mt-20 border-t border-[#222228] pt-16 sm:pt-20 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div className="flex items-baseline gap-4">
              <span className="t-mono text-[12px] text-[#ff4d1c]">{gc.index}</span>
              <h3 className="t-heading text-[clamp(1.7rem,3.4vw,3rem)] font-semibold uppercase text-[#f4f4f5]">
                {gc.title}
              </h3>
            </div>
            <span className="t-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8e98]">
              {gc.deploymentBadge} · {gc.date}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-5 order-2 lg:order-1">
              <HeapLab />
            </div>
            <a
              href={gc.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="lg:col-span-7 order-1 lg:order-2 relative block aspect-[144/86] rounded-[6px] overflow-hidden border border-[#222228] bg-[#0e0e11] group"
            >
              <Image
                src={gc.image}
                alt={gc.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pt-2">
            <div className="lg:col-span-6 space-y-3">
              <p className="text-[14.5px] leading-[1.6] text-[#a1a1aa] max-w-[62ch]">{gc.summary}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 t-mono text-[11px] text-[#8e8e98]">
                {gc.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-6 space-y-5">
              <MetricsStrip
                items={[
                  { value: "14 POST", label: "C Control APIs" },
                  { value: "3 Algos", label: "RC · MS · Gen" },
                  { value: "PSAPI /proc", label: "Live Telemetry" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-3">
                <a href={gc.demoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open live ${gc.title} (new tab)`} className="t-btn-signal">
                  Launch Live ↗
                </a>
                <a href={gc.githubUrl} target="_blank" rel="noopener noreferrer" aria-label={`View ${gc.title} source code on GitHub (new tab)`} className="t-btn-ghost">
                  Source →
                </a>
              </div>
            </div>
          </div>
        </article>

        {/* BAND D — 05 Recall (8/4 Internship Showcase) */}
        <article id="case-recall" className="scroll-mt-20 border-t border-[#222228] pt-16 sm:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <a
              href={recall.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="lg:col-span-8 relative block aspect-[144/86] rounded-[6px] overflow-hidden border border-[#222228] bg-[#0e0e11] group"
            >
              <Image
                src={recall.image}
                alt={recall.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 62vw"
                className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            </a>
            <div className="lg:col-span-4 space-y-5">
              <div className="space-y-1.5">
                <div className="t-mono text-[11px] uppercase tracking-[0.12em] text-[#ff4d1c]">
                  05 · Internship · {recall.period}
                </div>
                <h3 className="t-heading text-[clamp(1.8rem,3vw,2.6rem)] font-semibold uppercase text-[#f4f4f5]">
                  Recall
                </h3>
                <p className="t-serif-pivot text-[#a1a1aa]">{recall.organization}</p>
              </div>
              <p className="text-[14px] leading-[1.6] text-[#a1a1aa]">{recall.summary}</p>
              <MetricsStrip
                items={[
                  { value: "0.25 ms", label: "Mean Latency" },
                  { value: "~18 MB", label: "RAM Footprint" },
                  { value: "54 / 54", label: "Tests Passing" },
                ]}
              />
              <div className="flex flex-wrap gap-2.5">
                <a href={recall.liveUrl} target="_blank" rel="noopener noreferrer" aria-label="Open live Recall CRM (new tab)" className="t-btn-signal">
                  Launch Live ↗
                </a>
                <a href={recall.repoUrl} target="_blank" rel="noopener noreferrer" aria-label="View Recall source code on GitHub (new tab)" className="t-btn-ghost">
                  Source →
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
