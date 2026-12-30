"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export function Magnetic({
  children,
  strength = 10,
  innerStrength = 5,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  innerStrength?: number;
  className?: string;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    if (
      window.matchMedia("(pointer: coarse)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const ox = gsap.quickTo(outer, "x", { duration: 0.45, ease: "power3.out" });
      const oy = gsap.quickTo(outer, "y", { duration: 0.45, ease: "power3.out" });
      const ix = gsap.quickTo(inner, "x", { duration: 0.45, ease: "power3.out" });
      const iy = gsap.quickTo(inner, "y", { duration: 0.45, ease: "power3.out" });

      const onMove = (e: MouseEvent) => {
        const r = outer.getBoundingClientRect();
        const nx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 1;
        const ny = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 1;
        ox(Math.max(-1, Math.min(1, nx)) * strength);
        oy(Math.max(-1, Math.min(1, ny)) * strength);
        ix(Math.max(-1, Math.min(1, nx)) * innerStrength);
        iy(Math.max(-1, Math.min(1, ny)) * innerStrength);
      };
      const onLeave = () => {
        ox(0);
        oy(0);
        ix(0);
        iy(0);
      };

      outer.addEventListener("mousemove", onMove, { passive: true });
      outer.addEventListener("mouseleave", onLeave);
      return () => {
        outer.removeEventListener("mousemove", onMove);
        outer.removeEventListener("mouseleave", onLeave);
      };
    }, outer);

    return () => ctx.revert();
  }, [strength, innerStrength]);

  return (
    <div ref={outerRef} className={`inline-block ${className}`}>
      <div ref={innerRef}>{children}</div>
    </div>
  );
}
