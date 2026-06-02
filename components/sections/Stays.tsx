"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { stays } = siteContent;

export default function Stays() {
  return (
    <section id="stays" className="bg-cream">
      {/* ── Section header ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-24 pb-16 lg:pt-32 lg:pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div>
            <RevealLine delay={0}>
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-wine mb-5">
                Where You Will Sleep
              </p>
            </RevealLine>
            <h2
              className="font-serif text-charcoal leading-none"
              style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 600 }}
            >
              <RevealBlock delay={0.1} stagger={0.06}>Your Stay at Btelaya</RevealBlock>
            </h2>
          </div>
          <RevealLine delay={0.3} className="lg:max-w-xs lg:text-right">
            <p className="font-sans text-sm font-light text-stone leading-relaxed">
              Choose your way to rest at 1850m — in a canvas tent beneath the stars,
              or a bungalow within the cedar forest.
            </p>
          </RevealLine>
        </div>

        {/* Fine divider */}
        <motion.div
          className="h-px w-full bg-border mt-12 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      {/* ── Stay panels — full-width alternating layout ── */}
      {stays.map((stay, i) => (
        <StayPanel key={stay.id} stay={stay} index={i} />
      ))}

      {/* ── Bottom note ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-t border-border">
        <RevealLine delay={0}>
          <p className="font-sans text-xs font-light text-stone/70 text-center tracking-wide">
            All stays include access to the farm, nature trails, and common areas. Farm breakfast on request.
          </p>
        </RevealLine>
      </div>
    </section>
  );
}

// ─── Individual stay panel ────────────────────────────────────────────────────

interface Stay {
  id: string;
  category: string;
  number: string;
  title: string;
  headline: string;
  description: string;
  details: string;
  cta: { label: string; href: string };
  image: { src: string; alt: string };
  layout: "image-left" | "image-right";
}

function StayPanel({ stay, index }: { stay: Stay; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const isImageLeft = stay.layout === "image-left";

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 lg:grid-cols-5 min-h-[85vh]"
    >
      {/* ── Image column — takes 3 of 5 cols ── */}
      <motion.div
        className={`relative overflow-hidden lg:col-span-3 h-[60vw] lg:h-auto min-h-[460px] ${
          isImageLeft ? "lg:order-1" : "lg:order-2"
        }`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: "easeOut" }}
      >
        {/* Parallax image wrapper */}
        <motion.div
          style={{ y: imageY }}
          className="absolute inset-0 scale-[1.15]"
        >
          <Image
            src={stay.image.src}
            alt={stay.image.alt}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 60vw"
            priority={index === 0}
          />
        </motion.div>

        {/* Subtle vignette on image */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isImageLeft
              ? "linear-gradient(to right, transparent 60%, rgba(250,248,243,0.12) 100%)"
              : "linear-gradient(to left, transparent 60%, rgba(250,248,243,0.12) 100%)",
          }}
        />

        {/* Number + Category badge — top corner */}
        <div
          className={`absolute top-8 ${isImageLeft ? "left-8" : "right-8"} flex items-center gap-4`}
        >
          <span className="font-sans text-[9px] tracking-[0.38em] uppercase text-cream bg-wine px-3 py-1.5">
            {stay.category}
          </span>
        </div>

        {/* Large ghost number — bottom corner */}
        <div
          className={`absolute bottom-6 ${isImageLeft ? "left-8" : "right-8"} select-none pointer-events-none`}
          aria-hidden
        >
          <span
            className="font-serif font-semibold text-cream leading-none"
            style={{ fontSize: "clamp(4rem, 8vw, 7rem)", opacity: 0.18 }}
          >
            {stay.number}
          </span>
        </div>
      </motion.div>

      {/* ── Text column — takes 2 of 5 cols ── */}
      <div
        className={`lg:col-span-2 flex items-center bg-cream ${
          isImageLeft ? "lg:order-2" : "lg:order-1"
        } px-8 py-14 lg:px-12 xl:px-16 lg:py-0`}
      >
        <div className="max-w-md">
          <RevealLine delay={0.1} className="mb-6">
            <p className="font-sans text-[9px] tracking-[0.42em] uppercase text-wine">
              {stay.number} — {stay.category}
            </p>
          </RevealLine>

          <h3
            className="font-serif text-charcoal leading-tight mb-4"
            style={{ fontSize: "clamp(2.2rem, 4vw, 3.2rem)", fontWeight: 600 }}
          >
            <RevealBlock delay={0.15} stagger={0.06} duration={0.9}>
              {stay.title}
            </RevealBlock>
          </h3>

          <RevealLine delay={0.3} className="mb-8">
            <p className="font-serif font-light italic text-stone text-xl">
              {stay.headline}
            </p>
          </RevealLine>

          {/* Fine divider */}
          <motion.div
            className="h-px w-10 bg-wine mb-8 origin-left"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
          />

          <RevealLine delay={0.45} className="mb-8">
            <p className="font-sans text-sm font-light text-stone leading-[1.9]">
              {stay.description}
            </p>
          </RevealLine>

          {/* Details — a single line instead of bullets */}
          <RevealLine delay={0.55} className="mb-10">
            <p className="font-sans text-[10px] tracking-[0.2em] text-stone/60 leading-relaxed">
              {stay.details}
            </p>
          </RevealLine>

          <RevealLine delay={0.65}>
            <a
              href={stay.cta.href}
              className="inline-flex items-center gap-3 font-sans text-[10px] font-medium tracking-[0.32em] uppercase text-wine hover:text-wine-dark border-b border-wine/25 hover:border-wine pb-0.5 transition-all duration-300"
            >
              {stay.cta.label}
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </RevealLine>
        </div>
      </div>
    </div>
  );
}
