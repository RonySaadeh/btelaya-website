"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "btelaya-intro-v2-seen";

/**
 * Cinematic intro — 2.6 seconds total.
 * Sequence:
 *   0.0s  black field with thin horizontal line drawing left → right
 *   0.6s  "BTELAYA" reveals (mask wipe up)
 *   0.9s  "1850" reveals (italic, tan)
 *   1.4s  mountain ridge SVG path draws
 *   1.8s  brand line (eyebrow) fades in
 *   2.4s  whole overlay fades to transparent
 *
 * Click anywhere to skip.
 * Once shown, sessionStorage suppresses re-display in the same session.
 */
export default function CinematicIntro() {
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Currently always shows on every load so the user can verify it's working.
    // To restore once-per-session behavior, wrap the body below in:
    //   const seen = sessionStorage.getItem(STORAGE_KEY);
    //   if (!seen) { ... }
    setShow(true);
    const timer = setTimeout(() => {
      setShow(false);
      try { sessionStorage.setItem(STORAGE_KEY, "1"); } catch {}
    }, 2900);
    return () => clearTimeout(timer);
  }, []);

  // Lock body scroll while intro is visible
  useEffect(() => {
    if (!mounted) return;
    if (show) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [show, mounted]);

  function skip() {
    setShow(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
  }

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          onClick={skip}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[200] bg-charcoal flex items-center justify-center cursor-pointer overflow-hidden"
          aria-label="Btelaya 1850 — entering"
        >
          {/* Background subtle vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 50%, rgba(60,40,30,0.18) 0%, rgba(0,0,0,0) 70%)",
            }}
          />

          {/* Horizontal line drawing — top */}
          <motion.div
            className="absolute top-1/2 left-0 right-0 h-px origin-left"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(196,168,130,0.65), transparent)",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Center content */}
          <div className="relative z-10 text-center px-6">
            {/* Eyebrow — appears late */}
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.7, ease: "easeOut" }}
              className="font-sans text-[8px] tracking-[0.55em] uppercase text-tan/70 mb-12"
            >
              Ehden · Lebanon · 1850m
            </motion.p>

            {/* BTELAYA — mask wipe */}
            <div className="overflow-hidden mb-3">
              <motion.h1
                className="font-serif font-semibold text-cream leading-none tracking-[-0.02em]"
                style={{ fontSize: "clamp(3rem, 9vw, 6.5rem)", lineHeight: 0.95 }}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                BTELAYA
              </motion.h1>
            </div>

            {/* 1850 — italic tan */}
            <div className="overflow-hidden">
              <motion.p
                className="font-serif font-light italic text-tan leading-none"
                style={{ fontSize: "clamp(1.6rem, 4.5vw, 3.5rem)" }}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              >
                1850
              </motion.p>
            </div>

            {/* SVG ridge — draws under the title */}
            <svg
              viewBox="0 0 800 80"
              className="w-full max-w-2xl mx-auto mt-12"
              style={{ height: "clamp(40px, 7vw, 80px)" }}
              aria-hidden
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M 0 70 L 80 38 L 160 56 L 240 22 L 320 48 L 400 14 L 480 42 L 560 28 L 640 50 L 720 32 L 800 60"
                stroke="rgba(196,168,130,0.55)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 1.4, delay: 1.3, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.4, delay: 1.3 },
                }}
              />
            </svg>

            {/* Skip hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ duration: 0.6, delay: 2.0 }}
              className="font-sans text-[8px] tracking-[0.5em] uppercase text-cream/40 mt-14"
            >
              Tap anywhere to enter
            </motion.p>
          </div>

          {/* Horizontal line drawing — bottom */}
          <motion.div
            className="absolute bottom-1/2 left-0 right-0 h-px origin-right"
            style={{
              background:
                "linear-gradient(to right, transparent, rgba(196,168,130,0.65), transparent)",
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Floating ambient dots — give it depth */}
          {Array.from({ length: 12 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full"
              style={{
                width: Math.random() * 2 + 1,
                height: Math.random() * 2 + 1,
                background: "rgba(250,248,243,0.5)",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                filter: "blur(0.5px)",
              }}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: [0, 0.7, 0], y: -40 }}
              transition={{
                duration: 3 + Math.random() * 2,
                delay: Math.random() * 1.5,
                ease: "easeOut",
              }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
