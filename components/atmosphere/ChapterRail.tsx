"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";

interface Chapter {
  id: string;
  label: string;
  number: string;
}

const chapters: Chapter[] = [
  { id: "home", label: "Arrival", number: "01" },
  { id: "about", label: "The Place", number: "02" },
  { id: "stays", label: "Sleep", number: "03" },
  { id: "restaurant", label: "Table", number: "04" },
  { id: "experiences", label: "Experience", number: "05" },
  { id: "gallery", label: "Glimpse", number: "06" },
  { id: "contact", label: "Arrive", number: "07" },
  { id: "location", label: "Find Us", number: "08" },
];

/**
 * ChapterRail — vertical chapter navigation pinned to the left edge.
 *
 * Always visible on lg+. Tracks the currently visible section via
 * IntersectionObserver, animates the active marker, and scrolls
 * smoothly to any chapter on click (Lenis takes over the scroll).
 *
 * Uses mix-blend-mode: difference so the rail reads on every section
 * (cream OR charcoal) without manual color switching.
 *
 * Hovering the rail expands the chapter labels from icons to full text.
 */
export default function ChapterRail() {
  const [activeId, setActiveId] = useState<string>("home");
  const [hovered, setHovered] = useState(false);
  const [reveal, setReveal] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    // Reveal after intro
    const t = setTimeout(() => setReveal(true), 3200);

    // Track the most-visible section
    const sectionEls = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => !!el);

    const visibleMap = new Map<string, number>();
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          visibleMap.set(e.target.id, e.intersectionRatio);
        }
        // Pick the section with highest ratio
        let bestId = activeId;
        let bestRatio = 0;
        for (const [id, ratio] of visibleMap) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestRatio > 0.05) setActiveId(bestId);
      },
      {
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
        rootMargin: "-20% 0px -20% 0px",
      }
    );

    sectionEls.forEach((el) => obs.observe(el));
    observerRef.current = obs;

    return () => {
      clearTimeout(t);
      obs.disconnect();
      observerRef.current = null;
    };
  }, [activeId]);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: reveal ? 1 : 0, x: reveal ? 0 : -20 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed left-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-1 pl-2"
      style={{ mixBlendMode: "difference" }}
      aria-label="Site chapters"
    >
      {chapters.map((c) => {
        const isActive = c.id === activeId;
        return (
          <a
            key={c.id}
            href={`#${c.id}`}
            data-cursor="hover"
            className="group relative flex items-center gap-4 py-2 select-none"
            aria-label={`Go to ${c.label}`}
          >
            {/* Number — always visible, dims when not active */}
            <span
              className="font-sans text-[9px] tracking-[0.2em] tabular-nums w-6 transition-opacity duration-300"
              style={{
                color: "rgba(255,255,255,0.85)",
                opacity: isActive ? 1 : hovered ? 0.55 : 0.3,
              }}
            >
              {c.number}
            </span>

            {/* Track + active dot */}
            <span className="relative flex items-center w-6 h-px">
              <span
                className="absolute inset-0"
                style={{ background: "rgba(255,255,255,0.3)" }}
              />
              <motion.span
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
                animate={{
                  x: isActive ? 0 : -2,
                  scale: isActive ? 1 : 0,
                  opacity: isActive ? 1 : 0,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{ background: "rgba(255,255,255,1)" }}
              />
            </span>

            {/* Label — slides in on hover or active */}
            <motion.span
              animate={{
                opacity: hovered || isActive ? 1 : 0,
                x: hovered || isActive ? 0 : -8,
              }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-sans text-[10px] tracking-[0.32em] uppercase whitespace-nowrap"
              style={{
                color: "rgba(255,255,255,0.85)",
                fontWeight: isActive ? 600 : 300,
              }}
            >
              {c.label}
            </motion.span>
          </a>
        );
      })}
    </motion.aside>
  );
}
