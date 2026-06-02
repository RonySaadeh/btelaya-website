"use client";

import { useEffect, useRef } from "react";

/**
 * SpotlightLayer — cursor-following ambient light.
 *
 * A radial gradient that follows the cursor, simulating a soft warm
 * lantern moving over the page surface. Uses CSS variables updated via
 * requestAnimationFrame with lerping for smooth motion. The element uses
 * mix-blend-mode: soft-light so it gently warms whatever is beneath
 * without ever dominating.
 *
 * Disabled on touch and prefers-reduced-motion.
 */
export default function SpotlightLayer() {
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduceMotion) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let curX = targetX;
    let curY = targetY;
    let raf = 0;

    function onMove(e: MouseEvent) {
      targetX = e.clientX;
      targetY = e.clientY;
    }

    function tick() {
      curX += (targetX - curX) * 0.07;
      curY += (targetY - curY) * 0.07;
      el!.style.setProperty("--sx", `${curX}px`);
      el!.style.setProperty("--sy", `${curY}px`);
      raf = requestAnimationFrame(tick);
    }

    el.style.opacity = "1";
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={elRef}
      aria-hidden
      className="fixed inset-0 pointer-events-none z-[2] opacity-0 transition-opacity duration-1000"
      style={{
        background:
          "radial-gradient(circle 380px at var(--sx, 50vw) var(--sy, 50vh), rgba(196,168,130,0.18) 0%, rgba(196,168,130,0.08) 25%, transparent 60%)",
        mixBlendMode: "soft-light",
      }}
    />
  );
}
