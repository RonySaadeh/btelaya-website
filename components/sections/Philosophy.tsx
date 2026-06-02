"use client";

import { motion } from "framer-motion";
import { RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { philosophy } = siteContent;

export default function Philosophy() {
  return (
    <section className="relative bg-charcoal overflow-hidden py-28 lg:py-40">
      {/* Cedar texture */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1448375240586-882707db888b?w=1600&q=55&auto=format&fit=crop')",
        }}
        aria-hidden
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(26,26,26,0.65) 100%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-12 text-center">
        {/* Top ornament */}
        <RevealLine delay={0} className="flex items-center justify-center gap-5 mb-16">
          <div className="h-px w-24 bg-wine/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-wine" />
          <div className="h-px w-24 bg-wine/50" />
        </RevealLine>

        {/* Main quote — the emotional climax of the site */}
        <motion.p
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-light italic text-cream leading-tight mb-7"
          style={{ fontSize: "clamp(2.2rem, 5.5vw, 4.5rem)" }}
        >
          &ldquo;{philosophy.quote}&rdquo;
        </motion.p>

        <RevealLine delay={0.55}>
          <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-tan mb-20">
            {philosophy.attribution}
          </p>
        </RevealLine>

        {/* Three pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-cream/8">
          {philosophy.pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25 + i * 0.15, ease: "easeOut" }}
              className="py-10 px-6 md:px-8 border-b md:border-b-0 md:border-r border-cream/8 last:border-0"
            >
              <p className="font-serif text-xl font-semibold text-tan mb-3">{pillar.title}</p>
              <p className="font-sans text-sm font-light text-cream/45 leading-relaxed">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom ornament */}
        <RevealLine delay={0.65} className="flex items-center justify-center gap-5 mt-16">
          <div className="h-px w-24 bg-wine/50" />
          <div className="w-1.5 h-1.5 rounded-full bg-wine" />
          <div className="h-px w-24 bg-wine/50" />
        </RevealLine>
      </div>
    </section>
  );
}
