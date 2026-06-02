"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stats = [
  { value: "1850m", label: "Altitude" },
  { value: "Farm", label: "to Table" },
  { value: "Nature", label: "Stays" },
  { value: "Year", label: "Round" },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-36 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Image column ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Primary image */}
            <div className="relative h-[520px] lg:h-[640px] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=900&q=85&auto=format&fit=crop"
                alt="The farm and mountain landscape at Btelaya 1850, Ehden Lebanon"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* Subtle warm gradient to soften the image */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(107,32,55,0.08) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating altitude card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="absolute -bottom-8 -right-6 lg:-right-10 bg-wine text-cream px-8 py-7 hidden md:block shadow-2xl"
            >
              <p className="font-serif text-5xl font-semibold leading-none">1850</p>
              <p className="font-sans text-[9px] tracking-[0.28em] uppercase text-tan mt-2">
                Metres Above Sea Level
              </p>
            </motion.div>

            {/* Small accent image — top left offset */}
            <motion.div
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.55, ease: "easeOut" }}
              className="absolute -top-6 -left-6 lg:-left-10 w-36 h-44 hidden lg:block overflow-hidden border-4 border-cream shadow-xl"
            >
              <Image
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&q=80&auto=format&fit=crop"
                alt="Mountain mist and atmosphere at Btelaya"
                fill
                className="object-cover"
                sizes="144px"
              />
            </motion.div>
          </motion.div>

          {/* ── Text column ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {/* Eyebrow */}
            <p className="font-sans text-[10px] tracking-[0.38em] uppercase text-wine mb-5">
              Our Story
            </p>

            {/* Title */}
            <h2 className="font-serif text-4xl md:text-5xl font-semibold text-charcoal leading-tight mb-7">
              A Retreat Rooted
              <br />
              <span className="font-light italic">in the Mountain</span>
            </h2>

            {/* Divider */}
            <div className="w-12 h-px bg-wine mb-8" />

            {/* Body copy */}
            <div className="space-y-5 font-sans text-sm font-light text-stone leading-[1.85] mb-10">
              <p>
                Nestled at 1850 metres in the mountains of Ehden, Btelaya is not simply a destination
                — it is a feeling. The air is cleaner here, the silence deeper, and the connection to
                the land undeniable.
              </p>
              <p>
                What began as a love for the land has grown into a living farm, a restaurant, and a
                place to stay. We grow what we serve, we care for what surrounds us, and we welcome
                guests as if welcoming them home — into a home surrounded by ancient cedar forests,
                open skies, and the rhythm of nature.
              </p>
              <p>
                Whether you come for an afternoon of farm-to-table dining, a weekend beneath the
                stars, or simply to breathe mountain air, Btelaya 1850 offers a refined retreat
                where slowness is celebrated and beauty is everywhere.
              </p>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 pt-8 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="font-serif text-2xl font-semibold text-charcoal">{stat.value}</p>
                  <p className="font-sans text-[10px] text-stone uppercase tracking-wider mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 mt-10 font-sans text-xs font-medium tracking-[0.25em] uppercase text-wine hover:text-wine-dark border-b border-wine/30 hover:border-wine pb-0.5 transition-all duration-300"
            >
              Begin Your Visit
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
