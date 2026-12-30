"use client";

import { useEffect, ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function SmoothEngine({
  children,
  enabled = true,
  onVelocity,
}: {
  children: ReactNode;
  enabled?: boolean;
  onVelocity?: (v: number, dir: number) => void;
}) {
  useEffect(() => {
    if (!enabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let cancelled = false;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.125,
      wheelMultiplier: 1.05,
      smoothWheel: true,
      syncTouch: false,
      autoRaf: false,
      stopInertiaOnNavigate: true,
    });

    lenis.on("scroll", () => {
      ScrollTrigger.update();
      onVelocity?.(lenis.velocity, lenis.direction);
    });

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    (window as unknown as { lenis?: Lenis }).lenis = lenis;

    const onAnchorClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      window.history.replaceState(null, "", href);
      lenis.scrollTo(target as HTMLElement, {
        duration: 0.72,
        easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      });
    };

    document.addEventListener("click", onAnchorClick);

    if (document.fonts) {
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });
    }
    const onLoad = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    window.addEventListener("load", onLoad);

    return () => {
      cancelled = true;
      document.removeEventListener("click", onAnchorClick);
      window.removeEventListener("load", onLoad);
      delete (window as unknown as { lenis?: Lenis }).lenis;
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, [enabled, onVelocity]);

  return <>{children}</>;
}
