"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1546527868-ccb7ee7dfa6a?q=80&w=800&auto=format&fit=crop",
    alt: "Golden Retriever puppy handover session",
    caption: "Happy Handover Session",
  },
  {
    src: "https://images.unsplash.com/photo-1583337130417-13571fc7b616?q=80&w=800&auto=format&fit=crop",
    alt: "Labrador puppy vaccination",
    caption: "Vaccination Day",
  },
  {
    src: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=800&auto=format&fit=crop",
    alt: "Golden Retriever puppy playing",
    caption: "Playtime at Nursery",
  },
  {
    src: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?q=80&w=800&auto=format&fit=crop",
    alt: "Family welcoming new puppy",
    caption: "Family Welcome Moment",
  },
  {
    src: "https://images.unsplash.com/photo-1601979031925-424e53b6caaa?q=80&w=800&auto=format&fit=crop",
    alt: "Healthy puppy health check",
    caption: "Health Check Session",
  },
  {
    src: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?q=80&w=800&auto=format&fit=crop",
    alt: "Happy puppy with family",
    caption: "Customer Interaction",
  },
  {
    src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop",
    alt: "Two puppies playing together",
    caption: "Playful Companions",
  },
  {
    src: "https://images.unsplash.com/photo-1560807707-8cc77767d783?q=80&w=800&auto=format&fit=crop",
    alt: "Pug puppy portrait",
    caption: "Meet Our Pugs",
  },
];

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-gold font-heading font-semibold text-sm tracking-widest uppercase">
            Our Real Sessions
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-navy mt-3 mb-4">
            Happy Moments & Real Stories
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Every photo here is a real moment — from puppy handovers, vaccination
            sessions, to the joy of families welcoming their new companion.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {galleryImages.map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className={`relative group cursor-pointer overflow-hidden rounded-xl ${
                index === 0 || index === 5
                  ? "md:col-span-2 md:row-span-2 aspect-square"
                  : "aspect-square"
              }`}
              onClick={() => setLightboxIndex(index)}
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url('${img.src}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn size={28} className="text-white mb-2" />
                <p className="text-white text-sm font-heading font-medium text-center px-2">
                  {img.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-navy/90 lightbox-overlay flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={galleryImages[lightboxIndex].src}
                alt={galleryImages[lightboxIndex].alt}
                className="w-full h-auto max-h-[80vh] object-contain rounded-xl"
              />
              <p className="text-white text-center mt-4 font-heading font-medium">
                {galleryImages[lightboxIndex].caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
