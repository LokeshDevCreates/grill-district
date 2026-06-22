"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ZoomIn } from "lucide-react";
import { galleryItems } from "@/lib/data";
import { cn } from "@/lib/utils";

const categories = ["All", "Burgers", "Fries", "Shakes", "Kitchen", "Combos", "Chicken"];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [lightboxAlt, setLightboxAlt] = useState("");

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((g) => g.category === activeFilter);

  const openLightbox = (src: string, alt: string) => {
    setLightboxSrc(src);
    setLightboxAlt(alt);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxSrc(null);
    document.body.style.overflow = "";
  };

  return (
    <>
      <section
        id="gallery"
        className="py-24 bg-brand-gray relative overflow-hidden"
        aria-labelledby="gallery-heading"
      >
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-14">
            <p className="text-brand-orange font-oswald tracking-widest text-sm uppercase mb-3">
              The Gallery
            </p>
            <h2
              id="gallery-heading"
              className="font-bebas text-[clamp(3rem,7vw,5.5rem)] leading-none text-brand-white"
            >
              Feast Your <span className="gradient-text">Eyes</span>
            </h2>
            <p className="mt-4 text-white/50 text-lg max-w-xl mx-auto">
              Every shot is a craving waiting to happen.
            </p>
          </div>

          {/* Filter bar */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            role="group"
            aria-label="Filter gallery by category"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-oswald font-medium tracking-wide transition-all btn-magnetic",
                  activeFilter === cat
                    ? "bg-brand-gradient text-white shadow-neon-sm"
                    : "glass text-white/60 hover:text-white"
                )}
                aria-pressed={activeFilter === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Masonry grid */}
          <div
            className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4"
            role="list"
            aria-label="Gallery images"
          >
            {filtered.map((item, i) => (
              <div
                key={item.id}
                role="listitem"
                className="break-inside-avoid img-zoom rounded-2xl overflow-hidden cursor-pointer group relative"
                onClick={() => openLightbox(item.src, item.alt)}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openLightbox(item.src, item.alt);
                  }
                }}
                aria-label={`View full size: ${item.alt}`}
              >
                <div className={cn("relative w-full", i % 3 === 0 ? "aspect-square" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/4]")}>
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    loading="lazy"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
                    <ZoomIn
                      className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                      aria-hidden="true"
                    />
                  </div>
                  {/* Category badge */}
                  <div className="absolute bottom-3 left-3 glass px-2.5 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-white text-xs font-oswald">{item.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
          onClick={closeLightbox}
          onKeyDown={(e) => e.key === "Escape" && closeLightbox()}
          tabIndex={-1}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 glass p-2 rounded-full text-white hover:text-brand-orange transition-colors"
            aria-label="Close lightbox"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
          <div
            className="relative max-w-4xl max-h-[85vh] w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxSrc}
              alt={lightboxAlt}
              fill
              className="object-contain rounded-2xl"
              sizes="100vw"
            />
          </div>
          <p className="absolute bottom-6 text-white/60 text-sm font-oswald">{lightboxAlt}</p>
        </div>
      )}
    </>
  );
}
