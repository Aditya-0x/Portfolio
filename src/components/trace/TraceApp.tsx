"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { SmoothEngine } from "@/components/trace/SmoothEngine";
import { SmartCursor } from "@/components/trace/SmartCursor";
import { Navbar } from "@/components/trace/Navbar";
import { CommandPalette } from "@/components/trace/CommandPalette";
import { HeroSection } from "@/components/trace/HeroSection";
import { WorkIndex } from "@/components/trace/WorkIndex";
import { CaseStudies } from "@/components/trace/CaseStudies";
import { ArchitectureMatrix } from "@/components/trace/ArchitectureMatrix";
import { CredentialsDossier } from "@/components/trace/CredentialsDossier";
import { ContactStage } from "@/components/trace/ContactStage";
import { MachineView } from "@/components/trace/MachineView";

export function TraceApp() {
  const [mode, setMode] = useState<"human" | "machine">("human");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const velocityRef = useRef({ v: 0, dir: 1 });

  const handleVelocity = useCallback((v: number, dir: number) => {
    velocityRef.current.v = v;
    velocityRef.current.dir = dir;
  }, []);

  const handleJump = useCallback((href: string) => {
    setMode("human");
    window.requestAnimationFrame(() => {
      const target = document.querySelector(href);
      if (!target) return;
      const lenis = (window as unknown as { lenis?: { scrollTo: (t: Element, opts?: object) => void } }).lenis;
      if (lenis) {
        lenis.scrollTo(target, { duration: 0.72 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      window.history.replaceState(null, "", href);
    });
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <SmoothEngine enabled={mode === "human"} onVelocity={handleVelocity}>
      <div className="min-h-screen bg-[#08080a] text-[#f4f4f5] overflow-x-clip">
        <SmartCursor />
        <Navbar
          onOpenPalette={() => setPaletteOpen(true)}
          mode={mode}
          onToggleMode={(m) => {
            setMode(m);
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }}
        />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          onJump={handleJump}
          mode={mode}
          onToggleMode={(m) => {
            setMode(m);
            window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
          }}
        />

        <main id="main-content" tabIndex={-1} className="outline-none">
          {mode === "machine" ? (
            <MachineView onExit={() => setMode("human")} />
          ) : (
            <>
              <HeroSection onOpenPalette={() => setPaletteOpen(true)} onJump={handleJump} />
              <WorkIndex velocityRef={velocityRef} />
              <CaseStudies />
              <ArchitectureMatrix />
              <CredentialsDossier />
              <ContactStage />
            </>
          )}
        </main>
      </div>
    </SmoothEngine>
  );
}
