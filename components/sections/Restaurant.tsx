"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent, images } from "@/lib/siteContent";

const { restaurant } = siteContent;

export default function Restaurant() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start end", "end start"],
  });
  const bannerY = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section id="restaurant" className="bg-charcoal">
      {/* ── Full-bleed cinematic image ── */}
      <div
        ref={bannerRef}
        className="relative overflow-hidden"
        style={{ height: "clamp(500px, 80vh, 900px)" }}
      >
        {/* Parallax image */}
        <motion.div style={{ y: bannerY }} className="absolute inset-0 scale-[1.2]">
          <Image
            src={images.restaurantHero.src}
            alt={images.restaurantHero.alt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </motion.div>

        {/* Gradient — heavy left for text, bottom fade */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to right, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.50) 45%, rgba(26,26,26,0.18) 100%)",
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(26,26,26,0.6) 0%, transparent 40%)",
          }}
        />

        {/* ── Over-image text ── */}
        <div className="absolute inset-0 flex items-end lg:items-center">
          <div className="px-8 lg:px-20 xl:px-28 pb-12 lg:pb-0 max-w-2xl">
            <RevealLine delay={0.1}>
              <p className="font-sans text-[9px] tracking-[0.48em] uppercase text-tan mb-7">
                {restaurant.eyebrow}
              </p>
            </RevealLine>

            {/* The headline — big, bold, italic mix */}
            <div
              className="font-serif text-cream leading-none mb-3"
              style={{ fontSize: "clamp(3rem, 6.5vw, 6rem)" }}
            >
              <RevealBlock delay={0.2} stagger={0.04} duration={1.1}>
                Fresh. Honest.
              </RevealBlock>
            </div>
            <div
              className="font-serif font-light italic text-tan leading-none mb-10"
              style={{ fontSize: "clamp(3rem, 6.5vw, 6rem)" }}
            >
              <RevealBlock delay={0.4} stagger={0.04} duration={1.1}>
                Lebanese.
              </RevealBlock>
            </div>

            <RevealLine delay={0.65}>
              <a
                href="#contact"
                className="inline-flex items-center gap-3 font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-10 py-4 bg-wine text-cream hover:bg-wine-dark transition-all duration-500"
              >
                Reserve a Table
              </a>
            </RevealLine>
          </div>
        </div>

        {/* ── Bottom Ticker strip ── */}
        <div className="absolute bottom-0 left-0 right-0 bg-charcoal/60 backdrop-blur-sm border-t border-cream/10 py-3">
          <div
            className="inline-flex whitespace-nowrap"
            style={{ animation: "ticker 30s linear infinite" }}
          >
            {[
              "Farm to Table · Open Kitchen · Mountain Air · Lebanese Cuisine · Seasonal Menu · Fresh Daily ·",
              "Farm to Table · Open Kitchen · Mountain Air · Lebanese Cuisine · Seasonal Menu · Fresh Daily ·",
            ].map((t, i) => (
              <span
                key={i}
                className="font-sans text-[9px] tracking-[0.4em] text-cream/25 px-2"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ── Editorial content ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* ── Left: story ── */}
          <div>
            <RevealLine delay={0.1} className="mb-8">
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-tan">
                {restaurant.tagline}
              </p>
            </RevealLine>

            {restaurant.story.map((paragraph, i) => (
              <RevealLine
                key={i}
                delay={0.2 + i * 0.15}
                className={`font-sans text-sm font-light text-cream/55 leading-[1.95] ${
                  i < restaurant.story.length - 1 ? "mb-6" : ""
                }`}
              >
                <p>{paragraph}</p>
              </RevealLine>
            ))}

            {/* Farm image accent */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5, ease: "easeOut" }}
              className="relative mt-12 overflow-hidden"
              style={{ height: "clamp(200px, 28vw, 380px)" }}
            >
              <Image
                src={images.restaurantFarm.src}
                alt={images.restaurantFarm.alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(26,26,26,0.45) 0%, transparent 55%)",
                }}
              />
              <div className="absolute bottom-5 left-5">
                <p className="font-sans text-[8px] tracking-[0.38em] uppercase text-cream/70">
                  Grown here · Served here
                </p>
              </div>
            </motion.div>
          </div>

          {/* ── Right: menu ── */}
          <div className="lg:pt-12">
            <RevealLine delay={0.2} className="mb-10">
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-tan/60">
                On the Menu
              </p>
            </RevealLine>

            <div className="space-y-0">
              {restaurant.menuItems.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: 0.1 + i * 0.1, ease: "easeOut" }}
                  className="group py-7 border-b border-cream/10 last:border-0 flex gap-6 items-start"
                >
                  <span
                    className="font-serif text-wine/60 font-light leading-none flex-shrink-0 mt-1"
                    style={{ fontSize: "1.1rem" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-serif text-lg text-cream font-light mb-1.5">
                      {item.title}
                    </p>
                    <p className="font-sans text-xs font-light text-cream/40 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <RevealLine delay={0.6} className="mt-8">
              <p className="font-sans text-xs font-light text-cream/30 italic">
                {restaurant.menuNote}
              </p>
            </RevealLine>
          </div>
        </div>
      </div>
    </section>
  );
}
