"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { mockPricing } from "@/lib/mock-data";
import SectionHeading from "@/components/ui/SectionHeading";

export default function PricingPage() {
  return (
    <div className="min-h-screen pt-40 pb-24">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Pricing"
          subtitle="Do you want me to shoot you?"
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-muted text-center max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          Every session is tailored to your unique story. My packages are designed
          to give you flexibility while ensuring you receive the highest quality
          images that you&apos;ll cherish forever. Contact me for custom packages
          or special requirements.
        </motion.p>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {mockPricing.map((plan, i) => (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="border border-dark-border/50 p-10 text-center group hover:border-gold/30 transition-all duration-500"
            >
              {/* Title */}
              <h3 className="text-sm tracking-[0.25em] font-heading font-bold uppercase mb-4">
                {plan.title}
              </h3>
              <div className="w-12 h-[2px] bg-dark-border mx-auto mb-8 group-hover:bg-gold transition-colors duration-500" />

              {/* Price */}
              <div className="text-5xl font-heading font-light text-light mb-10">
                {plan.price}
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="text-muted text-sm"
                  >
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Link
                href="/contact"
                className="inline-block border border-dark-border text-light px-8 py-3 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
              >
                Contact
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
