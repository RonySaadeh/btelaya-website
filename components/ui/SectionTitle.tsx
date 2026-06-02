"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`mb-14 ${centered ? "text-center" : ""}`}
    >
      {eyebrow && (
        <p
          className={`font-sans text-xs font-medium tracking-[0.25em] uppercase mb-4 ${
            light ? "text-tan" : "text-wine"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif text-4xl md:text-5xl lg:text-6xl font-semibold leading-tight ${
          light ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-5 font-sans text-base md:text-lg font-light leading-relaxed max-w-2xl ${
            centered ? "mx-auto" : ""
          } ${light ? "text-cream/70" : "text-stone"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
