"use client";

import { useState, useEffect } from "react";
import { Star, Images } from "lucide-react";
import { HERO_SLIDES, HOTEL_INFO, buildWhatsAppUrl } from "@/lib/hotel-data";
import WhatsAppIcon from "./WhatsAppIcon";

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const bookUrl = buildWhatsAppUrl(
    "Hi, I would like to book a stay or event at Hotel GLS International, Lucknow."
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[82vh] sm:min-h-[88vh] w-full items-end overflow-hidden bg-charcoal"
    >
      {/* Auto-Sliding Exterior Background Slides */}
      {HERO_SLIDES.map((slide, index) => {
        const isActive = index === activeSlide;
        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fetchPriority={index === 0 ? "high" : "auto"}
            className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          />
        );
      })}

      {/* Refined Dark Gradient Overlay for Crisp Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/45 to-charcoal/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/20 to-transparent"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-32 lg:px-8">
        <div className="max-w-3xl">
          {/* Rating Badge */}
          <div className="mb-4 sm:mb-5 inline-flex items-center gap-2 rounded-full border border-gold-bright/50 bg-charcoal/60 px-3.5 py-1.5 backdrop-blur-md">
            <div className="flex items-center gap-0.5 text-gold-bright">
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current" />
              <Star className="h-3.5 w-3.5 fill-current opacity-85" />
            </div>
            <span className="text-xs sm:text-sm font-semibold text-white">
              {HOTEL_INFO.rating} ★ ({HOTEL_INFO.reviewCount} Reviews on Google)
            </span>
          </div>

          <h1 className="font-serif text-3xl leading-tight sm:text-5xl lg:text-6xl font-bold sm:leading-[1.1] tracking-tight text-white drop-shadow-sm">
            Memorable Stays &amp; Grand Celebrations in{" "}
            <span className="text-gold-bright">Lucknow</span>
          </h1>

          <p className="mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base text-white/90 font-normal leading-relaxed">
            22 Well-Equipped Rooms · Banquet Hall (150 Pax) near Sushant Golf
            City.
          </p>

          {/* CTAs */}
          <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base font-semibold text-white shadow-lg shadow-charcoal/30 transition-all duration-200 hover:bg-gold-bright hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <WhatsAppIcon className="h-4 w-4 sm:h-5 sm:w-5" />
              Book on WhatsApp
            </a>

            <a
              href="#gallery"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/60 bg-white/10 px-4 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-charcoal hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Images className="h-4 w-4 sm:h-5 sm:w-5" />
              Explore Photos
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Slide Dot Indicators */}
      <div
        aria-label="Hero slideshow controls"
        className="absolute bottom-6 sm:bottom-12 right-4 sm:right-8 z-10 flex items-center gap-2"
      >
        {HERO_SLIDES.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => setActiveSlide(index)}
            aria-label={`Show exterior slide ${index + 1}`}
            aria-current={index === activeSlide ? "true" : "false"}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              index === activeSlide
                ? "w-7 bg-gold-bright"
                : "w-2 bg-white/55 hover:bg-white/90"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
