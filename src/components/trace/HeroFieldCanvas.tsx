"use client";

import React, { useEffect, useRef } from "react";

interface SysNode {
  code: string;
  label: string;
  meta: string;
  href: string;
  nx: number;
  ny: number;
}

const SYS_NODES: SysNode[] = [
  { code: "MV", label: "Med-Verify Pro", meta: "15 REST · 10 breakers · AWS", href: "#case-med-verify-pro", nx: 0.24, ny: 0.3 },
  { code: "RL", label: "RepoLens", meta: "850K-tok SSE · Vercel", href: "#case-repolens", nx: 0.44, ny: 0.22 },
  { code: "CX", label: "Cruux", meta: "Qwen + BART · HF Spaces", href: "#case-cruux", nx: 0.64, ny: 0.33 },
  { code: "KC", label: "Kinetic Canvas", meta: "14 C REST APIs · Render", href: "#case-kinetic-canvas", nx: 0.56, ny: 0.52 },
  { code: "RC", label: "Recall", meta: "0.25 ms Java CRM · 54/54 tests", href: "#case-recall", nx: 0.8, ny: 0.41 },
];

const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [2, 4],
  [3, 4],
];

/**
 * Lightweight 2D procedural hero field (zero Three.js, zero React setState on pointermove):
 * - Magnetic iron-filing dash lattice reacting to cursor velocity via Float32Array SoA buffers
 * - 3 subtle topographic sine contours
 * - 5 interactive PCB-linked live system nodes (`MV`, `RL`, `CX`, `KC`, `RC`)
 */
export function HeroFieldCanvas({
  onHoverNode,
  onSelectNode,
}: {
  onHoverNode?: (node: SysNode | null) => void;
  onSelectNode?: (href: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let raf = 0;
    let inView = true;
    let width = 1440;
    let height = 900;
    let count = 0;
    let baseX = new Float32Array(0);
    let baseY = new Float32Array(0);
    let offX = new Float32Array(0);
    let offY = new Float32Array(0);
    let velX = new Float32Array(0);
    let velY = new Float32Array(0);

    let px = -9999;
    let py = -9999;
    let pvx = 0;
    let pvy = 0;
    let activeNodeIdx = -1;
    let t = 1.4;

    const buildGrid = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(460, rect.height);
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 768 ? 52 : 38;
      const cols = Math.floor(width / spacing);
      const rows = Math.floor((height * 0.72) / spacing);
      const maxNodes = width < 768 ? 260 : 780;
      const total = Math.min(maxNodes, Math.max(1, cols * rows));

      baseX = new Float32Array(total);
      baseY = new Float32Array(total);
      offX = new Float32Array(total);
      offY = new Float32Array(total);
      velX = new Float32Array(total);
      velY = new Float32Array(total);

      const xStep = width / (cols + 1);
      const yStep = (height * 0.68) / (rows + 1);
      let k = 0;
      for (let r = 1; r <= rows && k < total; r++) {
        for (let c = 1; c <= cols && k < total; c++) {
          baseX[k] = c * xStep;
          baseY[k] = r * yStep;
          k++;
        }
      }
      count = k;
    };

    const drawFrame = (stepPhysics: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (stepPhysics) {
        t += 0.016;
        pvx *= 0.86;
        pvy *= 0.86;
      }

      // 1. Subtle drifting topographic contours
      ctx.beginPath();
      ctx.strokeStyle = "rgba(244, 244, 245, 0.045)";
      ctx.lineWidth = 1;
      for (let c = 0; c < 3; c++) {
        const yBase = height * (0.24 + c * 0.14);
        for (let x = 0; x <= width; x += 28) {
          const y = yBase + Math.sin(x * 0.0055 + t * 0.45 + c * 1.4) * 16 + Math.cos(x * 0.003 - t * 0.3) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      }
      ctx.stroke();

      // 2. Orthogonal PCB traces linking the 5 live system nodes
      const nodeCoords = SYS_NODES.map((n) => ({
        x: n.nx * width,
        y: n.ny * height,
      }));

      ctx.beginPath();
      ctx.strokeStyle = "rgba(244, 244, 245, 0.11)";
      ctx.lineWidth = 1;
      for (const [a, b] of EDGES) {
        const na = nodeCoords[a];
        const nb = nodeCoords[b];
        const midX = (na.x + nb.x) * 0.5;
        ctx.moveTo(na.x, na.y);
        ctx.lineTo(midX, na.y);
        ctx.lineTo(midX, nb.y);
        ctx.lineTo(nb.x, nb.y);
      }
      ctx.stroke();

      if (activeNodeIdx >= 0) {
        ctx.beginPath();
        ctx.strokeStyle = "rgba(255, 77, 28, 0.72)";
        ctx.lineWidth = 1.4;
        for (const [a, b] of EDGES) {
          if (a !== activeNodeIdx && b !== activeNodeIdx) continue;
          const na = nodeCoords[a];
          const nb = nodeCoords[b];
          const midX = (na.x + nb.x) * 0.5;
          ctx.moveTo(na.x, na.y);
          ctx.lineTo(midX, na.y);
          ctx.lineTo(midX, nb.y);
          ctx.lineTo(nb.x, nb.y);
        }
        ctx.stroke();
      }

      // 3. Magnetic filing dash lattice (batched: calm neutral + energized vermilion)
      const radius = 210;
      const sigmaSq = 2 * 105 * 105;
      const calmPath = new Path2D();
      const hotPath = new Path2D();

      for (let i = 0; i < count; i++) {
        const bx = baseX[i];
        const by = baseY[i];

        if (stepPhysics && !coarse) {
          const dx = bx - px;
          const dy = by - py;
          const distSq = dx * dx + dy * dy;
          if (distSq < radius * radius && distSq > 1) {
            const w = Math.exp(-distSq / sigmaSq);
            const inv = 1 / Math.sqrt(distSq);
            velX[i] += (dx * inv * 9 * w + pvx * 0.14 * w) * 0.25;
            velY[i] += (dy * inv * 9 * w + pvy * 0.14 * w) * 0.25;
          }
          // Spring return
          velX[i] += -offX[i] * 0.085;
          velY[i] += -offY[i] * 0.085;
          velX[i] *= 0.82;
          velY[i] *= 0.82;
          offX[i] += velX[i];
          offY[i] += velY[i];
        }

        const x = bx + offX[i];
        const y = by + offY[i];
        const dSq = (x - px) * (x - px) + (y - py) * (y - py);
        const near = !coarse && dSq < radius * radius;
        const w = near ? Math.exp(-dSq / sigmaSq) : 0;
        const angle = near
          ? Math.atan2(y - py, x - px) * 0.55 + Math.sin(0.012 * bx + 0.5 * t) * 0.25
          : Math.sin(0.012 * bx + 0.45 * t) * Math.cos(0.016 * by - 0.32 * t) * 0.28;
        const len = 6 + w * 9;
        const cx = Math.cos(angle) * len * 0.5;
        const cy = Math.sin(angle) * len * 0.5;

        const targetPath = w > 0.32 ? hotPath : calmPath;
        targetPath.moveTo(x - cx, y - cy);
        targetPath.lineTo(x + cx, y + cy);
      }

      ctx.strokeStyle = "rgba(244, 244, 245, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke(calmPath);

      ctx.strokeStyle = "rgba(255, 77, 28, 0.72)";
      ctx.lineWidth = 1.2;
      ctx.stroke(hotPath);

      // 4. Crisp 5 interactive system nodes
      ctx.font = "500 10px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textBaseline = "middle";
      for (let i = 0; i < SYS_NODES.length; i++) {
        const n = SYS_NODES[i];
        const { x, y } = nodeCoords[i];
        const isHot = i === activeNodeIdx;

        // Outer ring
        ctx.beginPath();
        ctx.arc(x, y, isHot ? 14 : 9, 0, Math.PI * 2);
        ctx.fillStyle = isHot ? "rgba(255, 77, 28, 0.16)" : "rgba(17, 17, 20, 0.9)";
        ctx.fill();
        ctx.strokeStyle = isHot ? "#ff4d1c" : "rgba(244, 244, 245, 0.34)";
        ctx.lineWidth = isHot ? 1.4 : 1;
        ctx.stroke();

        // Core dot
        ctx.beginPath();
        ctx.arc(x, y, isHot ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = isHot ? "#ff4d1c" : "#f4f4f5";
        ctx.fill();

        // Code tag
        if (width >= 480) {
          ctx.fillStyle = isHot ? "#ff4d1c" : "rgba(161, 161, 170, 0.9)";
          ctx.fillText(n.code, x + 15, y + 0.5);
        }
      }
    };

    const tick = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      drawFrame(true);
      raf = requestAnimationFrame(tick);
    };

    const hitTestNode = (x: number, y: number): number => {
      for (let i = 0; i < SYS_NODES.length; i++) {
        const nx = SYS_NODES[i].nx * width;
        const ny = SYS_NODES[i].ny * height;
        if (Math.hypot(x - nx, y - ny) < 28) return i;
      }
      return -1;
    };

    buildGrid();
    drawFrame(false);

    const onResize = () => {
      buildGrid();
      drawFrame(false);
    };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      pvx = Math.max(-28, Math.min(28, (nx - px) * 0.45));
      pvy = Math.max(-28, Math.min(28, (ny - py) * 0.45));
      px = nx;
      py = ny;

      const hit = hitTestNode(nx, ny);
      if (hit !== activeNodeIdx) {
        activeNodeIdx = hit;
        canvas.style.cursor = hit >= 0 ? "pointer" : "default";
        onHoverNode?.(hit >= 0 ? SYS_NODES[hit] : null);
      }
    };
    const onLeave = () => {
      px = -9999;
      py = -9999;
      if (activeNodeIdx !== -1) {
        activeNodeIdx = -1;
        canvas.style.cursor = "default";
        onHoverNode?.(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const hit = hitTestNode(e.clientX - rect.left, e.clientY - rect.top);
      if (hit >= 0) onSelectNode?.(SYS_NODES[hit].href);
    };
    const onVis = () => {
      if (!document.hidden && inView && !reduced && !raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView && !reduced && !raf) raf = requestAnimationFrame(tick);
        else if (!inView && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener("resize", onResize, { passive: true });
    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);
    canvas.addEventListener("click", onClick);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      canvas.removeEventListener("click", onClick);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [onHoverNode, onSelectNode]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive live system topology canvas"
      className="absolute inset-0 z-[1] w-full h-full touch-pan-y"
    />
  );
}
