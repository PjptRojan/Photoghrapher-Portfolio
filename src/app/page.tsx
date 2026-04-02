"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { mockPhotos, mockTestimonials, photographerInfo } from "@/lib/mock-data";
import SectionHeading from "@/components/ui/SectionHeading";

const rotatingWords = ["emotions.", "happiness.", "moments.", "life.", "memories."];

export default function HomePage() {
  const featuredPhotos = mockPhotos.filter((p) => p.isFeatured);
  const recentPhotos = mockPhotos.slice(0, 10);

  // Build photo mosaic grid (3 rows x ~10 columns)
  const mosaicPhotos = [...mockPhotos, ...mockPhotos].slice(0, 30);

  return (
    <div className="min-h-screen">
      {/* ====== HERO SECTION — Photo Mosaic with rotating text overlay ====== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Mosaic Grid Background */}
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-3 gap-0.5 opacity-70">
          {mosaicPhotos.map((photo, i) => (
            <div key={`mosaic-${i}`} className="relative overflow-hidden">
              <Image
                src={photo.thumbnailUrl}
                alt=""
                fill
                className="object-cover"
                sizes="10vw"
                priority={i < 10}
              />
            </div>
          ))}
        </div>

        {/* Gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/40 via-dark/60 to-dark/40" />

        {/* Centered text */}
        <div className="relative z-10 text-center px-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/80 font-light font-body mb-1"
          >
            Hi. I am a photographer
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl lg:text-3xl text-white/80 font-light font-body"
          >
            I capture{" "}
            <span className="text-rotate-container">
              <span className="text-rotate-inner text-gold font-heading font-semibold">
                {rotatingWords.map((word) => (
                  <span key={word}>{word}</span>
                ))}
              </span>
            </span>
          </motion.div>
        </div>
      </section>

      {/* ====== FEATURED WORK — Category Cards like reference ====== */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: "WEDDINGS", photo: mockPhotos[0], href: "/gallery?category=weddings" },
              { title: "PORTRAITS", photo: mockPhotos[5], href: "/gallery?category=portraits" },
              { title: "FASHION", photo: mockPhotos[10], href: "/gallery?category=fashion" },
              { title: "COMMERCIAL", photo: mockPhotos[13], href: "/gallery?category=fashion" },
            ].map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Link href={cat.href} className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
                    <Image
                      src={cat.photo.url}
                      alt={cat.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />
                    <div className="absolute bottom-8 left-8">
                      <h3 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-[0.05em]">
                        {cat.title}
                      </h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== ABOUT TEASER ====== */}
      <section className="py-24 px-6 bg-dark-lighter">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading title="About Me" subtitle="Do you want to know me better?" />
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-muted leading-relaxed text-base max-w-3xl mx-auto mb-8"
          >
            {photographerInfo.bio.split("\n\n")[0]}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/about"
              className="inline-block border border-dark-border text-light px-8 py-3 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              Read More
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ====== TESTIMONIALS ====== */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Testimonials"
            subtitle="What my clients say"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mockTestimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-dark-lighter border border-dark-border/30 p-8 rounded-sm"
              >
                <p className="text-muted italic leading-relaxed mb-6 text-sm">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={44}
                    height={44}
                    className="rounded-full object-cover w-11 h-11"
                  />
                  <div>
                    <p className="text-light text-sm font-heading">
                      {testimonial.name}
                    </p>
                    <p className="text-muted-dark text-xs">{testimonial.event}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ====== CTA SECTION ====== */}
      <section className="py-24 px-6 bg-dark-lighter">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading
            title="Let's Work Together"
            subtitle="Ready to capture your special moments?"
          />
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/gallery"
              className="border border-dark-border text-light px-8 py-3 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              View Portfolio
            </Link>
            <Link
              href="/contact"
              className="bg-gold text-dark px-8 py-3 text-xs tracking-[0.2em] uppercase font-semibold hover:bg-gold-light transition-all duration-300"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>

      {/* ====== INSTAGRAM-STYLE STRIP ====== */}
      <section className="py-0">
        <div className="flex overflow-hidden">
          {recentPhotos.map((photo, i) => (
            <motion.div
              key={`strip-${photo.id}`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative flex-shrink-0 w-[200px] h-[200px] group"
            >
              <Image
                src={photo.thumbnailUrl}
                alt={photo.name}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
