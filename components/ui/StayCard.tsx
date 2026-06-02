"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface StayCardProps {
  image: string;
  imageAlt: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  index?: number;
}

export default function StayCard({
  image,
  imageAlt,
  category,
  title,
  description,
  features,
  index = 0,
}: StayCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.15 }}
      className="group bg-white border border-border overflow-hidden hover:shadow-2xl transition-shadow duration-500"
    >
      {/* Image */}
      <div className="relative h-72 md:h-80 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
        <span className="absolute top-5 left-5 font-sans text-xs tracking-[0.2em] uppercase text-cream bg-wine px-3 py-1.5">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="font-serif text-2xl font-semibold text-charcoal mb-3">{title}</h3>
        <p className="font-sans text-sm font-light text-stone leading-relaxed mb-6">{description}</p>

        {/* Features */}
        <ul className="space-y-2 mb-8">
          {features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 font-sans text-sm text-charcoal/80">
              <span className="w-1 h-1 rounded-full bg-wine flex-shrink-0" />
              {feature}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="inline-flex items-center gap-2 font-sans text-xs font-medium tracking-[0.2em] uppercase text-wine hover:text-wine-dark border-b border-wine/30 hover:border-wine pb-0.5 transition-all duration-300"
        >
          Enquire & Book
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </motion.article>
  );
}
