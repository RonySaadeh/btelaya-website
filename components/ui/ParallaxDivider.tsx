"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxDividerProps {
  image: string;
  imageAlt?: string;
  height?: string;
  /** dark = light text on dark overlay, light = dark text on light overlay */
  overlayIntensity?: "subtle" | "medium" | "strong";
  /** Optional centered quote */
  quote?: string;
  quoteAttribution?: string;
  /** Tint the bottom edge to match the next section */
  bottomTint?: "cream" | "sand" | "charcoal" | "none";
}

const tintMap = {
  cream: "rgba(250,248,243,0.25)",
  sand: "rgba(232,220,200,0.25)",
  charcoal: "rgba(26,26,26,0.40)",
  none: "transparent",
};

const overlayMap = {
  subtle: 0.35,
  medium: 0.55,
  strong: 0.72,
};

export default function ParallaxDivider({
  image,
  imageAlt = "",
  height = "h-[420px]",
  overlayIntensity = "medium",
  quote,
  quoteAttribution,
  bottomTint = "none",
}: ParallaxDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  /* Background moves at 40% of scroll speed — creates depth illusion */
  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);
  const opacity = overlayMap[overlayIntensity];

  return (
    <div ref={ref} className={`relative ${height} overflow-hidden`} aria-label={imageAlt}>
      {/* ── Parallax background ── */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${image}')`,
            willChange: "transform",
          }}
        />
      </motion.div>

      {/* ── Dark atmospheric overlay ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom,
            rgba(26,26,26,${opacity}) 0%,
            rgba(26,26,26,${opacity * 0.6}) 50%,
            rgba(26,26,26,${opacity}) 100%)`,
        }}
      />

      {/* ── Bottom tint to blend into next section ── */}
      {bottomTint !== "none" && (
        <div
          className="absolute bottom-0 left-0 right-0 h-28 pointer-events-none"
          style={{
            background: `linear-gradient(to top, ${tintMap[bottomTint]} 0%, transparent 100%)`,
          }}
        />
      )}

      {/* ── Optional quote ── */}
      {quote && (
        <div className="absolute inset-0 flex items-center justify-center z-10 px-6">
          <div className="text-center max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="font-serif font-light italic text-cream leading-relaxed mb-5"
              style={{ fontSize: "clamp(1.5rem, 3.5vw, 2.5rem)" }}
            >
              &ldquo;{quote}&rdquo;
            </motion.p>
            {quoteAttribution && (
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="font-sans text-[10px] tracking-[0.35em] uppercase text-tan"
              >
                {quoteAttribution}
              </motion.p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
