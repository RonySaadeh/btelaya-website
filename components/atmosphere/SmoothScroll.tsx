"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/**
 * SmoothScroll — wraps the entire app in Lenis.
 *
 * Lenis takes over the native scroll and replaces it with a damped,
 * momentum-based scroll loop. This single change is what makes premium
 * sites (Active Theory, Locomotive, Awwwards winners) feel different
 * from regular sites: every scroll input is smoothed, weighted, and
 * intentional rather than abrupt browser-default scrolling.
 *
 * Mounted at the root once. Disables on prefers-reduced-motion.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // ease-out-expo
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      lerp: 0.085, // smaller = smoother
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // Make Lenis available globally for any component that wants to scrollTo
    // e.g. nav links can do: window.__lenis?.scrollTo("#section")
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // Smooth scroll for in-page anchor links
    function onAnchorClick(e: MouseEvent) {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      lenis.scrollTo(el as HTMLElement, { offset: 0, duration: 1.4 });
    }
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener("click", onAnchorClick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  return null;
}
