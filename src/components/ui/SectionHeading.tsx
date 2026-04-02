"use client";

import { motion } from "framer-motion";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  className = "",
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`text-center mb-12 ${className}`}
    >
      <h2 className="text-3xl md:text-4xl font-heading font-bold tracking-[0.1em] text-light uppercase">
        {title}
      </h2>
      <div className="w-12 h-[2px] bg-dark-border mx-auto mt-4 mb-4" />
      {subtitle && (
        <p className="text-sm text-muted tracking-wide max-w-2xl mx-auto font-body uppercase tracking-[0.15em]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
