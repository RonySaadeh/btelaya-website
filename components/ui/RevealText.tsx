"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface RevealTextProps {
  /** Text to animate word-by-word. Can be a string or React node (for mixed styles). */
  children: string;
  className?: string;
  /** Base delay before words start revealing */
  delay?: number;
  /** Stagger between each word */
  stagger?: number;
  /** Animation duration per word */
  duration?: number;
  /** Trigger once and stay visible */
  once?: boolean;
}

/**
 * Reveals text word-by-word with a clipping animation.
 * Each word rises from below its container — the classic luxury editorial effect.
 */
export default function RevealText({
  children,
  className = "",
  delay = 0,
  stagger = 0.065,
  duration = 0.85,
  once = true,
}: RevealTextProps) {
  const words = children.split(" ").filter(Boolean);

  return (
    <span className={`inline ${className}`} aria-label={children}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden"
          style={{ verticalAlign: "bottom" }}
        >
          <motion.span
            className="inline-block"
            initial={{ y: "105%", opacity: 0 }}
            whileInView={{ y: "0%", opacity: 1 }}
            viewport={{ once }}
            transition={{
              duration,
              delay: delay + i * stagger,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

// ── Convenience wrapper for a full block element ──────────────────────────────

interface RevealBlockProps {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
}

export function RevealBlock({
  as: Tag = "h2",
  children,
  className = "",
  delay = 0,
  stagger = 0.065,
  duration = 0.85,
}: RevealBlockProps) {
  return (
    <Tag className={className}>
      <RevealText delay={delay} stagger={stagger} duration={duration}>
        {children}
      </RevealText>
    </Tag>
  );
}

// ── Single-line fade + slide (for body copy / subtitles) ──────────────────────

interface RevealLineProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
}

export function RevealLine({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  distance = 18,
}: RevealLineProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
