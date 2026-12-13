"use client";

import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import type { HeroSlide } from "@/data/corridors";

interface HeroCarouselShellProps {
  slides: HeroSlide[];
  header: ReactNode;
  heroCopy: ReactNode;
  metricBar: ReactNode;
}

const SLIDE_INTERVAL_MS = 5500;

export function HeroCarouselShell({
  slides,
  header,
  heroCopy,
  metricBar,
}: HeroCarouselShellProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [slides.length, isPaused]);

  const activeSlide = slides[activeIndex];
  const totalLabel = String(slides.length).padStart(2, "0");

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Highway engineering showcase"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative bg-light-primary-container text-light-on-primary overflow-hidden"
    >
      {/* Background Slideshow */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-55 z-0" : "opacity-0 z-0"
              }`}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
                className={`object-cover ${isActive ? "hero-slide-zoom" : ""}`}
              />
            </div>
          );
        })}
      </div>

      {/* Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-light-primary-container/75 via-light-primary-container/45 to-light-primary-container/90"
      />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col justify-between min-h-[760px] pb-section-md">
        {header}

        {heroCopy}

        <div className="flex flex-col gap-gutter-md">
          {/* Editorial Slideshow Controls */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <span
              aria-live="polite"
              className="font-label text-label-sm uppercase text-light-on-primary-container tabular-nums"
            >
              {activeSlide.code} / {totalLabel} · {activeSlide.caption}
            </span>

            <div className="flex items-center gap-gutter-md">
              <div
                className="flex items-center gap-2"
                role="tablist"
                aria-label="Choose hero slide"
              >
                {slides.map((slide, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show slide ${slide.code}: ${slide.caption}`}
                      onClick={() => setActiveIndex(index)}
                      className={`h-1.5 rounded-full transition-all duration-media-reveal ease-media-reveal cursor-pointer ${
                        isActive
                          ? "w-8 bg-light-secondary-container"
                          : "w-3 bg-light-on-primary-container/35 hover:bg-light-on-primary-container/70"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-gutter-xs">
                <button
                  type="button"
                  onClick={goToPrevious}
                  aria-label="Previous slide"
                  className="w-8 h-8 rounded-full border border-light-on-primary-container/35 text-light-on-primary-container hover:text-light-on-primary hover:border-light-on-primary inline-flex items-center justify-center transition-colors duration-state-change cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12.5 15l-5-5 5-5"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={goToNext}
                  aria-label="Next slide"
                  className="w-8 h-8 rounded-full border border-light-on-primary-container/35 text-light-on-primary-container hover:text-light-on-primary hover:border-light-on-primary inline-flex items-center justify-center transition-colors duration-state-change cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    className="w-4 h-4"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M7.5 5l5 5-5 5"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {metricBar}
        </div>
      </div>
    </section>
  );
}
