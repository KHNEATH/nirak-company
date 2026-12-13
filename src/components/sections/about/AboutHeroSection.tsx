import Image from "next/image";
import { ABOUT_HERO } from "@/data/about";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MetricBar } from "@/components/ui/MetricBar";

export function AboutHeroSection() {
  return (
    <section
      id="top"
      className="relative bg-light-primary-container text-light-on-primary overflow-hidden"
    >
      <Image
        src={ABOUT_HERO.image.src}
        alt={ABOUT_HERO.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-45"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-light-primary-container/80 via-light-primary-container/55 to-light-primary-container/95"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col justify-between min-h-[640px] pb-section-md">
        <SiteHeader activePath="/about" />

        <div className="py-section-md max-w-3xl flex flex-col gap-gutter-lg">
          <span className="hero-enter font-label text-label-md uppercase text-light-on-primary-container tabular-nums">
            {ABOUT_HERO.eyebrow}
          </span>
          <h1 className="hero-enter hero-enter-delay-1 font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
            {ABOUT_HERO.headline}
          </h1>
          <p className="hero-enter hero-enter-delay-2 font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose">
            {ABOUT_HERO.description}
          </p>
        </div>

        <MetricBar
          metrics={ABOUT_HERO.metrics}
          ctaLabel={ABOUT_HERO.ctaLabel}
          ctaHref={ABOUT_HERO.ctaHref}
        />
      </div>
    </section>
  );
}
