"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, Maximize2 } from "lucide-react";
import Image from "next/image";

interface LightboxProps {
  images: Array<{
    id: string;
    url: string;
    name: string;
  }>;
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNext,
  onPrev,
}: LightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;
        case "ArrowRight":
          onNext();
          break;
        case "ArrowLeft":
          onPrev();
          break;
      }
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !images[currentIndex]) return null;

  const current = images[currentIndex];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/95 lightbox-overlay flex items-center justify-center"
        onClick={onClose}
      >
        {/* Counter */}
        <div className="absolute top-5 left-5 text-white/60 text-sm font-body z-10">
          {currentIndex + 1} / {images.length}
        </div>

        {/* Controls */}
        <div className="absolute top-5 right-5 flex items-center gap-3 z-10">
          <button className="text-white/60 hover:text-white transition-colors">
            <ZoomIn size={20} />
          </button>
          <button className="text-white/60 hover:text-white transition-colors">
            <Maximize2 size={20} />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="text-white/60 hover:text-white transition-colors"
          >
            <X size={22} />
          </button>
        </div>

        {/* Previous button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10"
        >
          <ChevronLeft size={40} strokeWidth={1} />
        </button>

        {/* Image */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.3 }}
          className="relative max-w-[85vw] max-h-[85vh] w-auto h-auto"
          onClick={(e) => e.stopPropagation()}
        >
          <Image
            src={current.url}
            alt={current.name}
            width={1200}
            height={800}
            className="max-w-full max-h-[85vh] w-auto h-auto object-contain"
            priority
          />
        </motion.div>

        {/* Next button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors z-10"
        >
          <ChevronRight size={40} strokeWidth={1} />
        </button>

        {/* Thumbnail strip at bottom */}
        <div className="absolute bottom-4 left-0 right-0 flex items-center justify-center gap-2 px-4 z-10">
          {images.slice(
            Math.max(0, currentIndex - 3),
            Math.min(images.length, currentIndex + 4)
          ).map((img, i) => {
            const actualIndex = Math.max(0, currentIndex - 3) + i;
            return (
              <div
                key={img.id}
                className={`w-14 h-10 overflow-hidden cursor-pointer transition-all ${
                  actualIndex === currentIndex
                    ? "ring-2 ring-white opacity-100"
                    : "opacity-40 hover:opacity-70"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.name}
                  width={56}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
