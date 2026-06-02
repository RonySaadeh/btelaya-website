"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TARGET_ALTITUDE = 1850;

/**
 * AltitudeIndicator — scroll-reactive altitude meter on the right edge.
 *
 * As the user scrolls, the displayed altitude climbs from 0m to 1850m.
 * The vertical bar fills proportionally. Tabular figures keep digits aligned
 * for a precise, instrument-like feel.
 *
 * mix-blend-mode: difference keeps it readable on both light and dark
 * sections without manual color switching.
 *
 * Hidden on mobile (saves space) and behind cinematic intro.
 */
export default function AltitudeIndicator() {
  const { scrollYProgress } = useScroll();
  const [altitude, setAltitude] = useState(0);
  const [reveal, setReveal] = useState(false);
  const barHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    // Reveal slightly after intro
    const t = setTimeout(() => setReveal(true), 3300);

    const unsub = scrollYProgress.on("change", (v) => {
      setAltitude(Math.round(v * TARGET_ALTITUDE));
    });

    return () => {
      clearTimeout(t);
      unsub();
    };
  }, [scrollYProgress]);

  return (
    <motion.aside
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: reveal ? 1 : 0, x: reveal ? 0 : 20 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-5 pointer-events-none"
      style={{ mixBlendMode: "difference" }}
    >
      {/* Top label — target altitude */}
      <div className="text-center">
        <p
          className="font-sans text-[8px] tracking-[0.45em] uppercase font-light"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Summit
        </p>
        <p
          className="font-serif text-sm font-light tabular-nums mt-0.5"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          1850m
        </p>
      </div>

      {/* Vertical track */}
      <div
        className="relative w-px h-44"
        style={{ background: "rgba(255,255,255,0.18)" }}
      >
        <motion.div
          style={{
            height: barHeight,
            background: "rgba(255,255,255,0.85)",
          }}
          className="absolute top-0 left-0 right-0 origin-top"
        />

        {/* Tick marks every quarter */}
        {[0.25, 0.5, 0.75].map((p) => (
          <div
            key={p}
            className="absolute -left-1 w-2 h-px"
            style={{ top: `${p * 100}%`, background: "rgba(255,255,255,0.35)" }}
          />
        ))}
      </div>

      {/* Bottom label — current altitude */}
      <div className="text-center min-w-[58px]">
        <p
          className="font-sans text-[8px] tracking-[0.45em] uppercase font-light"
          style={{ color: "rgba(255,255,255,0.55)" }}
        >
          Altitude
        </p>
        <p
          className="font-serif text-sm font-light tabular-nums mt-0.5"
          style={{ color: "rgba(255,255,255,0.85)" }}
        >
          {altitude.toLocaleString()}m
        </p>
      </div>
    </motion.aside>
  );
}
