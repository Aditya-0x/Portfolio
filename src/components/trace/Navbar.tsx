"use client";

import React, { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "cases", label: "Cases", href: "#cases" },
  { id: "stack", label: "Stack", href: "#stack" },
  { id: "credentials", label: "Credentials", href: "#credentials" },
  { id: "contact", label: "Contact", href: "#contact" },
];

const RULER_TICKS = Array.from({ length: 13 });

export function Navbar({
  onOpenPalette,
  mode,
  onToggleMode,
}: {
  onOpenPalette: () => void;
  mode: "human" | "machine";
  onToggleMode: (m: "human" | "machine") => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [onBone, setOnBone] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      const docH = Math.max(1, document.documentElement.scrollHeight - vh);
      setProgress(Math.min(1, Math.max(0, window.scrollY / docH)));
      setScrolled(window.scrollY > 40);

      let current = "";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= vh * 0.4 && r.bottom >= vh * 0.2) current = link.id;
      }
      setActive(current);

      const boneEl = document.getElementById("credentials");
      const contactEl = document.getElementById("contact");
      const inContact = contactEl ? contactEl.getBoundingClientRect().top <= 56 : false;
      if (boneEl && !inContact) {
        const r = boneEl.getBoundingClientRect();
        setOnBone(r.top <= 36 && r.bottom >= 52);
      } else {
        setOnBone(false);
      }
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [mode]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && menuPanelRef.current) {
        const els = menuPanelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      prev?.focus?.();
    };
  }, [menuOpen]);

  const surfaceClass =
    mode === "machine"
      ? "bg-[#08080a]/92 border-b border-[#ff4d1c]/35 text-[#f4f4f5]"
      : onBone
      ? "bg-[#f2f0ea]/90 backdrop-blur-md border-b border-[#cfcbc1] text-[#101012]"
      : scrolled
      ? "bg-[#08080a]/84 backdrop-blur-md border-b border-[#222228] text-[#f4f4f5]"
      : "bg-transparent border-b border-transparent text-[#f4f4f5]";

  const mutedInk = onBone ? "text-[#5c5c63]" : "text-[#8e8e98]";
  const accentInk = onBone ? "text-[#b92b08]" : "text-[#ff4d1c]";

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[56px] px-[var(--gutter)] flex items-center justify-between transition-[background-color,border-color,color] duration-250 ${surfaceClass}`}
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 t-mono text-[12px] font-medium uppercase tracking-[0.1em] min-h-[44px]"
          onClick={(e) => {
            if (mode === "machine") {
              e.preventDefault();
              onToggleMode("human");
            }
          }}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${onBone ? "bg-[#b92b08]" : "bg-[#ff4d1c]"}`} aria-hidden="true" />
          <span>AV</span>
          <span className={`${mutedInk} hidden sm:inline`}>
            Systems<sup className={`ml-0.5 text-[9.5px] ${accentInk}`}>5</sup>
          </span>
        </a>

        {/* Centered Aristide/Rauno tick-ruler scrub indicator (desktop, human mode) */}
        {mode === "human" && (
          <div
            aria-hidden="true"
            className={`hidden xl:flex relative items-center gap-[7px] transition-opacity duration-250 ${
              scrolled ? "opacity-100" : "opacity-45"
            }`}
          >
            {RULER_TICKS.map((_, i) => (
              <span
                key={i}
                className={`w-[1px] ${i % 4 === 0 ? "h-[9px]" : "h-[5px]"} ${
                  onBone ? "bg-[#101012]/30" : "bg-[#f4f4f5]/28"
                }`}
              />
            ))}
            <span
              className={`absolute left-0 top-1/2 w-[5px] h-[14px] border ${
                onBone ? "border-[#b92b08] bg-[#b92b08]/15" : "border-[#ff4d1c] bg-[#ff4d1c]/20"
              }`}
              style={{
                transform: `translate3d(${progress * (RULER_TICKS.length - 1) * 8 - 2}px, -50%, 0)`,
              }}
            />
          </div>
        )}

        <div className="flex items-center gap-3 sm:gap-5">
          {mode === "human" && (
            <nav aria-label="Main navigation" className="hidden md:block">
              <ul className="t-nav-list flex items-center gap-6">
                {NAV_LINKS.map((l) => (
                  <li key={l.id}>
                    <a
                      href={l.href}
                      className={`inline-flex items-center min-h-[36px] t-mono text-[11.5px] uppercase tracking-[0.09em] transition-colors ${
                        active === l.id ? accentInk : "hover:opacity-100"
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          {/* Real Raycast Cmd+K trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open command palette (Ctrl+K or Command+K)"
            className={`hidden sm:inline-flex items-center gap-2 min-h-[34px] px-2.5 rounded-[2px] border t-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer ${
              onBone
                ? "border-[#cfcbc1] text-[#101012] hover:border-[#b92b08] hover:text-[#b92b08]"
                : "border-[#32323a] text-[#a1a1aa] hover:border-[#ff4d1c] hover:text-[#f4f4f5]"
            }`}
          >
            <span>Jump</span>
            <kbd className={`px-1 py-0.5 text-[10px] leading-none border ${onBone ? "border-[#cfcbc1] text-[#4a4a50]" : "border-[#32323a] text-[#8e8e98]"}`}>
              ⌘K
            </kbd>
          </button>

          {/* Mobile 44x44px menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            className={`md:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-2.5 border t-mono text-[11px] uppercase tracking-[0.1em] cursor-pointer ${
              onBone ? "border-[#cfcbc1] text-[#101012]" : "border-[#32323a] text-[#f4f4f5]"
            }`}
          >
            Menu
          </button>
        </div>
      </header>

      {/* Bottom-center persistent HUMAN | MACHINE pill toggle (basement.studio signature!) */}
      <div
        role="group"
        aria-label="Switch portfolio view mode"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50 inline-flex items-center p-0.5 rounded-full bg-[#0e0e11]/92 backdrop-blur-md border border-[#32323a] shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
      >
        <button
          type="button"
          aria-pressed={mode === "human"}
          onClick={() => onToggleMode("human")}
          className={`px-3.5 min-h-[34px] sm:min-h-[30px] rounded-full t-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer ${
            mode === "human" ? "bg-[#f4f4f5] text-[#08080a] font-medium" : "text-[#a1a1aa] hover:text-[#f4f4f5]"
          }`}
        >
          Human
        </button>
        <button
          type="button"
          aria-pressed={mode === "machine"}
          onClick={() => onToggleMode("machine")}
          className={`px-3.5 min-h-[34px] sm:min-h-[30px] rounded-full t-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors cursor-pointer flex items-center gap-1.5 ${
            mode === "machine" ? "bg-[#ff4d1c] text-[#08080a] font-medium" : "text-[#a1a1aa] hover:text-[#f4f4f5]"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${mode === "machine" ? "bg-[#08080a]" : "bg-[#ff4d1c]"}`}
            aria-hidden="true"
          />
          Machine
        </button>
      </div>

      {/* Full-screen mobile drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-[99990] md:hidden transition-[visibility] duration-250 ${
          menuOpen ? "visible pointer-events-auto" : "invisible pointer-events-none"
        }`}
      >
        <div
          onClick={() => setMenuOpen(false)}
          className={`absolute inset-0 bg-[#08080a]/92 backdrop-blur-md transition-opacity duration-200 ${
            menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />
        <aside
          ref={menuPanelRef}
          className={`relative z-10 w-full h-full flex flex-col justify-between p-6 transition-transform duration-280 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? "translate-y-0" : "-translate-y-4"
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#222228] pb-4">
            <span className="t-mono text-[12px] uppercase tracking-[0.12em] text-[#ff4d1c]">
              Index · 05 Systems
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setMenuOpen(false)}
              className="t-btn-ghost !min-h-[44px]"
            >
              Close Esc
            </button>
          </div>
          <nav aria-label="Mobile sections" className="my-auto">
            <ul className="divide-y divide-[#222228]">
              {NAV_LINKS.map((l, i) => (
                <li key={l.id}>
                  <a
                    href={l.href}
                    onClick={() => {
                      onToggleMode("human");
                      setMenuOpen(false);
                    }}
                    className="flex items-baseline justify-between py-5 min-h-[56px] text-[#f4f4f5]"
                  >
                    <span className="t-display text-3xl uppercase">{l.label}</span>
                    <span className="t-mono text-[11px] text-[#ff4d1c]">0{i + 1}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="border-t border-[#222228] pt-4 flex items-center justify-between t-mono text-[11px] text-[#a1a1aa]">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="min-h-[44px] text-[#f4f4f5]"
            >
              Open Command Palette →
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
