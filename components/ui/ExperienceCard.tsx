"use client";

import { motion } from "framer-motion";

interface ExperienceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  index?: number;
}

export default function ExperienceCard({
  icon,
  title,
  description,
  index = 0,
}: ExperienceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut", delay: index * 0.1 }}
      className="group p-8 border border-border hover:border-wine/30 bg-white hover:shadow-lg transition-all duration-400"
    >
      <div className="w-10 h-10 mb-6 text-wine group-hover:text-wine-dark transition-colors duration-300">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">{title}</h3>
      <p className="font-sans text-sm font-light text-stone leading-relaxed">{description}</p>
    </motion.div>
  );
}
