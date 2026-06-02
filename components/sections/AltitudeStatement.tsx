"use client";

import { motion } from "framer-motion";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { altitude } = siteContent;

export default function AltitudeStatement() {
  return (
    <section
      id="about"
      className="relative bg-charcoal overflow-hidden py-24 lg:py-36"
    >
      {/* ── Monumental "1850" backdrop ── */}
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        aria-hidden
      >
        <span
          className="font-serif font-semibold text-cream leading-none"
          style={{
            fontSize: "clamp(14rem, 45vw, 38rem)",
            opacity: 0.032,
            letterSpacing: "-0.04em",
          }}
        >
          1850
        </span>
      </div>

      {/* ── Subtle mountain texture ── */}
      <div
        className="absolute inset-0 opacity-[0.05] bg-cover bg-center pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=50&auto=format&fit=crop')",
        }}
        aria-hidden
      />

      {/* ── Vignette ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 25%, rgba(26,26,26,0.65) 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

          {/* ── Left: credential data ── */}
          <motion.div
            className="lg:col-span-4 xl:col-span-3"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="space-y-0">
              {altitude.credentials.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: "easeOut" }}
                  className="py-5 border-b border-cream/10 last:border-0"
                >
                  <p className="font-sans text-[9px] tracking-[0.38em] uppercase text-wine mb-1.5">
                    {item.label}
                  </p>
                  <p className="font-serif text-lg text-cream font-light">
                    {item.value}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* ── Thin vertical divider ── */}
          <motion.div
            className="hidden lg:block lg:col-span-1 w-px self-stretch mx-auto"
            initial={{ scaleY: 0, opacity: 0 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            style={{ background: "rgba(196,168,130,0.18)", originY: 0 }}
          />

          {/* ── Right: statement ── */}
          <div className="lg:col-span-7 xl:col-span-8 lg:pl-4">
            <RevealLine delay={0.1} className="mb-10">
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-tan">
                {altitude.eyebrow}
              </p>
            </RevealLine>

            <h2
              className="font-serif font-light italic text-cream leading-tight mb-10"
              style={{ fontSize: "clamp(2rem, 3.8vw, 3.4rem)" }}
            >
              <RevealBlock delay={0.2} stagger={0.05} duration={1}>
                {altitude.statement}
              </RevealBlock>
            </h2>

            {/* Divider line */}
            <motion.div
              className="h-px w-16 bg-wine mb-10 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
            />

            <RevealLine delay={0.55} className="mb-14">
              <p className="font-sans text-sm font-light text-cream/50 leading-[1.9] max-w-lg">
                {altitude.body}
              </p>
            </RevealLine>

            {/* CTA row */}
            <RevealLine delay={0.7}>
              <div className="flex flex-wrap gap-5 items-center">
                <a
                  href="#stays"
                  className="font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-10 py-4 border border-cream/25 text-cream/75 hover:border-tan hover:text-tan transition-all duration-500"
                >
                  Explore Stays
                </a>
                <a
                  href="#contact"
                  className="font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-10 py-4 bg-wine text-cream hover:bg-wine-dark transition-all duration-500"
                >
                  Book a Visit
                </a>
              </div>
            </RevealLine>
          </div>
        </div>
      </div>
    </section>
  );
}
