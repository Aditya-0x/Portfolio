"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { content } from "@/data/content";

interface IndexItem {
  id: string;
  index: string;
  title: string;
  role: string;
  date: string;
  badge: string;
  image: string;
  imageAlt: string;
  href: string;
  tag?: string;
}

const INDEX_ITEMS: IndexItem[] = [
  ...content.projects.map((p) => ({
    id: p.id,
    index: p.index,
    title: p.title,
    role: p.role,
    date: p.date,
    badge: p.deploymentBadge,
    image: p.image,
    imageAlt: p.imageAlt,
    href: `#case-${p.id}`,
  })),
  {
    id: "recall",
    index: "05",
    title: "Recall",
    role: "Pure Java CRM",
    date: content.experience.item.period,
    badge: "Render",
    image: content.experience.item.image,
    imageAlt: content.experience.item.imageAlt,
    href: "#case-recall",
    tag: "Internship · EduNiketan",
  },
];

const MARQUEE_WORDS = [
  "MED-VERIFY PRO",
  "REPOLENS",
  "CRUUX",
  "KINETIC CANVAS",
  "RECALL",
];

export function WorkIndex({ velocityRef }: { velocityRef: React.MutableRefObject<{ v: number; dir: number }> }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Velocity-reactive typographic marquee driven strictly by Lenis velocity ref (zero setState!)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let x = 0;
    let smoothScale = 1;

    const tick = () => {
      const { v, dir } = velocityRef.current;
      const targetScale = (dir === -1 ? -1 : 1) * (1 + Math.min(2.2, Math.abs(v) * 0.16));
      smoothScale += (targetScale - smoothScale) * 0.08;
      x -= 0.032 * smoothScale;
      if (x <= -50) x += 50;
      if (x > 0) x -= 50;
      const skew = Math.max(-3.5, Math.min(3.5, v * -0.14));
      track.style.transform = `translate3d(${x.toFixed(3)}%, 0, 0) skewX(${skew.toFixed(2)}deg)`;
      velocityRef.current.v *= 0.92;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          if (!raf) raf = requestAnimationFrame(tick);
        } else if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(track);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [velocityRef]);

  // Dual-speed floating magnetic preview window (Dennis Snellenberg signature!)
  useEffect(() => {
    const list = listRef.current;
    const flt = floatRef.current;
    const bdg = badgeRef.current;
    if (!list || !flt || !bdg) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(flt, { xPercent: -50, yPercent: -50, scale: 0.9 });
      gsap.set(bdg, { xPercent: -50, yPercent: -50, scale: 0.5 });
      const fx = gsap.quickTo(flt, "x", { duration: 0.36, ease: "power3.out" });
      const fy = gsap.quickTo(flt, "y", { duration: 0.36, ease: "power3.out" });
      const fr = gsap.quickTo(flt, "rotation", { duration: 0.25, ease: "power3.out" });
      const bx = gsap.quickTo(bdg, "x", { duration: 0.22, ease: "power3.out" });
      const by = gsap.quickTo(bdg, "y", { duration: 0.22, ease: "power3.out" });
      let lastX = 0;
      let initialized = false;
      let idleTimer: number | undefined;

      const onMove = (e: MouseEvent) => {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const halfW = (flt.offsetWidth || 380) / 2;
        const halfH = (flt.offsetHeight || 227) / 2;
        const cx = Math.max(halfW + 24, Math.min(window.innerWidth - halfW - 24, e.clientX));
        const cy = Math.max(halfH + 76, Math.min(window.innerHeight - halfH - 76, e.clientY));
        if (!initialized) {
          gsap.set([flt, bdg], { x: cx, y: cy });
          initialized = true;
        }
        fx(cx);
        fy(cy);
        bx(cx);
        by(cy);
        fr(Math.max(-3, Math.min(3, dx * 0.08)));
        if (idleTimer) window.clearTimeout(idleTimer);
        idleTimer = window.setTimeout(() => fr(0), 120);
      };

      list.addEventListener("mousemove", onMove, { passive: true });
      return () => {
        if (idleTimer) window.clearTimeout(idleTimer);
        list.removeEventListener("mousemove", onMove);
      };
    });

    return () => ctx.revert();
  }, []);

  // Animate floating preview & badge scale strictly via GSAP so it never collides with translate/xPercent
  useEffect(() => {
    const flt = floatRef.current;
    const bdg = badgeRef.current;
    if (!flt || !bdg) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const active = hoveredIdx !== null;
    gsap.to(flt, { scale: active ? 1 : 0.9, duration: 0.25, ease: "power3.out", overwrite: "auto" });
    gsap.to(bdg, { scale: active ? 1 : 0.5, duration: 0.2, ease: "power3.out", overwrite: "auto" });
  }, [hoveredIdx]);

  return (
    <section
      id="work"
      aria-label="Selected Work Index"
      className="relative z-10 -mt-8 rounded-t-[24px] sm:rounded-t-[32px] bg-[#0e0e11] border-t border-[#222228] pt-10 pb-20 sm:pb-24 overflow-x-clip scroll-mt-14"
    >
      {/* Velocity-reactive typographic marquee */}
      <div className="overflow-hidden border-y border-[#222228] py-4 mb-16 sm:mb-20 select-none" aria-hidden="true">
        <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_WORDS.map((w) => (
                <span key={`${dup}-${w}`} className="inline-flex items-center">
                  <span className="t-display text-[clamp(1.6rem,3.6vw,3.1rem)] font-medium uppercase text-[#f4f4f5]/20 px-6">
                    {w}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Section eyebrow + heading */}
      <div className="px-[var(--gutter)] mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="t-mono text-[11px] uppercase tracking-[0.14em] text-[#ff4d1c]">
            01 / Selected Work Index
          </div>
          <h2 className="t-heading text-[clamp(2.2rem,5vw,4.6rem)] font-semibold uppercase text-[#f4f4f5]">
            Five <span className="t-serif-pivot lowercase font-normal text-[#f4f4f5]">shipped</span> systems
          </h2>
        </div>
        <p className="t-mono text-[11px] uppercase tracking-[0.1em] text-[#8e8e98]">
          <span className="hidden md:inline">Hover row to preview · Click to study ↓</span>
          <span className="md:hidden">Tap system to study ↓</span>
        </p>
      </div>

      {/* Full-width hairline-ruled giant typographic index */}
      <div
        ref={listRef}
        onMouseLeave={() => setHoveredIdx(null)}
        className="relative px-[var(--gutter)]"
      >
        <ul className="border-t border-[#222228] divide-y divide-[#222228]">
          {INDEX_ITEMS.map((item, i) => {
            const dimmed = hoveredIdx !== null && hoveredIdx !== i;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onMouseEnter={() => setHoveredIdx(i)}
                  onFocus={() => setHoveredIdx(i)}
                  onBlur={() => setHoveredIdx(null)}
                  className={`group -mx-[var(--gutter)] px-[var(--gutter)] py-6 sm:py-8 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-[opacity,background-color] duration-200 ${
                    dimmed ? "opacity-35" : "opacity-100"
                  } hover:bg-[#141418]`}
                >
                  <div className="flex items-baseline gap-4 sm:gap-7 min-w-0 group-hover:translate-x-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <span className="t-mono text-[12px] text-[#ff4d1c] shrink-0">{item.index}</span>
                    <span className="t-display text-[clamp(2rem,5.2vw,4.7rem)] font-medium uppercase text-[#f4f4f5] truncate">
                      {item.title}
                    </span>
                    {item.tag && (
                      <span className="hidden lg:inline-block t-mono text-[10.5px] uppercase tracking-[0.1em] px-2 py-0.5 border border-[#32323a] text-[#a1a1aa] shrink-0">
                        {item.tag}
                      </span>
                    )}
                  </div>

                  {/* Mobile inline thumbnail (zero hover dependency!) */}
                  <div className="md:hidden relative w-full aspect-[144/86] rounded-[6px] overflow-hidden border border-[#222228] bg-[#08080a]">
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 380px"
                      className="object-contain object-center"
                    />
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-x-4 gap-y-1 shrink-0 group-hover:-translate-x-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                    <span className="text-[13.5px] text-[#f4f4f5]">{item.role}</span>
                    <span className="t-mono text-[11px] uppercase tracking-[0.08em] text-[#8e8e98]">
                      {item.badge} · {item.date}
                    </span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="border-t border-[#222228]" />
      </div>

      {/* Desktop dual-speed floating screenshot preview (exact native 144/86 aspect!) */}
      <div
        ref={floatRef}
        aria-hidden="true"
        className={`hidden md:block fixed top-0 left-0 z-40 pointer-events-none w-[clamp(300px,27vw,410px)] aspect-[144/86] rounded-[6px] overflow-hidden border border-[#32323a] bg-[#08080a] shadow-[0_28px_72px_rgba(0,0,0,0.75)] transition-opacity duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hoveredIdx !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        <div
          className="w-full h-full transition-transform duration-450 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `translate3d(0, -${(hoveredIdx ?? 0) * 100}%, 0)`,
          }}
        >
          {INDEX_ITEMS.map((item) => (
            <div key={`prev-${item.id}`} className="relative w-full h-full shrink-0 bg-[#08080a]">
              <Image
                src={item.image}
                alt=""
                fill
                sizes="410px"
                className="object-contain object-center"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Faster-lerping centered vermilion View badge */}
      <div
        ref={badgeRef}
        aria-hidden="true"
        className={`hidden md:flex fixed top-0 left-0 z-[41] pointer-events-none w-[68px] h-[68px] rounded-full bg-[#ff4d1c] text-[#08080a] items-center justify-center t-mono text-[11px] font-semibold uppercase tracking-[0.08em] transition-opacity duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hoveredIdx !== null ? "opacity-100" : "opacity-0"
        }`}
      >
        View ↗
      </div>
    </section>
  );
}
