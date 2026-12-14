"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { HeroSlide } from "@/data/corridors";
import { ArchitecturalGrid } from "@/components/ui/ArchitecturalGrid";

interface HeroCarouselShellProps {
  slides: HeroSlide[];
}

const SLIDE_INTERVAL_MS = 6000;

export function HeroCarouselShell({ slides }: HeroCarouselShellProps) {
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
  const prevSlide = slides[(activeIndex - 1 + slides.length) % slides.length];
  const nextSlide = slides[(activeIndex + 1) % slides.length];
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
      className="relative bg-[#0c1817] text-white overflow-hidden min-h-[760px] lg:h-[92vh] lg:max-h-[960px] flex flex-col justify-between"
    >
      {/* Full-Bleed Background Photography */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? "opacity-80 z-0" : "opacity-0 z-0"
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

      {/* Atmospheric Dark Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#071110]/70 via-[#0b1918]/35 to-[#071110]/80"
      />

      {/* DOHWA-Style Architectural 1px Grid Lines & Crosshairs */}
      <ArchitecturalGrid tone="light-alpha" />

      {/* Top Spacer for Fixed Header */}
      <div className="h-24 shrink-0" />

      {/* Center Editorial Hero Typography */}
      <div className="relative z-10 max-w-[1312px] w-full mx-auto px-5 lg:px-12 my-auto py-12 flex items-center justify-between gap-6">
        {/* Left Adjacent Slide Trigger (Desktop) */}
        <button
          type="button"
          onClick={goToPrevious}
          aria-label={`Previous slide: ${prevSlide.tag}`}
          className="hidden lg:flex flex-col items-start gap-2 text-white/75 hover:text-white transition-colors duration-300 cursor-pointer shrink-0 group"
        >
          <span className="text-[12px] font-bold tracking-[0.2em] uppercase">
            {prevSlide.tag}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-7 h-7 transition-transform duration-300 group-hover:-translate-x-1"
          >
            <path strokeLinecap="square" d="M15 5l-7 7 7 7" />
          </svg>
        </button>

        {/* Center Headline */}
        <div
          key={activeSlide.id}
          className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6"
        >
          <span className="hero-enter text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.22em] text-white/85 tabular-nums">
            {activeSlide.code} / {totalLabel} · {activeSlide.tag}
          </span>

          <h1 className="hero-enter hero-enter-delay-1 text-[38px] sm:text-[52px] lg:text-[72px] font-bold leading-[1.08] tracking-[-0.02em] text-white drop-shadow-[0_2px_14px_rgba(0,0,0,0.35)] text-balance">
            {activeSlide.headline}
          </h1>

          <p className="hero-enter hero-enter-delay-2 text-[17px] sm:text-[20px] lg:text-[24px] font-light leading-[1.5] tracking-[-0.01em] text-white/90 max-w-2xl text-pretty">
            {activeSlide.subtitle}
          </p>

          {/* Compact Slide Pagination Dots */}
          <div
            className="hero-enter hero-enter-delay-2 flex items-center gap-3 pt-2"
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
                  aria-label={`Show slide ${slide.code}: ${slide.tag}`}
                  onClick={() => setActiveIndex(index)}
                  className={`h-[3px] transition-all duration-500 cursor-pointer ${
                    isActive
                      ? "w-10 bg-white"
                      : "w-4 bg-white/35 hover:bg-white/70"
                  }`}
                />
              );
            })}
          </div>
        </div>

        {/* Right Adjacent Slide Trigger (Desktop) */}
        <button
          type="button"
          onClick={goToNext}
          aria-label={`Next slide: ${nextSlide.tag}`}
          className="hidden lg:flex flex-col items-end gap-2 text-white/75 hover:text-white transition-colors duration-300 cursor-pointer shrink-0 group"
        >
          <span className="text-[12px] font-bold tracking-[0.2em] uppercase">
            {nextSlide.tag}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="w-7 h-7 transition-transform duration-300 group-hover:translate-x-1"
          >
            <path strokeLinecap="square" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Bottom Centered Scroll Hairline Indicator */}
      <div className="relative z-10 flex flex-col items-center gap-3 pb-0">
        <a
          href="#practice"
          className="flex flex-col items-center gap-3 text-white/80 hover:text-white transition-colors"
        >
          <span className="text-[12px] font-normal tracking-[0.2em] uppercase">
            Scroll
          </span>
          <span
            aria-hidden="true"
            className="scroll-hairline w-[1px] h-14 lg:h-[70px] bg-white/75 block"
          />
        </a>
      </div>
    </section>
  );
}
