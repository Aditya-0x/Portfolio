"use client";

import React, { useRef, useState } from "react";

/* -------------------------------------------------------------------------- */
/*  BREAKER LAB — Med-Verify Pro Fault Isolation & PII Redaction              */
/* -------------------------------------------------------------------------- */

const APIS = [
  { id: "a1", name: "PubMed", fallback: "OpenFDA" },
  { id: "a2", name: "OpenFDA", fallback: "RxNorm" },
  { id: "a3", name: "RxNorm", fallback: "CrossRef" },
  { id: "a4", name: "CrossRef", fallback: "WhoICD" },
  { id: "a5", name: "WhoICD", fallback: "Cache" },
  { id: "m1", name: "Maps Pri", fallback: "Maps Bkp" },
];

export function BreakerLab() {
  const [tripped, setTripped] = useState<string[]>([]);
  const [redactOn, setRedactOn] = useState(true);
  const [pulseId, setPulseId] = useState<string | null>(null);
  const [trace, setTrace] = useState<string[]>([
    "[ok] 6/6 breakers CLOSED — nominal latency",
    "[pii] 18 regex scrub patterns armed before AI call",
    "[tip] Tap any API tile to trip & reroute traffic",
  ]);

  const toggle = (api: (typeof APIS)[number]) => {
    const opening = !tripped.includes(api.id);
    setTripped((p) => (opening ? [...p, api.id] : p.filter((x) => x !== api.id)));
    setPulseId(api.id);
    window.setTimeout(() => setPulseId((cur) => (cur === api.id ? null : cur)), 320);
    setTrace((prev) => [
      ...prev.slice(-2),
      opening
        ? `[trip] ${api.name} OPEN -> rerouted to ${api.fallback} (200 OK)`
        : `[heal] ${api.name} HALF_OPEN -> CLOSED`,
    ]);
  };

  return (
    <div className="h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0e0e11] border border-[#222228] rounded-[6px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#222228] t-mono text-[10.5px] uppercase tracking-[0.08em]">
        <span className="text-[#f4f4f5] inline-flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ff4d1c]" aria-hidden="true" />
          Interactive Breaker Lab
        </span>
        <span className={tripped.length > 0 ? "text-[#f5b82e]" : "text-[#34d399]"}>
          {tripped.length === 0 ? "Nominal · 0 Open" : `${tripped.length} Tripped`}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-3 flex-1 content-center">
        {APIS.map((a) => {
          const open = tripped.includes(a.id);
          const pulsing = pulseId === a.id;
          return (
            <button
              key={a.id}
              type="button"
              aria-pressed={open}
              onClick={() => toggle(a)}
              className={`text-left p-2.5 min-h-[64px] rounded-[2px] border cursor-pointer transition-[border-color,background-color,transform] duration-150 ${
                open
                  ? "border-[#ff4d1c] bg-[#ff4d1c]/12"
                  : "border-[#222228] bg-[#111114] hover:border-[#32323a]"
              }`}
              style={{ transform: pulsing ? "scale(0.96)" : "scale(1)" }}
            >
              <div className="flex items-center justify-between t-mono text-[9.5px] uppercase tracking-[0.08em]">
                <span className={open ? "text-[#ff4d1c]" : "text-[#34d399]"}>
                  ● {open ? "OPEN" : "OK"}
                </span>
                {open && (
                  <svg viewBox="0 0 24 8" className="w-5 h-2" aria-hidden="true">
                    <path
                      d="M1 4 H22"
                      fill="none"
                      stroke="#ff4d1c"
                      strokeWidth="1.4"
                      strokeDasharray="3 3"
                      className={pulsing ? "t-pulse-arc" : ""}
                    />
                  </svg>
                )}
              </div>
              <div className="text-[13px] font-medium text-[#f4f4f5] mt-1">{a.name}</div>
              <div className={`t-mono text-[9.5px] mt-0.5 ${open ? "text-[#f5b82e]" : "text-[#8e8e98]"}`}>
                {open ? `↳ ${a.fallback}` : `fb: ${a.fallback}`}
              </div>
            </button>
          );
        })}
      </div>

      <div className="pt-3 border-t border-[#222228] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 min-h-[32px]">
          <div className="t-mono text-[10.5px] text-[#a1a1aa] flex flex-wrap items-center gap-1">
            <span>Patient</span>
            {redactOn ? (
              <>
                <span className="px-1.5 py-0.5 bg-[#ff4d1c]/18 border border-[#ff4d1c]/55 text-[#ff4d1c] rounded-[2px]">
                  [NAME_1]
                </span>
                <span className="px-1.5 py-0.5 bg-[#ff4d1c]/18 border border-[#ff4d1c]/55 text-[#ff4d1c] rounded-[2px]">
                  [PHONE_1]
                </span>
              </>
            ) : (
              <span className="text-[#f4f4f5] underline decoration-[#ef4444]">
                Rohan Verma (+91 98111-22334)
              </span>
            )}
            <span>: Metformin 500mg?</span>
          </div>
          <button
            type="button"
            aria-pressed={redactOn}
            onClick={() => {
              const next = !redactOn;
              setRedactOn(next);
              setTrace((prev) => [
                ...prev.slice(-2),
                next ? "[pii] Scrub active — 2 identifiers masked" : "[pii] Previewing raw unredacted claim",
              ]);
            }}
            className="t-btn-ghost !min-h-[32px] !px-2.5 !text-[10px] shrink-0"
          >
            PII {redactOn ? "On" : "Off"}
          </button>
        </div>
        <div className="t-mono text-[10px] leading-[1.45] text-[#8e8e98] space-y-0.5">
          {trace.map((l, i) => (
            <div key={`${i}-${l}`} className={`truncate ${i === trace.length - 1 ? "text-[#f4f4f5]" : "opacity-65"}`}>
              {l}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  GC HEAP LAB — Kinetic Canvas Live C Allocator & Collector                 */
/* -------------------------------------------------------------------------- */

interface HeapNode {
  id: string;
  label: string;
  gen: "Eden" | "Survivor" | "Old";
  refs: string[];
  alive: boolean;
  leakedCycle?: boolean;
  x: number;
  y: number;
}

const INITIAL_NODES: HeapNode[] = [
  { id: "n1", label: "0xA1", gen: "Old", refs: ["n2"], alive: true, x: 155, y: 88 },
  { id: "n2", label: "0xB4", gen: "Survivor", refs: ["n3"], alive: true, x: 325, y: 74 },
  { id: "n3", label: "0xC7", gen: "Eden", refs: [], alive: true, x: 495, y: 98 },
  { id: "n4", label: "0xD2", gen: "Eden", refs: ["n5"], alive: true, leakedCycle: true, x: 255, y: 210 },
  { id: "n5", label: "0xE9", gen: "Eden", refs: ["n4"], alive: true, leakedCycle: true, x: 445, y: 210 },
];

const EXTRA_SLOTS = [
  { id: "n6", label: "0xF3", x: 560, y: 178 },
  { id: "n7", label: "0x1A", x: 155, y: 196 },
];

function computeRefCounts(nodes: HeapNode[]): Record<string, number> {
  const counts: Record<string, number> = {};
  nodes.forEach((n) => {
    counts[n.id] = n.id === "n1" && n.alive ? 1 : 0;
  });
  nodes.forEach((n) => {
    if (!n.alive) return;
    n.refs.forEach((tid) => {
      if (tid in counts) counts[tid] += 1;
    });
  });
  return counts;
}

export function HeapLab() {
  const [algo, setAlgo] = useState<"mark-sweep" | "ref-count" | "generational">("mark-sweep");
  const [nodes, setNodes] = useState<HeapNode[]>(INITIAL_NODES);
  const [sweepAnim, setSweepAnim] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    "[init] ROOT -> 0xA1 -> 0xB4 -> 0xC7 (3 reachable)",
    "[warn] 0xD2 <-> 0xE9 unreachable cycle (rc=1 each)",
    "[tip] Test Ref-Count vs Mark-Sweep on the cycle",
  ]);
  const extraIdxRef = useRef(0);

  const pushLog = (line: string) => setLogs((p) => [...p.slice(-2), line]);

  const selectAlgo = (next: "mark-sweep" | "ref-count" | "generational") => {
    setAlgo(next);
    const cycleDead = nodes.some((n) => (n.id === "n4" || n.id === "n5") && !n.alive);
    if (next === "ref-count" && cycleDead) {
      setNodes((p) =>
        p.map((n) => (n.id === "n4" || n.id === "n5" ? { ...n, alive: true, leakedCycle: true } : n))
      );
      pushLog("[mode] Ref-Count armed — restored 0xD2 <-> 0xE9");
    } else {
      pushLog(`[mode] ${next === "mark-sweep" ? "Mark-Sweep" : next === "ref-count" ? "Ref-Count" : "Generational"}`);
    }
  };

  const handleAlloc = () => {
    const existing = new Set(nodes.map((n) => n.id));
    const slot = EXTRA_SLOTS.find((s) => !existing.has(s.id));
    if (!slot) {
      pushLog("[alloc] Pool full (7/7) — Sweep or Reset");
      return;
    }
    extraIdxRef.current += 1;
    const parentId = slot.id === "n6" ? "n3" : "n1";
    setNodes((p) =>
      p
        .map((n) => (n.id === parentId ? { ...n, refs: [...n.refs, slot.id] } : n))
        .concat({ id: slot.id, label: slot.label, gen: "Eden", refs: [], alive: true, x: slot.x, y: slot.y })
    );
    pushLog(`[alloc] ${slot.label} -> Eden`);
  };

  const handleCycle = () => {
    const active = nodes.some((n) => (n.id === "n4" || n.id === "n5") && n.alive && n.leakedCycle);
    if (active) {
      pushLog("[cycle] 0xD2 <-> 0xE9 already live");
      return;
    }
    setNodes((p) =>
      p.map((n) => (n.id === "n4" || n.id === "n5" ? { ...n, alive: true, leakedCycle: true, gen: "Eden" } : n))
    );
    pushLog("[cycle] Spawned unreachable 0xD2 <-> 0xE9");
  };

  const runSweep = () => {
    setSweepAnim((c) => c + 1);
    const hasCycle = nodes.some((n) => (n.id === "n4" || n.id === "n5") && n.alive && n.leakedCycle);
    if (algo === "ref-count") {
      pushLog(hasCycle ? "[rc] LEAK: 0xD2 <-> 0xE9 retained (rc=1, 0 roots)" : "[rc] 0 non-cyclic garbage");
      return;
    }
    if (algo === "mark-sweep") {
      setNodes((p) =>
        p.map((n) => (n.id === "n4" || n.id === "n5" ? { ...n, alive: false, leakedCycle: false } : n))
      );
      pushLog(hasCycle ? "[ms] Freed cyclic leaks 0xD2 & 0xE9" : "[ms] All live blocks reachable");
      return;
    }
    setNodes((p) =>
      p.map((n) =>
        n.alive && n.gen === "Eden" && !n.leakedCycle
          ? { ...n, gen: "Survivor" }
          : n.alive && n.gen === "Survivor"
          ? { ...n, gen: "Old" }
          : n.id === "n4" || n.id === "n5"
          ? { ...n, alive: false, leakedCycle: false }
          : n
      )
    );
    pushLog("[gen] Swept Eden leaks; promoted survivors");
  };

  const handleReset = () => {
    extraIdxRef.current = 0;
    setSweepAnim(0);
    setNodes(INITIAL_NODES);
    setLogs([
      "[reset] 3 reachable · 2 cyclic leak blocks",
      "[warn] 0xD2 <-> 0xE9 retain rc=1 each",
      "[tip] + Alloc, Cycle, or Sweep",
    ]);
  };

  const rcMap = computeRefCounts(nodes);
  const liveCount = nodes.filter((n) => n.alive).length;
  const freedCount = nodes.length - liveCount;

  return (
    <div className="h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0e0e11] border border-[#222228] rounded-[6px]">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#222228]">
        <div className="flex items-center gap-1" role="group" aria-label="GC collector mode">
          {(["mark-sweep", "ref-count", "generational"] as const).map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={algo === id}
              onClick={() => selectAlgo(id)}
              className={`px-2 py-1 rounded-[2px] t-mono text-[9.5px] uppercase tracking-[0.08em] border cursor-pointer transition-colors ${
                algo === id
                  ? "border-[#ff4d1c] bg-[#ff4d1c] text-[#08080a] font-medium"
                  : "border-[#222228] text-[#a1a1aa] hover:border-[#32323a]"
              }`}
            >
              {id === "mark-sweep" ? "Mark-Sweep" : id === "ref-count" ? "Ref-Count" : "Gen"}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={handleAlloc} className="t-btn-ghost !min-h-[30px] !px-2 !text-[9.5px]">+Alloc</button>
          <button type="button" onClick={handleCycle} className="t-btn-ghost !min-h-[30px] !px-2 !text-[9.5px]">Cycle</button>
          <button type="button" onClick={runSweep} className="t-btn-signal !min-h-[30px] !px-2.5 !text-[9.5px]">Sweep</button>
          <button type="button" onClick={handleReset} className="t-btn-ghost !min-h-[30px] !px-2 !text-[9.5px]">Reset</button>
        </div>
      </div>

      <div className="relative flex-1 min-h-[210px] overflow-hidden my-1.5">
        {sweepAnim > 0 && (
          <div
            key={sweepAnim}
            aria-hidden="true"
            className="t-gc-beam pointer-events-none absolute inset-y-0 left-0 w-9 bg-gradient-to-r from-transparent via-[#ff4d1c]/28 to-transparent border-r border-[#ff4d1c] z-10"
          />
        )}
        <svg viewBox="0 0 640 292" className="w-full h-full block" role="img" aria-label="Interactive C garbage collection heap">
          <defs>
            <marker id="tr-arr-ok" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#a1a1aa" />
            </marker>
            <marker id="tr-arr-hot" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 z" fill="#ff4d1c" />
            </marker>
          </defs>

          <g transform="translate(18, 66)">
            <rect width="74" height="44" rx="2" fill="#18181d" stroke="#ff4d1c" strokeWidth="1.4" />
            <text x="37" y="19" textAnchor="middle" fill="#a1a1aa" fontSize="9" fontFamily="ui-monospace, monospace" letterSpacing="1.4">STACK</text>
            <text x="37" y="33" textAnchor="middle" fill="#ff4d1c" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">ROOT</text>
          </g>
          <line x1="92" y1="88" x2="115" y2="88" stroke="#ff4d1c" strokeWidth="1.5" markerEnd="url(#tr-arr-hot)" />

          {nodes.map((n) =>
            n.refs.map((tid) => {
              const t = nodes.find((x) => x.id === tid);
              if (!t) return null;
              const cyc = n.leakedCycle && t.leakedCycle && n.alive && t.alive;
              if (cyc) {
                const fwd = n.id === "n4";
                const x1 = fwd ? n.x + 14 : n.x - 14;
                const x2 = fwd ? t.x - 14 : t.x + 14;
                const yEdge = fwd ? n.y - 24 : n.y + 24;
                const yCtrl = fwd ? n.y - 60 : n.y + 60;
                return (
                  <path
                    key={`${n.id}-${t.id}`}
                    d={`M ${x1} ${yEdge} Q ${(x1 + x2) / 2} ${yCtrl} ${x2} ${yEdge}`}
                    fill="none"
                    stroke="#ff4d1c"
                    strokeDasharray="4 4"
                    strokeWidth="1.5"
                    className="t-dash-flow"
                    markerEnd="url(#tr-arr-hot)"
                  />
                );
              }
              const down = Math.abs(t.y - n.y) > 55;
              const sx = down ? n.x : n.x + 38;
              const sy = down ? n.y + 24 : n.y;
              const ex = down ? t.x : t.x - 40;
              const ey = down ? t.y - 26 : t.y;
              const dead = !n.alive || !t.alive;
              return (
                <path
                  key={`${n.id}-${t.id}`}
                  d={`M ${sx} ${sy} Q ${(sx + ex) / 2} ${(sy + ey) / 2} ${ex} ${ey}`}
                  fill="none"
                  stroke="#a1a1aa"
                  strokeOpacity={dead ? 0.14 : 0.65}
                  strokeDasharray={dead ? "2 6" : "none"}
                  strokeWidth="1.4"
                  markerEnd={dead ? undefined : "url(#tr-arr-ok)"}
                />
              );
            })
          )}

          {nodes.map((n) => {
            const stroke =
              n.leakedCycle && n.alive
                ? "#ff4d1c"
                : n.gen === "Old"
                ? "#f5b82e"
                : n.gen === "Survivor"
                ? "#34d399"
                : "#f4f4f5";
            const rc = rcMap[n.id] ?? 0;
            return (
              <g
                key={n.id}
                transform={`translate(${n.x - 38}, ${n.y - 24})`}
                style={{
                  opacity: n.alive ? 1 : 0.22,
                  transition: "opacity 240ms ease",
                }}
              >
                <g
                  style={{
                    transform: n.alive ? "scale(1)" : "scale(0.92)",
                    transformBox: "fill-box",
                    transformOrigin: "center",
                    transition: "transform 240ms cubic-bezier(0.22,1,0.36,1)",
                  }}
                >
                  <rect
                    width="76"
                    height="48"
                    rx="2"
                    fill={n.leakedCycle && n.alive ? "#1f0e0a" : "#111114"}
                    stroke={stroke}
                    strokeWidth="1.4"
                  />
                  <text x="38" y="21" textAnchor="middle" fill="#f4f4f5" fontSize="11.5" fontWeight="600" fontFamily="ui-monospace, monospace">
                    {n.label}
                  </text>
                  <text
                    x="38"
                    y="36"
                    textAnchor="middle"
                    fill={n.leakedCycle && n.alive ? "#ff4d1c" : "#a1a1aa"}
                    fontSize="8.5"
                    fontFamily="ui-monospace, monospace"
                    letterSpacing="0.8"
                  >
                    {!n.alive
                      ? "FREED"
                      : algo === "ref-count"
                      ? `RC=${rc}`
                      : n.leakedCycle
                      ? "CYCLE"
                      : n.gen.toUpperCase()}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="pt-2.5 border-t border-[#222228] t-mono text-[10px] leading-[1.45] flex items-end justify-between gap-3">
        <div className="min-w-0 space-y-0.5 text-[#8e8e98]">
          {logs.map((l, i) => (
            <div key={`${i}-${l}`} className={`truncate ${i === logs.length - 1 ? "text-[#f4f4f5]" : "opacity-65"}`}>
              {l}
            </div>
          ))}
        </div>
        <span className="text-[#ff4d1c] shrink-0">LIVE {liveCount} · FREED {freedCount}</span>
      </div>
    </div>
  );
}
