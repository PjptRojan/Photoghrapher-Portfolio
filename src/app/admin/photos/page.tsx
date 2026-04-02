"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { Star, EyeOff, Eye, RefreshCw } from "lucide-react";
import toast from "react-hot-toast";
import { mockPhotos } from "@/lib/mock-data";

export default function AdminPhotosPage() {
  const [photos, setPhotos] = useState(mockPhotos);
  const [filterCategory, setFilterCategory] = useState("all");

  const filteredPhotos =
    filterCategory === "all"
      ? photos
      : photos.filter((p) => p.category === filterCategory);

  const toggleFeatured = (id: string) => {
    setPhotos(
      photos.map((p) =>
        p.id === id ? { ...p, isFeatured: !p.isFeatured } : p
      )
    );
    toast.success("Photo updated");
  };

  const toggleHidden = (id: string) => {
    setPhotos(
      photos.map((p) =>
        p.id === id ? { ...p, isHidden: !p.isHidden } : p
      )
    );
    toast.success("Photo visibility updated");
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-heading font-bold">Photo Management</h1>
        <button
          onClick={() => toast.success("Sync started!")}
          className="flex items-center gap-2 bg-gold/10 text-gold px-4 py-2 rounded-sm text-sm hover:bg-gold/20 transition-colors"
        >
          <RefreshCw size={16} />
          Sync from Drive
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-4 mb-8">
        {["all", "weddings", "portraits", "fashion"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 text-xs uppercase tracking-widest rounded-sm transition-colors ${
              filterCategory === cat
                ? "bg-gold/10 text-gold"
                : "text-muted hover:text-light"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo, i) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.03 }}
            className={`relative group bg-dark-card border border-dark-border/30 rounded-sm overflow-hidden ${
              photo.isHidden ? "opacity-50" : ""
            }`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={photo.thumbnailUrl}
                alt={photo.name}
                fill
                className="object-cover"
              />
              {photo.isFeatured && (
                <div className="absolute top-2 left-2 bg-gold/90 text-dark px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-sm">
                  Featured
                </div>
              )}
              {photo.isHidden && (
                <div className="absolute top-2 right-2 bg-red-500/90 text-white px-2 py-0.5 text-[10px] uppercase tracking-wider font-bold rounded-sm">
                  Hidden
                </div>
              )}
            </div>

            <div className="p-3">
              <p className="text-xs text-light truncate mb-1">{photo.name}</p>
              <p className="text-[10px] text-muted uppercase tracking-wider">
                {photo.category}
              </p>

              <div className="flex items-center gap-2 mt-3">
                <button
                  onClick={() => toggleFeatured(photo.id)}
                  className={`p-1.5 rounded-sm transition-colors ${
                    photo.isFeatured
                      ? "bg-gold/20 text-gold"
                      : "bg-dark-lighter text-muted hover:text-gold"
                  }`}
                  title={photo.isFeatured ? "Remove Featured" : "Set Featured"}
                >
                  <Star size={14} />
                </button>
                <button
                  onClick={() => toggleHidden(photo.id)}
                  className={`p-1.5 rounded-sm transition-colors ${
                    photo.isHidden
                      ? "bg-red-500/20 text-red-400"
                      : "bg-dark-lighter text-muted hover:text-light"
                  }`}
                  title={photo.isHidden ? "Show Photo" : "Hide Photo"}
                >
                  {photo.isHidden ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
