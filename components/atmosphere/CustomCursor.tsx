"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Two-layer custom cursor:
 *  • dot     — fast follow, small, used as the precise pointer.
 *  • ring    — slower lerp, scales up over interactive elements.
 *
 * Uses mix-blend-mode: difference so the cursor stays visible on any background.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 */
export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [enabled, setEnabled] = useState(false);

  // Animation state stored in refs so we don't re-render every frame
  const target = useRef({ x: -100, y: -100 });
  const dotPos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Only enable when the user definitely has a mouse — not just on touchscreen laptops
    const hasFineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hasFineHover || reduceMotion) return;

    setEnabled(true);
    document.documentElement.classList.add("cursor-luxe-active");

    function onMove(e: MouseEvent) {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
    }

    function onOver(e: MouseEvent) {
      const t = e.target as HTMLElement | null;
      if (!t) return;
      const interactive = t.closest(
        'a, button, [role="button"], input, textarea, select, [data-cursor="hover"]'
      );
      setHovering(!!interactive);
    }

    function onDocLeave() {
      setHidden(true);
    }
    function onDocEnter() {
      setHidden(false);
    }

    function tick() {
      // Fast lerp for dot
      dotPos.current.x += (target.current.x - dotPos.current.x) * 0.42;
      dotPos.current.y += (target.current.y - dotPos.current.y) * 0.42;

      // Slower lerp for ring (creates the trailing feel)
      ringPos.current.x += (target.current.x - ringPos.current.x) * 0.16;
      ringPos.current.y += (target.current.y - ringPos.current.y) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onDocLeave);
    document.addEventListener("mouseenter", onDocEnter);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onDocLeave);
      document.removeEventListener("mouseenter", onDocEnter);
      if (rafRef.current !== undefined) cancelAnimationFrame(rafRef.current);
      document.documentElement.classList.remove("cursor-luxe-active");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      {/* Outer ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[120] pointer-events-none"
        style={{
          width: hovering ? 56 : 28,
          height: hovering ? 56 : 28,
          borderRadius: "50%",
          border: `1px solid rgba(250,248,243,${hidden ? 0 : 0.85})`,
          background: hovering ? "rgba(250,248,243,0.04)" : "transparent",
          mixBlendMode: "difference",
          transition:
            "width 0.4s cubic-bezier(0.22,1,0.36,1), height 0.4s cubic-bezier(0.22,1,0.36,1), background 0.3s, opacity 0.2s",
          opacity: hidden ? 0 : 1,
          willChange: "transform, width, height",
        }}
      />
      {/* Inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[121] pointer-events-none"
        style={{
          width: hovering ? 0 : 5,
          height: hovering ? 0 : 5,
          borderRadius: "50%",
          background: "rgba(250,248,243,0.92)",
          mixBlendMode: "difference",
          transition: "width 0.25s, height 0.25s, opacity 0.2s",
          opacity: hidden ? 0 : 1,
          willChange: "transform, width, height",
        }}
      />
    </>
  );
}
