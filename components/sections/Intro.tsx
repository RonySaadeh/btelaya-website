"use client";

import { motion } from "framer-motion";
import { RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { intro, meta } = siteContent;

export default function Intro() {
  return (
    <section className="relative bg-cream overflow-hidden py-24 lg:py-36">
      {/* Fine top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-border" />

      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        {/* Centered layout — typography AS the design */}
        <div className="flex flex-col items-center text-center">

          {/* Ornament */}
          <RevealLine delay={0} className="flex items-center gap-5 mb-14">
            <div className="h-px w-16 bg-wine/50" />
            <div className="w-1 h-1 rounded-full bg-wine" />
            <div className="h-px w-16 bg-wine/50" />
          </RevealLine>

          {/* The big statement */}
          <h2
            className="font-serif font-light text-charcoal leading-tight mb-10 max-w-3xl"
            style={{ fontSize: "clamp(1.85rem, 3.5vw, 3rem)" }}
          >
            <motion.span
              className="inline"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              {intro.statement}
            </motion.span>
          </h2>

          {/* Fine divider */}
          <motion.div
            className="h-px w-10 bg-tan/60 mb-10"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          />

          {/* Body — very refined, small */}
          <RevealLine delay={0.45} className="max-w-2xl">
            <p className="font-sans text-sm font-light text-stone leading-[1.95] tracking-wide">
              {intro.detail}
            </p>
          </RevealLine>

          {/* Metadata row */}
          <RevealLine delay={0.65} className="mt-14">
            <div className="flex flex-wrap items-center justify-center gap-8">
              {[
                { label: "Altitude", value: meta.altitude },
                { label: "Location", value: meta.location },
                { label: "Season", value: "Year-round" },
              ].map((item) => (
                <div key={item.label} className="text-center">
                  <p className="font-sans text-[8px] tracking-[0.42em] uppercase text-wine mb-1.5">
                    {item.label}
                  </p>
                  <p className="font-serif text-base text-charcoal font-light">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </RevealLine>
        </div>
      </div>

      {/* Fine bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-border" />
    </section>
  );
}
