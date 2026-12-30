"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { content } from "@/data/content";

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  action: () => void;
}

export function CommandPalette({
  open,
  onClose,
  onJump,
  mode,
  onToggleMode,
}: {
  open: boolean;
  onClose: () => void;
  onJump: (href: string) => void;
  mode: "human" | "machine";
  onToggleMode: (m: "human" | "machine") => void;
}) {
  const [query, setQuery] = useState("");
  const [idx, setIdx] = useState(0);
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = useMemo(
    () => [
      { id: "mv", group: "Systems", label: "01 · Med-Verify Pro", hint: "AWS CloudFront", action: () => onJump("#case-med-verify-pro") },
      { id: "rl", group: "Systems", label: "02 · RepoLens", hint: "Vercel · 850K SSE", action: () => onJump("#case-repolens") },
      { id: "cx", group: "Systems", label: "03 · Cruux", hint: "HF Spaces · Qwen/BART", action: () => onJump("#case-cruux") },
      { id: "kc", group: "Systems", label: "04 · Kinetic Canvas", hint: "C Sockets · GC Lab", action: () => onJump("#case-kinetic-canvas") },
      { id: "rc", group: "Systems", label: "05 · Recall (Internship)", hint: "Java 0.25 ms · Render", action: () => onJump("#case-recall") },
      { id: "idx", group: "Navigate", label: "Selected Work Index", hint: "#work", action: () => onJump("#work") },
      { id: "stk", group: "Navigate", label: "Architecture Matrix", hint: "#stack", action: () => onJump("#stack") },
      { id: "crd", group: "Navigate", label: "Credentials Dossier", hint: "#credentials", action: () => onJump("#credentials") },
      { id: "cnt", group: "Navigate", label: "Contact Stage", hint: "#contact", action: () => onJump("#contact") },
      {
        id: "mode",
        group: "Actions",
        label: mode === "human" ? "Switch to MACHINE Mode (Raw Spec)" : "Switch to HUMAN Mode (Studio)",
        hint: "Toggle view",
        action: () => onToggleMode(mode === "human" ? "machine" : "human"),
      },
      {
        id: "email",
        group: "Actions",
        label: `Copy Email (${content.contact.email})`,
        hint: "Clipboard",
        action: async () => {
          try {
            await navigator.clipboard.writeText(content.contact.email);
            setStatus("Email copied to clipboard");
          } catch {
            setStatus("Could not copy email");
          }
        },
      },
      {
        id: "gh",
        group: "Profiles",
        label: "Open GitHub ↗",
        hint: "Aditya-0x",
        action: () => window.open("https://github.com/Aditya-0x", "_blank", "noopener,noreferrer"),
      },
      {
        id: "li",
        group: "Profiles",
        label: "Open LinkedIn ↗",
        hint: "adivee",
        action: () => window.open("https://linkedin.com/in/adivee", "_blank", "noopener,noreferrer"),
      },
    ],
    [mode, onJump, onToggleMode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.label.toLowerCase().includes(q) ||
        i.group.toLowerCase().includes(q) ||
        i.hint.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setQuery("");
        setIdx(0);
        setStatus("");
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setIdx((i) => Math.min(filtered.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter" && filtered[idx]) {
        e.preventDefault();
        const chosen = filtered[idx];
        chosen.action();
        if (chosen.id !== "email") {
          setQuery("");
          setIdx(0);
          onClose();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, filtered, idx, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      className="fixed inset-0 z-[99995] flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        className="absolute inset-0 bg-[#08080a]/78 backdrop-blur-sm"
        onClick={() => {
          setQuery("");
          setIdx(0);
          setStatus("");
          onClose();
        }}
      />
      <div className="relative z-10 w-full max-w-[560px] t-bezel t-specular-top rounded-[6px] shadow-[0_28px_80px_rgba(0,0,0,0.72)] overflow-hidden">
        <div className="flex items-center gap-3 px-4 border-b border-[#222228] focus-within:border-b-[#ff4d1c]/70 transition-colors">
          <span className="t-mono text-[12px] text-[#ff4d1c]" aria-hidden="true">
            &gt;
          </span>
          <input
            id="command-palette-input"
            name="command-palette-query"
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIdx(0);
            }}
            placeholder="Jump to a system, lab, credential, or action..."
            aria-label="Filter commands"
            className="w-full min-h-[52px] bg-transparent text-[14px] text-[#f4f4f5] placeholder:text-[#8e8e98] focus:outline-none focus-visible:outline-none"
          />
          <kbd className="t-kbd">ESC</kbd>
        </div>

        <ul role="listbox" aria-label="Commands" data-lenis-prevent className="t-scroll max-h-[52vh] overflow-y-auto py-2">
          {filtered.length === 0 && (
            <li className="px-4 py-6 text-center t-mono text-[12px] text-[#8e8e98]">
              No matching commands
            </li>
          )}
          {filtered.map((item, i) => (
            <li key={item.id} role="option" aria-selected={i === idx}>
              <button
                type="button"
                onMouseEnter={() => setIdx(i)}
                onClick={() => {
                  item.action();
                  if (item.id !== "email") {
                    setQuery("");
                    setIdx(0);
                    onClose();
                  }
                }}
                className={`w-full px-4 py-2.5 min-h-[44px] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                  i === idx ? "bg-[#18181d] text-[#f4f4f5]" : "text-[#a1a1aa]"
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className={`w-1 h-4 ${i === idx ? "bg-[#ff4d1c]" : "bg-transparent"}`} aria-hidden="true" />
                  <span className="text-[13.5px] truncate">{item.label}</span>
                </span>
                <span className="t-mono text-[11px] text-[#8e8e98] shrink-0">{item.hint}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="px-4 py-2.5 border-t border-[#222228] bg-[#0e0e11] flex items-center justify-between t-mono text-[10.5px] text-[#8e8e98]">
          <span>
            {status ? (
              <span className="text-[#34d399]" role="status" aria-live="polite">
                {status}
              </span>
            ) : (
              "Use ↑ ↓ to select · Enter to execute"
            )}
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <kbd className="t-kbd">↵</kbd> Open
          </span>
        </div>
      </div>
    </div>
  );
}
