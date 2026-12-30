"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";

const BIBTEX = `@engineer{verma2028,
  author    = "Aditya Verma",
  degree    = "B.Tech CSE (Minor: AI & ML)",
  school    = "Lovely Professional University",
  timeline  = "Aug 2024 -- Present (Class of 2028)",
  languages = "Java, Python, TypeScript, C, C++, SQL",
  email     = "adive00001@gmail.com",
  url       = "https://portfolio-tan-eight-37.vercel.app"
}`;

function getRank(title: string): string {
  if (/18th/i.test(title)) return "18th";
  if (/finalist/i.test(title)) return "Finalist";
  return "Honour";
}

/**
 * Architectural Bone #F2F0EA Asymmetric 4/8 Credentials Dossier:
 * - Pre-cropped `public/aditya-portrait-clean.jpg` (zero ceiling spotlights!)
 * - Curved scroll-morphing top edge rising cleanly out of obsidian `#08080a`
 * - WCAG AA inks: #101012 (16.7:1), #4a4a50 (7.7:1), #5c5c63 (5.8:1), #b92b08 (5.4:1)
 * - All 9 Google Drive proof links 1-click visible with unique descriptive aria-labels
 * - Single collapsed native <details> BibTeX row + aria-live copy confirmation
 */
export function CredentialsDossier() {
  const { credentials } = content;
  const wrapRef = useRef<HTMLElement>(null);
  const [copyStatus, setCopyStatus] = useState<"" | "copied" | "error">("");

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { borderTopLeftRadius: "32px", borderTopRightRadius: "32px" },
        {
          borderTopLeftRadius: "0px",
          borderTopRightRadius: "0px",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 40%",
            scrub: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BIBTEX);
      setCopyStatus("copied");
      window.setTimeout(() => setCopyStatus(""), 1800);
    } catch {
      setCopyStatus("error");
      window.setTimeout(() => setCopyStatus(""), 2400);
    }
  };

  return (
    <section
      id="credentials"
      ref={wrapRef}
      data-surface="bone"
      aria-labelledby="credentials-title"
      className="relative z-10 bg-[#f2f0ea] text-[#101012] py-20 sm:py-28 px-[var(--gutter)] scroll-mt-14 overflow-x-clip"
    >
      <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-0 items-start">
        {/* LEFT 4 COLS — Pre-cropped spotlight-free portrait + Education + Leadership */}
        <aside className="lg:col-span-4 lg:pr-10 lg:border-r lg:border-[#cfcbc1] space-y-8">
          <div className="relative w-full max-w-[290px] aspect-[4/5] rounded-[6px] overflow-hidden bg-[#e8e5dd]">
            <Image
              src="/aditya-portrait-clean.jpg"
              alt="Portrait of Aditya Verma"
              fill
              sizes="(max-width: 1024px) 290px, 310px"
              className="object-cover object-top"
            />
          </div>

          <div className="space-y-1.5">
            <h3 className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#b92b08] font-medium">
              Education
            </h3>
            <p className="text-[16.5px] font-semibold text-[#101012] leading-snug">
              {credentials.education.institution}
            </p>
            <p className="t-serif-pivot text-[17px] text-[#101012] block">
              {credentials.education.degree}
            </p>
            <p className="text-[13.5px] text-[#4a4a50]">{credentials.education.minor}</p>
            <p className="t-mono text-[11px] text-[#5c5c63] pt-1 leading-relaxed">
              {credentials.education.location}
              <br />
              {credentials.education.period} · {credentials.education.classOf}
            </p>
          </div>

          <div className="h-px bg-[#cfcbc1]" />

          <div className="space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#b92b08] font-medium">
                Leadership
              </h3>
              <span className="t-mono text-[11px] uppercase text-[#5c5c63]">
                {credentials.leadership.period}
              </span>
            </div>
            <p className="text-[16px] font-semibold text-[#101012]">
              {credentials.leadership.role}
            </p>
            <p className="text-[13px] text-[#5c5c63]">{credentials.leadership.organization}</p>
            <ul className="space-y-1.5 text-[13.5px] text-[#4a4a50] leading-[1.52] pt-1">
              {credentials.leadership.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>
          </div>
        </aside>

        {/* RIGHT 8 COLS — Masthead + Honours + Certifications + Collapsed BibTeX */}
        <div className="lg:col-span-8 lg:pl-12 space-y-10">
          <header className="space-y-2">
            <div className="t-mono text-[11px] uppercase tracking-[0.16em] text-[#b92b08]">
              04 / Verified Record · 2024–2028
            </div>
            <h2
              id="credentials-title"
              className="t-display text-[clamp(2.6rem,5.4vw,4.7rem)] font-semibold uppercase text-[#101012]"
            >
              Credentials
            </h2>
            <p className="t-serif-pivot text-2xl sm:text-[26px] text-[#4a4a50] block">
              Track record, verified.
            </p>
          </header>

          <div className="h-px bg-[#cfcbc1]" />

          {/* HONOURS — 2 unboxed vermilion-ticked rows, all 5 Drive links 1-click visible */}
          <div className="space-y-3">
            <h3 className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#b92b08] font-medium">
              Honours
            </h3>
            <ul className="divide-y divide-[#cfcbc1]">
              {credentials.achievements.map((a) => (
                <li key={a.title} className="py-5 first:pt-1 border-l-2 border-l-[#b92b08] pl-5">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                    <div className="sm:col-span-3">
                      <span className="t-serif-pivot text-[30px] sm:text-[34px] text-[#101012]">
                        {getRank(a.title)}
                      </span>
                    </div>
                    <div className="sm:col-span-9 space-y-1.5">
                      <h4 className="text-[17px] font-semibold text-[#101012] leading-snug">
                        {a.title}
                      </h4>
                      <p className="t-mono text-[11px] uppercase tracking-[0.08em] text-[#5c5c63]">
                        {a.issuer} · {a.date}
                      </p>
                      <p className="text-[13.5px] text-[#4a4a50] leading-[1.52] max-w-[60ch]">
                        {a.detail}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                        {a.links.map((l, li) => (
                          <a
                            key={l.url}
                            href={l.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="VERIFY"
                            aria-label={`${a.title}, Certificate ${li + 1} of ${a.links.length} (opens in new tab)`}
                            className="t-link-bone min-h-[44px] sm:min-h-[30px] t-mono text-[12px] text-[#101012] hover:text-[#b92b08]"
                          >
                            <span>{l.label}</span>
                            <span className="opacity-55" aria-hidden="true">↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-[#cfcbc1]" />

          {/* CERTIFICATIONS — 4 flat hairline rows, all 4 Drive links 1-click visible */}
          <div className="space-y-2">
            <h3 className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#b92b08] font-medium mb-3">
              Certifications
            </h3>
            <ul className="divide-y divide-[#cfcbc1]">
              {credentials.certifications.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.links[0]?.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VERIFY"
                    aria-label={`${c.title}, ${c.issuer} certificate, ${c.date} (opens in new tab)`}
                    className="group -mx-3 px-3 py-3 min-h-[44px] flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-4 hover:bg-[#e8e5dd]/80 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-5 min-w-0">
                      <span className="t-mono text-[11px] uppercase tracking-[0.06em] text-[#5c5c63] sm:w-[76px] shrink-0">
                        {c.date}
                      </span>
                      <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="text-[14.5px] font-semibold text-[#101012] group-hover:text-[#b92b08] transition-colors">
                          {c.title}
                        </span>
                        <span className="text-[13px] text-[#5c5c63]">{c.issuer}</span>
                      </span>
                    </div>
                    <span className="t-link-bone t-mono text-[12px] text-[#101012] group-hover:text-[#b92b08] shrink-0">
                      <span>Verify</span>
                      <span aria-hidden="true" className="opacity-55 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                        ↗
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="h-px bg-[#cfcbc1]" />

          {/* Collapsed BibTeX row — Copy button kept as sibling of <summary> for valid HTML/a11y */}
          <div className="relative">
            <details className="t-details">
              <summary className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-2 pr-[144px] min-h-[44px] t-mono text-[11.5px] text-[#5c5c63] select-none">
                <span className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 min-w-0">
                  <span className="text-[#101012] font-medium shrink-0">CITATION.BIB</span>
                  <span className="hidden sm:inline opacity-40" aria-hidden="true">·</span>
                  <span className="break-all">@engineer{"{"}verma2028{"}"}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[#101012] hover:text-[#b92b08] shrink-0">
                  Preview <span className="t-caret" aria-hidden="true">▾</span>
                </span>
              </summary>
              <div className="t-details-body pt-3">
                <pre className="p-4 bg-[#e8e5dd] border border-[#cfcbc1] t-mono text-[11.5px] leading-[1.55] text-[#101012] whitespace-pre-wrap break-words rounded-none">
                  {BIBTEX}
                </pre>
              </div>
            </details>
            <button
              type="button"
              data-cursor="COPY"
              onClick={handleCopy}
              className="t-btn-bone min-w-[122px] absolute top-0.5 right-0"
            >
              {copyStatus === "copied" ? "Copied ✓" : copyStatus === "error" ? "Failed" : "Copy BibTeX"}
            </button>
          </div>
          <span role="status" aria-live="polite" className="sr-only">
            {copyStatus === "copied" ? "BibTeX citation copied to clipboard" : copyStatus === "error" ? "Could not copy BibTeX citation" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}
