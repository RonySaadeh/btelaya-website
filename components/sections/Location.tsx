"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent, images } from "@/lib/siteContent";

const { location } = siteContent;

export default function Location() {
  const imgRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: imgRef,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section id="location" className="bg-sand py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <RevealLine delay={0}>
            <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-wine mb-5">
              {location.eyebrow}
            </p>
          </RevealLine>
          <h2
            className="font-serif text-charcoal leading-none"
            style={{ fontSize: "clamp(3rem, 6vw, 5.5rem)", fontWeight: 600 }}
          >
            <RevealBlock delay={0.1} stagger={0.06}>{location.headline}</RevealBlock>
          </h2>
          <RevealLine delay={0.3} className="mt-3">
            <p className="font-serif font-light italic text-stone text-2xl">
              {location.subheadline}
            </p>
          </RevealLine>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* ── Image ── */}
          <div ref={imgRef} className="relative overflow-hidden" style={{ height: "clamp(360px, 50vw, 560px)" }}>
            <motion.div style={{ y: imgY }} className="absolute inset-0 scale-[1.2]">
              <Image
                src={images.mountainMist.src}
                alt={images.mountainMist.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, rgba(232,220,200,0.35) 0%, transparent 55%)",
              }}
            />
            {/* Coordinates overlay */}
            <div className="absolute bottom-6 left-6">
              <p className="font-sans text-[9px] tracking-[0.38em] uppercase text-cream/70 mb-1">
                Coordinates
              </p>
              <p className="font-serif text-cream text-lg font-light">
                {siteContent.meta.coordinates}
              </p>
            </div>
            {/* Pin dot */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="w-3 h-3 rounded-full bg-wine shadow-lg" />
              <div className="w-px h-6 bg-wine mx-auto" />
            </div>
          </div>

          {/* ── Details ── */}
          <div>
            <RevealLine delay={0.2} className="mb-10">
              <p className="font-sans text-sm font-light text-stone leading-relaxed">
                {location.body}
              </p>
            </RevealLine>

            <div className="space-y-0">
              {location.details.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08 }}
                  className="flex gap-6 py-5 border-b border-border last:border-0"
                >
                  <div className="w-28 flex-shrink-0">
                    <p className="font-sans text-[9px] tracking-[0.32em] uppercase text-wine">
                      {item.label}
                    </p>
                  </div>
                  <p className="font-sans text-sm text-charcoal font-light">{item.value}</p>
                </motion.div>
              ))}
            </div>

            <RevealLine delay={0.6} className="mt-10">
              <a
                href={location.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-10 py-4 bg-wine text-cream hover:bg-wine-dark transition-all duration-500"
              >
                Get Directions
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </RevealLine>
          </div>
        </div>
      </div>
    </section>
  );
}
