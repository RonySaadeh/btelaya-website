"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { RevealLine } from "@/components/ui/RevealText";
import { images as siteImages, type SiteImage } from "@/lib/siteContent";

const galleryImages: readonly SiteImage[] = siteImages.gallery;

// Alternate heights for the film-strip rhythm
const heights = [
  "h-[70vh]",
  "h-[55vh]",
  "h-[75vh]",
  "h-[60vh]",
  "h-[65vh]",
  "h-[50vh]",
  "h-[72vh]",
  "h-[58vh]",
  "h-[68vh]",
];

export default function Gallery() {
  const trackRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Drag-to-scroll state
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (!trackRef.current) return;
    setIsDragging(true);
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
    trackRef.current.style.cursor = "grabbing";
    trackRef.current.style.userSelect = "none";
  }, []);

  const onMouseUp = useCallback(() => {
    setIsDragging(false);
    if (trackRef.current) {
      trackRef.current.style.cursor = "grab";
      trackRef.current.style.userSelect = "";
    }
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !trackRef.current) return;
      e.preventDefault();
      const x = e.pageX - trackRef.current.offsetLeft;
      const walk = (x - startX.current) * 1.4;
      trackRef.current.scrollLeft = scrollLeft.current - walk;
    },
    [isDragging]
  );

  // Touch support
  const onTouchStart = useCallback((e: React.TouchEvent) => {
    if (!trackRef.current) return;
    startX.current = e.touches[0].pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
  }, []);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    if (!trackRef.current) return;
    const x = e.touches[0].pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);

  return (
    <section id="gallery" className="bg-cream overflow-hidden py-20 lg:py-28">
      {/* ── Header ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mb-14">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <RevealLine delay={0}>
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-wine mb-5">
                A Glimpse
              </p>
            </RevealLine>
            <h2
              className="font-serif text-charcoal leading-none"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)", fontWeight: 600 }}
            >
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                className="inline-block"
              >
                The Beauty of Btelaya
              </motion.span>
            </h2>
          </div>
          <RevealLine delay={0.3}>
            <p className="font-sans text-xs text-stone/60 tracking-widest lg:text-right">
              Drag or swipe to explore →
            </p>
          </RevealLine>
        </div>

        {/* Expandable thin line */}
        <motion.div
          className="h-px w-full bg-border mt-10 origin-left"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      {/* ── Horizontal drag gallery ── */}
      <div
        ref={trackRef}
        className="flex gap-3 overflow-x-auto pb-0"
        style={{
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          cursor: "grab",
          WebkitOverflowScrolling: "touch",
        }}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onMouseMove={onMouseMove}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
      >
        {/* Leading spacer */}
        <div className="flex-none w-6 lg:w-12 xl:w-[calc((100vw-80rem)/2+3rem)]" />

        {/* Images */}
        {galleryImages.map((img: SiteImage, i: number) => (
          <GalleryItem key={i} img={img} index={i} heightClass={heights[i % heights.length]} />
        ))}

        {/* Trailing spacer */}
        <div className="flex-none w-6 lg:w-12 xl:w-[calc((100vw-80rem)/2+3rem)]" />
      </div>

      {/* ── Progress hint ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-10">
        <RevealLine delay={0.2} className="flex items-center gap-5">
          <div className="h-px flex-1 bg-border" />
          <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-stone/50">
            {galleryImages.length} images
          </p>
          <div className="h-px flex-1 bg-border" />
        </RevealLine>
      </div>

      {/* ── Instagram note ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 mt-8 text-center">
        <RevealLine delay={0.3}>
          <p className="font-sans text-[10px] text-stone/50 tracking-wider">
            Follow us on Instagram for more moments from the mountain.
          </p>
        </RevealLine>
      </div>
    </section>
  );
}

// ─── Single gallery item ─────────────────────────────────────────────────────

interface GalleryItemProps {
  img: { src: string; alt: string };
  index: number;
  heightClass: string;
}

function GalleryItem({ img, index, heightClass }: GalleryItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  // Stagger the vertical alignment — creates the film-strip feel
  const alignments = [
    "self-start",
    "self-center",
    "self-end",
    "self-center",
    "self-start",
  ];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex-none overflow-hidden group ${heightClass} ${alignments[index % 5]}`}
      style={{
        width: index % 3 === 0 ? "clamp(280px, 32vw, 520px)" : "clamp(220px, 24vw, 420px)",
      }}
    >
      <motion.div style={{ y }} className="absolute inset-0 scale-[1.15]">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          sizes="(max-width: 768px) 80vw, 35vw"
          draggable={false}
        />
      </motion.div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(26,26,26,0.6) 0%, transparent 55%)",
        }}
      />

      {/* Caption */}
      <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
        <p className="font-sans text-[9px] text-cream/75 tracking-wider leading-snug">
          {img.alt}
        </p>
      </div>
    </motion.div>
  );
}
