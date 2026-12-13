import Image from "next/image";
import { HERO_CONTENT } from "@/data/corridors";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MetricBar } from "@/components/ui/MetricBar";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative bg-light-primary-container text-light-on-primary overflow-hidden"
    >
      <Image
        src={HERO_CONTENT.image.src}
        alt={HERO_CONTENT.image.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-light-primary-container/75 via-light-primary-container/45 to-light-primary-container/90"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col justify-between min-h-[760px] pb-section-md">
        <SiteHeader activePath="/" />

        <div className="py-section-md max-w-3xl flex flex-col gap-gutter-lg">
          <span className="hero-enter font-label text-label-md uppercase text-light-on-primary-container tabular-nums">
            {HERO_CONTENT.eyebrow}
          </span>
          <h1 className="hero-enter hero-enter-delay-1 font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
            {HERO_CONTENT.headline}
          </h1>
          <p className="hero-enter hero-enter-delay-2 font-body text-body-lg text-light-on-primary-container text-pretty max-w-prose">
            {HERO_CONTENT.description}
          </p>
        </div>

        <MetricBar
          metrics={HERO_CONTENT.metrics}
          ctaLabel={HERO_CONTENT.ctaLabel}
          ctaHref={HERO_CONTENT.ctaHref}
        />
      </div>
    </section>
  );
}
