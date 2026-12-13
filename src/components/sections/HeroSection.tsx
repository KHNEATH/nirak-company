import { HERO_CONTENT, HERO_SLIDES } from "@/data/corridors";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { MetricBar } from "@/components/ui/MetricBar";
import { HeroCarouselShell } from "@/components/sections/HeroCarouselShell";

export function HeroSection() {
  return (
    <HeroCarouselShell
      slides={HERO_SLIDES}
      header={<SiteHeader activePath="/" />}
      heroCopy={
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
      }
      metricBar={
        <MetricBar
          metrics={HERO_CONTENT.metrics}
          ctaLabel={HERO_CONTENT.ctaLabel}
          ctaHref={HERO_CONTENT.ctaHref}
        />
      }
    />
  );
}
