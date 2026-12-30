"use client";

import React, { useEffect, useRef } from "react";

interface OrbNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

interface Pulse {
  nodeIdx: number;
  t: number;
  speed: number;
}

/**
 * Closing contact canvas: subtle spotlight + sparse constellation + vermilion pulses
 * gravitating toward the live `#contact-orb` circular button. DPR <= 2, IO-paused.
 */
export function FooterFieldCanvas({ targetSelector = "#contact-orb" }: { targetSelector?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    let raf = 0;
    let inView = false;
    let width = 1440;
    let height = 760;
    let cx = width * 0.78;
    let cy = height * 0.4;
    let ctaR = 76;
    let ptrX = cx;
    let ptrY = cy;
    let nodes: OrbNode[] = [];
    let pulses: Pulse[] = [];

    const setup = () => {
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

      const cta = parent.querySelector(targetSelector);
      if (cta) {
        const cr = cta.getBoundingClientRect();
        cx = cr.left - rect.left + cr.width * 0.5;
        cy = cr.top - rect.top + cr.height * 0.5;
        ctaR = cr.width * 0.5;
      } else {
        cx = width * 0.78;
        cy = height * 0.4;
      }

      const totalNodes = width < 768 ? 14 : 26;
      nodes = Array.from({ length: totalNodes }, (_, i) => {
        const angle = (i / totalNodes) * Math.PI * 2;
        const dist = ctaR + 90 + ((i * 73) % Math.max(180, Math.round(width * 0.42)));
        return {
          x: (Math.cos(angle) * dist + width * 0.55) % width,
          y: Math.max(40, Math.min(height - 40, Math.sin(angle) * dist * 0.65 + height * 0.46)),
          vx: ((i % 2 === 0 ? 1 : -1) * (0.12 + (i % 5) * 0.03)),
          vy: ((i % 3 === 0 ? 1 : -1) * (0.08 + (i % 4) * 0.025)),
        };
      });

      const pulseCount = width < 768 ? 6 : 11;
      pulses = Array.from({ length: pulseCount }, (_, i) => ({
        nodeIdx: i % Math.max(1, totalNodes),
        t: (i * 0.17) % 1,
        speed: 0.004 + (i % 4) * 0.001,
      }));
    };

    const draw = (step: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle cool spotlight centered near the magnetic circular CTA
      const sx = cx + Math.max(-24, Math.min(24, (ptrX - cx) * 0.05));
      const sy = cy + Math.max(-24, Math.min(24, (ptrY - cy) * 0.05));
      const grad = ctx.createRadialGradient(sx, sy, 12, sx, sy, Math.max(width, height) * 0.5);
      grad.addColorStop(0, "rgba(255, 77, 28, 0.08)");
      grad.addColorStop(0.38, "rgba(244, 244, 245, 0.025)");
      grad.addColorStop(1, "rgba(8, 8, 10, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      if (step) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;
        }
      }

      // Hairline constellation edges
      ctx.beginPath();
      ctx.strokeStyle = "rgba(244, 244, 245, 0.065)";
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < 145) {
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
          }
        }
      }
      ctx.stroke();

      // Tiny constellation dots
      ctx.fillStyle = "rgba(244, 244, 245, 0.25)";
      for (const n of nodes) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Converging vermilion pulses toward CTA edge
      for (const p of pulses) {
        const n = nodes[p.nodeIdx];
        if (!n) continue;
        if (step) p.t = (p.t + p.speed) % 1;
        const dx = cx - n.x;
        const dy = cy - n.y;
        const dist = Math.max(1, Math.hypot(dx, dy));
        if (dist < ctaR + 40) continue;
        const endRatio = Math.max(0.2, (dist - ctaR - 10) / dist);
        const curT = p.t * endRatio;
        const tx = n.x + dx * curT;
        const ty = n.y + dy * curT;
        ctx.beginPath();
        ctx.fillStyle = "rgba(255, 77, 28, 0.62)";
        ctx.arc(tx, ty, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (!inView || document.hidden) {
        raf = 0;
        return;
      }
      draw(true);
      raf = requestAnimationFrame(tick);
    };

    setup();
    draw(false);

    const onResize = () => {
      setup();
      draw(false);
    };
    const onMove = (e: MouseEvent) => {
      if (coarse) return;
      const r = canvas.getBoundingClientRect();
      ptrX = e.clientX - r.left;
      ptrY = e.clientY - r.top;
    };
    const onVis = () => {
      if (!document.hidden && inView && !reduced && !raf) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (inView && !reduced && !raf) {
          setup();
          raf = requestAnimationFrame(tick);
        } else if (!inView && raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { threshold: 0.02 }
    );
    io.observe(canvas);

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [targetSelector]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
