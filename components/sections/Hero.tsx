"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import Ticker from "@/components/ui/Ticker";
import MagneticButton from "@/components/ui/MagneticButton";
import { siteContent, images } from "@/lib/siteContent";

const { hero, ticker } = siteContent;

/**
 * Hero — the cinematic arrival.
 *
 * Construction:
 *  • 3 stacked layers (sky / mountain / mist) each transformed in 3D
 *    with their own scroll parallax AND mouse-tilt parallax.
 *  • Outer container uses CSS perspective so mouse motion creates
 *    real depth, not flat 2D translation.
 *  • Massive "BTELAYA" type with character-mask reveal.
 *  • Bottom mask gradient aggressively wipes the hero into the next
 *    section so the transition feels like emerging from atmosphere.
 *  • Ticker + scroll indicator complete the editorial frame.
 */
export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);

  // ── Scroll-based parallax ────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const scrollSky = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const scrollMtn = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);
  const scrollMist = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  // ── Mouse-driven tilt for true depth ─────────────────────────────────
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { damping: 30, stiffness: 130, mass: 0.5 });
  const smy = useSpring(my, { damping: 30, stiffness: 130, mass: 0.5 });

  // Each layer translates by a different amount based on mouse position
  const skyTilt = useTransform(smx, (v) => v * 8);
  const skyTiltY = useTransform(smy, (v) => v * 6);
  const mtnTilt = useTransform(smx, (v) => v * 18);
  const mtnTiltY = useTransform(smy, (v) => v * 12);
  const mistTilt = useTransform(smx, (v) => v * 28);
  const mistTiltY = useTransform(smy, (v) => v * 18);
  const titleTilt = useTransform(smx, (v) => v * -6);
  const titleTiltY = useTransform(smy, (v) => v * -4);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Range -1..1
      mx.set((e.clientX / w - 0.5) * 2);
      my.set((e.clientY / h - 0.5) * 2);
    }
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  return (
    <section
      ref={containerRef}
      id="home"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
      style={{ perspective: "1200px" }}
      aria-label="Btelaya 1850 — Mountain farm retreat, Ehden, Lebanon"
    >
      {/* ╔═══════════════ DEPTH STACK ═══════════════╗ */}
      {/* Each layer is positioned in 3D and moved at a different rate. */}

      {/* Layer 1 — distant sky/atmosphere (slowest) */}
      <motion.div
        style={{
          y: scrollSky,
          x: skyTilt,
          translateY: skyTiltY,
          transformStyle: "preserve-3d",
          translateZ: -200,
        }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center scale-[1.18]"
          style={{
            backgroundImage: `url('${images.hero.src}')`,
            filter: "blur(2px) brightness(0.85)",
          }}
        />
      </motion.div>

      {/* Layer 2 — mid mountain (medium depth) */}
      <motion.div
        style={{
          y: scrollMtn,
          x: mtnTilt,
          translateY: mtnTiltY,
          transformStyle: "preserve-3d",
        }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center animate-ken-burns scale-[1.12]"
          style={{
            backgroundImage: `url('${images.hero.src}')`,
          }}
        />
      </motion.div>

      {/* Atmospheric overlays */}
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(26,26,26,0.55) 0%, rgba(26,26,26,0.10) 38%, rgba(26,26,26,0.05) 58%, rgba(26,26,26,0.78) 100%)",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 18% 50%, rgba(26,26,26,0.30) 0%, transparent 55%)",
        }}
        aria-hidden
      />

      {/* Layer 3 — foreground mist (fastest, most depth) */}
      <motion.div
        style={{
          y: scrollMist,
          x: mistTilt,
          translateY: mistTiltY,
        }}
        className="absolute inset-0 z-20 pointer-events-none overflow-hidden"
        aria-hidden
      >
        <div
          className="animate-mist-1 absolute"
          style={{
            bottom: "5%",
            left: "-10%",
            width: "65%",
            height: "45%",
            background:
              "radial-gradient(ellipse at 40% 60%, rgba(250,248,243,0.18) 0%, transparent 65%)",
            filter: "blur(50px)",
            borderRadius: "50%",
          }}
        />
        <div
          className="animate-mist-2 absolute"
          style={{
            bottom: "0%",
            right: "-5%",
            width: "55%",
            height: "32%",
            background:
              "radial-gradient(ellipse at 60% 40%, rgba(250,248,243,0.14) 0%, transparent 65%)",
            filter: "blur(56px)",
            borderRadius: "50%",
          }}
        />
        <div
          className="animate-mist-3 absolute"
          style={{
            top: "42%",
            left: "5%",
            width: "90%",
            height: "25%",
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(250,248,243,0.10) 0%, transparent 65%)",
            filter: "blur(64px)",
            borderRadius: "50%",
          }}
        />
      </motion.div>

      {/* Bottom curtain — fades hero into the next section's cream */}
      <div
        className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none"
        style={{
          height: "240px",
          background:
            "linear-gradient(to top, rgba(250,248,243,0.65) 0%, rgba(250,248,243,0.15) 50%, transparent 100%)",
        }}
        aria-hidden
      />

      {/* ╔═══════════════ TICKER ═══════════════╗ */}
      <div className="relative z-30 pt-[84px]">
        <div className="border-t border-b border-cream/15 py-3">
          <Ticker items={ticker} variant="light" duration={38} />
        </div>
      </div>

      {/* ╔═══════════════ CENTER CONTENT ═══════════════╗ */}
      <motion.div
        style={{
          y: titleY,
          opacity: titleOpacity,
          scale: titleScale,
          x: titleTilt,
          translateY: titleTiltY,
        }}
        className="relative z-30 flex flex-col items-center justify-center flex-1 px-6 text-center pb-28"
      >
        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
          className="font-sans text-[9px] font-light tracking-[0.55em] uppercase text-cream/55 mb-8"
        >
          {hero.eyebrow}
        </motion.p>

        {/* Side ornament */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="w-12 h-px bg-tan/40 mb-10 origin-center"
        />

        {/* BTELAYA — character-by-character reveal */}
        <h1
          className="font-serif font-semibold text-cream leading-none tracking-[-0.02em] flex"
          style={{ fontSize: "clamp(5rem, 17vw, 15rem)", lineHeight: 0.9 }}
        >
          {"BTELAYA".split("").map((char, i) => (
            <span key={i} className="overflow-hidden inline-block" style={{ verticalAlign: "bottom" }}>
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 1.1,
                  delay: 0.7 + i * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* 1850 */}
        <div className="overflow-hidden mt-2">
          <motion.p
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.1, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light italic text-tan leading-none"
            style={{ fontSize: "clamp(2.8rem, 8vw, 7rem)" }}
          >
            1850
          </motion.p>
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.4, ease: "easeOut" }}
          className="font-sans text-sm font-light text-cream/65 tracking-wider max-w-md mt-12 mb-10"
        >
          {hero.tagline}
        </motion.p>

        {/* CTAs — magnetic */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton
            href={hero.ctas.primary.href}
            ariaLabel={hero.ctas.primary.label}
            className="font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-12 py-4 bg-wine text-cream hover:bg-wine-dark transition-colors duration-500 w-full sm:w-auto text-center overflow-hidden"
          >
            {hero.ctas.primary.label}
          </MagneticButton>
          <MagneticButton
            href={hero.ctas.secondary.href}
            ariaLabel={hero.ctas.secondary.label}
            strength={0.22}
            innerStrength={0.4}
            className="font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-12 py-4 border border-cream/40 text-cream/85 hover:border-tan hover:text-tan transition-colors duration-500 w-full sm:w-auto text-center overflow-hidden"
          >
            {hero.ctas.secondary.label}
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* ╔═══════════════ SCROLL INDICATOR ═══════════════╗ */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovering ? 0.4 : 1 }}
        transition={{ duration: 1.2, delay: 2.2 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-3 pointer-events-none"
      >
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2"
        >
          <span className="font-sans text-[8px] tracking-[0.55em] uppercase text-cream/35">
            Scroll to enter
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-cream/40 to-transparent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
