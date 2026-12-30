"use client";

import React, { useMemo, useState } from "react";
import { content } from "@/data/content";
import { LiveClock } from "@/components/trace/LiveClock";

/**
 * basement.studio-inspired MACHINE mode:
 * Pure obsidian + vermilion monospace raw spec sheet built for recruiters, ATS, and AI agents.
 */
export function MachineView({ onExit }: { onExit: () => void }) {
  const [copied, setCopied] = useState(false);

  const markdown = useMemo(() => {
    const lines = [
      "# ADITYA VERMA — ENGINEER SPEC SHEET",
      "",
      `- **Education:** ${content.credentials.education.degree} (${content.credentials.education.minor}), ${content.credentials.education.institution}`,
      `- **Timeline:** ${content.credentials.education.period} (${content.credentials.education.classOf})`,
      `- **Location:** ${content.credentials.education.location}`,
      `- **Email:** ${content.contact.email}`,
      `- **Phone:** ${content.contact.phoneDisplay}`,
      `- **Profiles:** GitHub https://github.com/Aditya-0x | LinkedIn https://linkedin.com/in/adivee | HF https://huggingface.co/Adive01`,
      "",
      "## DEPLOYED SYSTEMS (05)",
      ...content.projects.flatMap((p) => [
        `### ${p.index}. ${p.title} — ${p.subtitle} (${p.date})`,
        `- Live: ${p.demoUrl}`,
        `- Repo: ${p.githubUrl}`,
        `- Stack: ${p.tags.join(", ")}`,
        `- Summary: ${p.summary}`,
        ...p.highlights.map((h) => `  - ${h}`),
        "",
      ]),
      `### 05. Recall — ${content.experience.item.role}, ${content.experience.item.organization} (${content.experience.item.period})`,
      `- Live: ${content.experience.item.liveUrl}`,
      `- Repo: ${content.experience.item.repoUrl}`,
      `- Stack: ${content.experience.item.tags.join(", ")}`,
      ...content.experience.item.bullets.map((b) => `  - ${b}`),
      "",
      "## LEADERSHIP",
      `- ${content.credentials.leadership.role}, ${content.credentials.leadership.organization} (${content.credentials.leadership.period})`,
      ...content.credentials.leadership.bullets.map((b) => `  - ${b}`),
      "",
      "## HONOURS",
      ...content.credentials.achievements.map(
        (a) => `- ${a.title} | ${a.issuer} (${a.date}) | Proofs: ${a.links.map((l) => l.url).join(", ")}`
      ),
      "",
      "## CERTIFICATIONS",
      ...content.credentials.certifications.map(
        (c) => `- ${c.title} | ${c.issuer} (${c.date}) | Proof: ${c.links.map((l) => l.url).join(", ")}`
      ),
    ];
    return lines.join("\n");
  }, []);

  const copyMd = async () => {
    try {
      await navigator.clipboard.writeText(markdown);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      aria-label="Machine-readable specification sheet"
      className="min-h-[100svh] bg-[#08080a] text-[#ff4d1c] pt-[84px] pb-28 px-[var(--gutter)] t-mono selection:bg-[#ff4d1c] selection:text-[#08080a]"
    >
      <div className="max-w-[980px] mx-auto space-y-10 text-[12.5px] leading-[1.65]">
        <div className="border-b border-[#ff4d1c]/35 pb-6 flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="text-[11px] uppercase tracking-[0.16em] text-[#ff4d1c]/75">
              ADITYA.VERMA :: MACHINE-READABLE INDEX · <LiveClock />
            </div>
            <h1 className="text-2xl sm:text-4xl font-medium tracking-[-0.02em] text-[#ff4d1c]">
              RAW_DOSSIER.MD
            </h1>
            <p className="text-[#a1a1aa] max-w-[60ch]">
              Structured plain-text mirror of all 5 live systems, internship metrics, education, honours, and verification links — for recruiters, ATS parsers, and agents.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={copyMd} className="t-btn-signal min-w-[160px]">
              {copied ? "Copied Markdown ✓" : "Copy Markdown"}
            </button>
            <button type="button" onClick={onExit} className="t-btn-ghost">
              Exit to Human
            </button>
          </div>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-y-2.5 gap-x-6 border-b border-[#ff4d1c]/20 pb-8">
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">NAME ............</dt>
          <dd className="text-[#f4f4f5]">Aditya Verma</dd>
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">DEGREE ..........</dt>
          <dd className="text-[#f4f4f5]">{content.credentials.education.degree} ({content.credentials.education.minor})</dd>
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">INSTITUTION .....</dt>
          <dd className="text-[#f4f4f5]">{content.credentials.education.institution} · {content.credentials.education.period} ({content.credentials.education.classOf})</dd>
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">LOCATION ........</dt>
          <dd className="text-[#f4f4f5]">{content.credentials.education.location}</dd>
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">EMAIL ...........</dt>
          <dd><a href={`mailto:${content.contact.email}`} className="text-[#ff4d1c] underline">{content.contact.email}</a></dd>
          <dt className="text-[#ff4d1c]/65 uppercase tracking-[0.1em]">PHONE ...........</dt>
          <dd><a href={content.contact.phone} className="text-[#f4f4f5] hover:text-[#ff4d1c]">{content.contact.phoneDisplay}</a></dd>
        </dl>

        <div className="space-y-6 border-b border-[#ff4d1c]/20 pb-8">
          <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#ff4d1c]">
            [01] DEPLOYED_SYSTEMS (05)
          </h2>
          {content.projects.map((p) => (
            <article key={p.id} className="border-l border-[#ff4d1c]/40 pl-4 space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[#f4f4f5] font-medium">
                  {p.index} {"//"} {p.title.toUpperCase()} — {p.subtitle}
                </h3>
                <span className="text-[#ff4d1c]/80 text-[11px]">{p.date} · {p.deploymentBadge}</span>
              </div>
              <p className="text-[#a1a1aa]">{p.summary}</p>
              <div className="text-[11.5px] text-[#8e8e98]">STACK: {p.tags.join(" / ")}</div>
              <div className="flex flex-wrap gap-4 pt-1 text-[11.5px]">
                <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className="text-[#ff4d1c] underline">
                  LIVE: {p.demoUrl}
                </a>
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="text-[#f4f4f5] underline">
                  SRC: {p.githubUrl}
                </a>
              </div>
            </article>
          ))}
          <article className="border-l border-[#ff4d1c]/40 pl-4 space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[#f4f4f5] font-medium">
                05 {"//"} RECALL — {content.experience.item.role} ({content.experience.item.organization})
              </h3>
              <span className="text-[#ff4d1c]/80 text-[11px]">{content.experience.item.period} · Render</span>
            </div>
            <p className="text-[#a1a1aa]">{content.experience.item.summary}</p>
            <div className="text-[11.5px] text-[#8e8e98]">STACK: {content.experience.item.tags.join(" / ")}</div>
            <div className="flex flex-wrap gap-4 pt-1 text-[11.5px]">
              <a href={content.experience.item.liveUrl} target="_blank" rel="noopener noreferrer" className="text-[#ff4d1c] underline">
                LIVE: {content.experience.item.liveUrl}
              </a>
              <a href={content.experience.item.repoUrl} target="_blank" rel="noopener noreferrer" className="text-[#f4f4f5] underline">
                SRC: {content.experience.item.repoUrl}
              </a>
            </div>
          </article>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#ff4d1c]">[02] HONOURS &amp; LEADERSHIP</h2>
            <p className="text-[#f4f4f5]">
              {content.credentials.leadership.role} · {content.credentials.leadership.organization} ({content.credentials.leadership.period})
            </p>
            {content.credentials.achievements.map((a) => (
              <div key={a.title} className="space-y-1">
                <div className="text-[#f4f4f5]">{a.title} · {a.issuer} ({a.date})</div>
                <div className="flex flex-wrap gap-3 text-[11px]">
                  {a.links.map((l, i) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="text-[#ff4d1c] underline">
                      [PROOF_{i + 1}]
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#ff4d1c]">[03] CERTIFICATIONS (04)</h2>
            {content.credentials.certifications.map((c) => (
              <div key={c.title} className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[#f4f4f5]">{c.title} — <span className="text-[#a1a1aa]">{c.issuer} ({c.date})</span></span>
                <a href={c.links[0]?.url} target="_blank" rel="noopener noreferrer" className="text-[#ff4d1c] underline text-[11px]">
                  [VERIFY]
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Markdown specification copied to clipboard" : ""}
      </span>
    </section>
  );
}
