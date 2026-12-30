"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";
import { FooterFieldCanvas } from "@/components/trace/FooterFieldCanvas";
import { LiveClock } from "@/components/trace/LiveClock";
import { Magnetic } from "@/components/trace/Magnetic";

export function ContactStage() {
  const { contact, meta } = content;
  const footerRef = useRef<HTMLElement>(null);
  const [name, setName] = useState("");
  const [topic, setTopic] = useState("");
  const [note, setNote] = useState("");
  const [urlStatus, setUrlStatus] = useState<"" | "copied" | "error">("");
  const [emailStatus, setEmailStatus] = useState<"" | "copied" | "error">("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const el = footerRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: "inset(6% 2.5% 0% 2.5% round 24px 24px 0px 0px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px 0px 0px 0px)",
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            end: "top 38%",
            scrub: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const copy = async (
    value: string,
    setter: React.Dispatch<React.SetStateAction<"" | "copied" | "error">>
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setter("copied");
      window.setTimeout(() => setter(""), 1800);
    } catch {
      setter("error");
      window.setTimeout(() => setter(""), 2400);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(topic.trim() || "Engineering / Internship Inquiry");
    const body = encodeURIComponent(
      `${name.trim() ? `From: ${name.trim()}\n\n` : ""}${
        note.trim() || "Hi Aditya, I saw your portfolio and would like to connect."
      }`
    );
    setNotice("Opening your email app...");
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    window.setTimeout(() => setNotice(""), 3000);
  };

  const liveMsg =
    emailStatus === "copied"
      ? "Email copied to clipboard"
      : urlStatus === "copied"
      ? "Portfolio URL copied to clipboard"
      : notice;

  return (
    <footer
      id="contact"
      ref={footerRef}
      aria-label="Contact Stage"
      className="relative z-20 bg-[#08080a] text-[#f4f4f5] min-h-[94svh] pt-24 sm:pt-32 pb-24 sm:pb-16 px-[var(--gutter)] flex flex-col justify-between overflow-hidden scroll-mt-14"
    >
      <FooterFieldCanvas targetSelector="#contact-orb" />

      <div className="relative z-10 max-w-[1380px] w-full mx-auto space-y-16">
        {/* Dennis Snellenberg-caliber headline + inline portrait + giant magnetic circular CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-12 border-b border-[#222228]">
          <div className="space-y-4">
            <div className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#ff4d1c]">
              05 / Contact · Open for Internships &amp; Collabs
            </div>
            <h2 className="t-display text-[clamp(2.8rem,7.8vw,7rem)] font-semibold uppercase text-[#f4f4f5]">
              <span className="inline-flex items-center gap-3 sm:gap-5 flex-wrap">
                <span className="relative w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full overflow-hidden border border-[#32323a] shrink-0">
                  <Image
                    src="/aditya-portrait-clean.jpg"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover object-[50%_30%]"
                  />
                </span>
                <span>Let&apos;s build</span>
              </span>
              <br />
              <span className="t-serif-pivot lowercase font-normal text-[#f4f4f5]">something real.</span>
            </h2>
          </div>

          <Magnetic strength={12} innerStrength={6} className="shrink-0 self-start lg:self-end">
            <a
              id="contact-orb"
              href={`mailto:${contact.email}`}
              data-cursor="EMAIL"
              className="w-[140px] h-[140px] sm:w-[164px] sm:h-[164px] rounded-full bg-[#ff4d1c] text-[#08080a] hover:bg-[#ff6033] transition-colors flex items-center justify-center gap-1 whitespace-nowrap text-center t-mono text-[12px] font-semibold uppercase tracking-[0.1em] shadow-[0_18px_50px_rgba(255,77,28,0.22)]"
            >
              <span>Let&apos;s talk</span>
              <span className="text-[12px] opacity-80" aria-hidden="true">↗</span>
            </a>
          </Magnetic>
        </div>

        {/* Honest 3-field underline mailto composer */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="c-name" className="block t-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8e98]">
              Name
            </label>
            <input
              id="c-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full min-h-[44px] bg-transparent border-b border-[#32323a] focus:border-[#ff4d1c] text-[15px] text-[#f4f4f5] placeholder:text-[#8e8e98]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c]"
            />
          </div>
          <div className="md:col-span-3 space-y-1.5">
            <label htmlFor="c-topic" className="block t-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8e98]">
              Topic / Role
            </label>
            <input
              id="c-topic"
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="SWE Intern / Project"
              className="w-full min-h-[44px] bg-transparent border-b border-[#32323a] focus:border-[#ff4d1c] text-[15px] text-[#f4f4f5] placeholder:text-[#8e8e98]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c]"
            />
          </div>
          <div className="md:col-span-4 space-y-1.5">
            <label htmlFor="c-note" className="block t-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8e8e98]">
              Note (opens your email app)
            </label>
            <input
              id="c-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Brief message or link..."
              className="w-full min-h-[44px] bg-transparent border-b border-[#32323a] focus:border-[#ff4d1c] text-[15px] text-[#f4f4f5] placeholder:text-[#8e8e98]/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff4d1c]"
            />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="t-btn-signal w-full">
              Compose →
            </button>
          </div>
        </form>

        {/* Direct contact utility pills */}
        <div className="flex flex-wrap items-center gap-3">
          <a href={`mailto:${contact.email}`} className="t-btn-ghost break-all">
            {contact.email}
          </a>
          <button
            type="button"
            onClick={() => copy(contact.email, setEmailStatus)}
            className="t-btn-ghost min-w-[126px]"
          >
            {emailStatus === "copied" ? "Copied ✓" : emailStatus === "error" ? "Failed" : "Copy Email"}
          </button>
          <a href={contact.phone} className="t-btn-ghost">
            {contact.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => copy(meta.siteUrl, setUrlStatus)}
            className="t-btn-ghost min-w-[114px]"
          >
            {urlStatus === "copied" ? "Copied ✓" : urlStatus === "error" ? "Failed" : "Copy URL"}
          </button>
        </div>
      </div>

      <span role="status" aria-live="polite" className="sr-only">
        {liveMsg}
      </span>

      {/* Minimal architectural bottom colophon */}
      <div className="relative z-10 max-w-[1380px] w-full mx-auto mt-16 pt-6 border-t border-[#222228] grid grid-cols-1 sm:grid-cols-3 gap-5 t-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8e98]">
        <div>
          <span className="text-[#f4f4f5]">© 2026 Aditya Verma</span> · Phagwara, Punjab
        </div>
        <div className="sm:text-center">
          Local Time · <LiveClock className="text-[#f4f4f5]" />
        </div>
        <div className="flex flex-wrap sm:justify-end gap-x-5 gap-y-2 text-[#f4f4f5]">
          {contact.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="t-link min-h-[32px] hover:text-[#ff4d1c]"
            >
              {s.name} <span className="opacity-55" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
