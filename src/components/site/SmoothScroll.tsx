"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * Lenis smooth scroll on desktop only (1024px and wider), and never when the
 * visitor prefers reduced motion. Tablets, phones and reduced-motion visits
 * use the browser's native scroll.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let lenis: Lenis | null = null;
    let frame = 0;

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lenis?.destroy();
      lenis = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };

    const start = () => {
      if (lenis) return;
      lenis = new Lenis({ duration: 0.9, smoothWheel: true, anchors: { offset: -84 } });
      const raf = (time: number) => {
        lenis?.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);
    };

    const onChange = () => (query.matches ? start() : stop());
    onChange();
    query.addEventListener("change", onChange);
    return () => {
      query.removeEventListener("change", onChange);
      stop();
    };
  }, []);

  return null;
}
