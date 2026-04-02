"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { mockPhotos } from "@/lib/mock-data";
import MasonryGrid from "@/components/gallery/MasonryGrid";
import SectionHeading from "@/components/ui/SectionHeading";

const categories = [
  { key: "all", label: "ALL" },
  { key: "weddings", label: "WEDDINGS" },
  { key: "portraits", label: "PORTRAITS" },
  { key: "fashion", label: "FASHION" },
];

export default function GalleryPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [visibleCount, setVisibleCount] = useState(12);

  const filteredPhotos = useMemo(() => {
    const photos =
      activeCategory === "all"
        ? mockPhotos.filter((p) => !p.isHidden)
        : mockPhotos.filter(
            (p) => p.category === activeCategory && !p.isHidden
          );
    return photos;
  }, [activeCategory]);

  const displayedPhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = visibleCount < filteredPhotos.length;

  return (
    <div className="min-h-screen pt-40 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading title="Work" subtitle="A collection of my finest work" />

        {/* Category Tabs */}
        <div className="flex items-center justify-center gap-8 mb-16">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => {
                setActiveCategory(cat.key);
                setVisibleCount(12);
              }}
              className={`category-tab text-xs tracking-[0.2em] font-body transition-colors duration-300 ${
                activeCategory === cat.key
                  ? "text-light active"
                  : "text-muted hover:text-light"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <MasonryGrid photos={displayedPhotos} />
          </motion.div>
        </AnimatePresence>

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-16"
          >
            <button
              onClick={() => setVisibleCount((prev) => prev + 8)}
              className="border border-dark-border text-light px-8 py-3 text-xs tracking-[0.2em] uppercase hover:border-gold hover:text-gold transition-all duration-300"
            >
              Load More
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
