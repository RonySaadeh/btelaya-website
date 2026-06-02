"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { RevealBlock, RevealLine } from "@/components/ui/RevealText";
import { siteContent } from "@/lib/siteContent";

const { experiences } = siteContent;

export default function Experiences() {
  return (
    <section id="experiences" className="py-24 lg:py-36 bg-sand">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <RevealLine delay={0}>
              <p className="font-sans text-[9px] tracking-[0.45em] uppercase text-wine mb-5">
                At Btelaya 1850
              </p>
            </RevealLine>
            <h2
              className="font-serif text-charcoal leading-none"
              style={{ fontSize: "clamp(2.8rem, 5.5vw, 5rem)", fontWeight: 600 }}
            >
              <RevealBlock delay={0.1} stagger={0.06}>The Experiences</RevealBlock>
            </h2>
          </div>
          <RevealLine delay={0.3} className="lg:max-w-xs lg:text-right">
            <p className="font-sans text-sm font-light text-stone">
              Every visit offers something different. Come for one thing and stay for many.
            </p>
          </RevealLine>
        </div>

        {/* Photo grid — asymmetric editorial */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 auto-rows-[260px] lg:auto-rows-[300px]">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} exp={exp} index={i} />
          ))}
        </div>

        {/* CTA */}
        <RevealLine delay={0.2} className="text-center mt-14">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 font-sans text-[10px] font-medium tracking-[0.32em] uppercase px-12 py-4 bg-wine text-cream hover:bg-wine-dark transition-all duration-500"
          >
            Plan Your Visit
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </RevealLine>
      </div>
    </section>
  );
}

// ─── Experience card ──────────────────────────────────────────────────────────

interface Exp {
  id: string;
  title: string;
  description: string;
  image: { src: string; alt: string };
  wide?: boolean;
}

function ExperienceCard({ exp, index }: { exp: Exp; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.975 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className={`relative overflow-hidden group cursor-default ${
        exp.wide ? "col-span-2 lg:col-span-2" : "col-span-1"
      }`}
    >
      <Image
        src={exp.image.src}
        alt={exp.image.alt}
        fill
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        sizes="(max-width: 768px) 50vw, 33vw"
      />

      {/* Permanent gradient */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(26,26,26,0.90) 0%, rgba(26,26,26,0.30) 45%, transparent 100%)",
        }}
      />

      {/* Text */}
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-7 z-10">
        <p className="font-sans text-[8px] tracking-[0.38em] uppercase text-tan/75 mb-2">
          Experience
        </p>
        <h3 className="font-serif text-lg lg:text-xl font-semibold text-cream leading-snug mb-2">
          {exp.title}
        </h3>

        {/* Reveal on hover */}
        <div
          className="overflow-hidden max-h-0 group-hover:max-h-20 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-500 ease-out"
        >
          <p className="font-sans text-xs font-light text-cream/65 leading-relaxed">
            {exp.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
