"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_IMAGES,
  ROOM_LIGHTBOX_IMAGES,
  type GalleryCategory,
} from "@/lib/hotel-data";

export default function GalleryLightbox() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [lightboxMode, setLightboxMode] = useState<"default" | "rooms">(
    "default"
  );

  // Main grid shows the 7 distinct walkthrough areas on "All",
  // and expands to all 5 room photos when filtered to the "Rooms" tab.
  const displayedImages =
    activeCategory === "all"
      ? GALLERY_IMAGES
      : activeCategory === "rooms"
      ? ROOM_LIGHTBOX_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  // Clicking the Rooms card from "All" opens the full 5-photo room lightbox.
  const lightboxImages =
    lightboxMode === "rooms" ? ROOM_LIGHTBOX_IMAGES : displayedImages;

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setLightboxMode("default");
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + lightboxImages.length) % lightboxImages.length
    );
  }, [lightboxImages.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % lightboxImages.length
    );
  }, [lightboxImages.length]);

  // Keyboard navigation & scroll lock when lightbox is open
  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleCardClick = (idx: number, category: string) => {
    if (activeCategory === "all" && category === "rooms") {
      setLightboxMode("rooms");
      setSelectedIndex(0);
    } else {
      setLightboxMode("default");
      setSelectedIndex(idx);
    }
  };

  const activePhoto =
    selectedIndex !== null ? lightboxImages[selectedIndex] : null;

  return (
    <section id="gallery" className="py-16 sm:py-24 bg-cream">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Tabs */}
        <div className="flex flex-col items-center text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            Visual Tour
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight">
            Inside Hotel GLS International
          </h2>
          <p className="mt-3 max-w-xl text-sm sm:text-base text-charcoal/70">
            Explore our exterior &amp; reception, guest corridor, 150-guest
            banquet hall, and spotless rooms. Tap any photo for full screen.
          </p>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white p-1.5 shadow-sm border border-gold/20"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSelectedIndex(null);
                    setLightboxMode("default");
                  }}
                  className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-gold text-white shadow-sm"
                      : "text-charcoal/75 hover:bg-cream hover:text-charcoal"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered Flex Grid: Zero Empty Gaps on Any Row Count */}
        <div
          className={`mt-10 flex flex-wrap justify-center gap-4 sm:gap-5 ${
            displayedImages.length === 1 ? "max-w-2xl mx-auto" : ""
          }`}
        >
          {displayedImages.map((img, idx) => {
            const isRoomPreview =
              activeCategory === "all" && img.category === "rooms";
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => handleCardClick(idx, img.category)}
                aria-label={
                  isRoomPreview
                    ? `View all ${ROOM_LIGHTBOX_IMAGES.length} room photos`
                    : `View full screen photo: ${img.title}`
                }
                className={`group relative aspect-[4/3] overflow-hidden rounded-2xl bg-charcoal/10 shadow-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 ${
                  displayedImages.length === 1
                    ? "w-full"
                    : "w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                {/* Subtle Bottom Caption Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent opacity-80 sm:opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 sm:p-5 text-left">
                  <div>
                    <span className="inline-block rounded-full bg-gold/90 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
                      {isRoomPreview
                        ? `Rooms · ${ROOM_LIGHTBOX_IMAGES.length} Photos`
                        : img.categoryLabel}
                    </span>
                    <h3 className="mt-1.5 text-sm sm:text-base font-semibold text-white">
                      {img.title}
                    </h3>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm transition-all duration-200 group-hover:bg-gold group-hover:scale-105">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close lightbox"
            className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-gold transition-colors cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Previous Button */}
          {lightboxImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-gold transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* Photo Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[86vh] max-w-5xl flex-col items-center"
          >
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
            />
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-center">
              <span className="rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                {activePhoto.categoryLabel}
              </span>
              <span className="text-sm sm:text-base font-medium text-white">
                {activePhoto.title}
              </span>
              <span className="text-xs text-white/60">
                {selectedIndex + 1} / {lightboxImages.length}
              </span>
            </div>
          </div>

          {/* Next Button */}
          {lightboxImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-white/15 text-white hover:bg-gold transition-colors cursor-pointer"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
