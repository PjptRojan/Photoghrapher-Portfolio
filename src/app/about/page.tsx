"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { photographerInfo, mockStats } from "@/lib/mock-data";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Users,
  Camera,
  Trees,
  Aperture,
  MapPin,
  Coffee,
  Award,
} from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users size={32} strokeWidth={1.2} />,
  Camera: <Camera size={32} strokeWidth={1.2} />,
  Trees: <Trees size={32} strokeWidth={1.2} />,
  Aperture: <Aperture size={32} strokeWidth={1.2} />,
  MapPin: <MapPin size={32} strokeWidth={1.2} />,
  Coffee: <Coffee size={32} strokeWidth={1.2} />,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Full-width Header Image */}
      <section className="relative h-[60vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=1600&q=80"
          alt="About photographer"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-dark/30 to-dark" />
      </section>

      {/* Bio Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Who Is This Guy?" />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            {photographerInfo.bio.split("\n\n").map((paragraph, i) => (
              <p
                key={i}
                className="text-muted leading-relaxed text-base mb-6"
              >
                {paragraph}
              </p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Social Section */}
      <section className="py-16 px-6 border-t border-dark-border/20">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="I Am a Social Guy :)" />
          <div className="flex items-center justify-center flex-wrap gap-3">
            {[
              "instagram",
              "facebook",
              "twitter",
              "pinterest",
              "youtube",
              "linkedin",
            ].map((platform) => (
              <motion.a
                key={platform}
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                className="w-11 h-11 border border-dark-border rounded-full flex items-center justify-center text-muted hover:text-gold hover:border-gold transition-all duration-300"
              >
                <span className="text-xs uppercase tracking-wider">
                  {platform.charAt(0).toUpperCase()}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Fun Fact / Stats Section */}
      <section className="py-20 px-6 border-t border-dark-border/20">
        <div className="max-w-6xl mx-auto">
          <SectionHeading title="Fun Fact" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {mockStats.map((stat) => (
              <AnimatedCounter
                key={stat.label}
                end={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                icon={iconMap[stat.icon] || <Camera size={32} strokeWidth={1.2} />}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section className="py-20 px-6 bg-dark-lighter">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="My Gear" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {photographerInfo.equipment.map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-3 p-4 border border-dark-border/30 rounded-sm"
              >
                <Camera size={16} className="text-gold flex-shrink-0" />
                <span className="text-light text-sm">{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Awards & Recognition" />
          <div className="space-y-4">
            {photographerInfo.awards.map((award, i) => (
              <motion.div
                key={award}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="flex items-center gap-4 p-5 border border-dark-border/30 rounded-sm"
              >
                <Award size={20} className="text-gold flex-shrink-0" />
                <span className="text-light text-sm">{award}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
