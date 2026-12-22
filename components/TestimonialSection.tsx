"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/hotel-data";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(showNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, showNext]);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section
      aria-label="Guest Reviews"
      className="py-16 sm:py-24 bg-cream relative overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative rounded-3xl bg-white p-7 sm:p-12 shadow-[0_20px_50px_rgba(26,26,26,0.07)] border border-gold/25 text-center"
        >
          {/* Top Decorative Gold Accent Bar */}
          <div
            aria-hidden="true"
            className="mx-auto mb-6 h-1 w-16 rounded-full bg-gold"
          />

          {/* Subtle Gold Section Label */}
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            What Our Guests Say
          </p>

          {/* Quote Icon */}
          <div className="mt-7 flex justify-center">
            <Quote
              className="h-8 w-8 text-gold/40 rotate-180"
              aria-hidden="true"
            />
          </div>

          {/* Active Review Body */}
          <div className="mt-4 min-h-[180px] sm:min-h-[155px] flex flex-col items-center justify-center transition-opacity duration-300">
            {/* Reviewer Rating Stars */}
            <div
              className="mb-3 flex items-center gap-1 text-gold-bright"
              aria-label={`Rated ${current.rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < current.rating ? "fill-current" : "text-cream-dark"
                  }`}
                />
              ))}
              <span className="ml-1.5 text-xs font-semibold text-charcoal/70">
                {current.rating}/5
              </span>
            </div>

            <blockquote className="font-serif text-lg sm:text-xl lg:text-[22px] font-medium leading-relaxed text-charcoal max-w-2xl">
              &ldquo;{current.quote}&rdquo;
            </blockquote>

            <div className="mt-6 flex flex-col items-center">
              <span className="text-base font-bold text-charcoal">
                {current.author}
              </span>
              <span className="text-xs font-medium uppercase tracking-widest text-gold-deep mt-1">
                {current.role}
              </span>
            </div>
          </div>

          {/* Controls: Arrows + Dots */}
          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous review"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-charcoal/75 transition hover:bg-gold hover:border-gold hover:text-white cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((review, idx) => (
                <button
                  key={review.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show review by ${review.author}`}
                  aria-current={idx === activeIndex ? "true" : "false"}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? "w-7 bg-gold"
                      : "w-2 bg-gold/30 hover:bg-gold/60"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next review"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-charcoal/75 transition hover:bg-gold hover:border-gold hover:text-white cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
