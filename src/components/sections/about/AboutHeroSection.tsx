import Image from "next/image";
import { ABOUT_HERO } from "@/data/about";
import { ArchitecturalGrid } from "@/components/ui/ArchitecturalGrid";
import { MetricBar } from "@/components/ui/MetricBar";

export function AboutHeroSection() {
  return (
    <section
      id="top"
      className="relative bg-[#0c1817] text-white overflow-hidden"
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
        className="absolute inset-0 bg-gradient-to-b from-[#071110]/80 via-[#0d1c1b]/55 to-[#071110]/95"
      />

      <ArchitecturalGrid tone="light-alpha" />

      <div className="relative z-10 max-w-[1312px] mx-auto px-5 lg:px-12 flex flex-col justify-between min-h-[680px] pt-32 pb-14">
        <div className="py-10 max-w-3xl flex flex-col gap-6">
          <span className="hero-enter text-[12px] lg:text-[13px] font-medium uppercase tracking-[0.2em] text-dohwa-divider-blue tabular-nums">
            {ABOUT_HERO.eyebrow}
          </span>
          <h1 className="hero-enter hero-enter-delay-1 text-[36px] sm:text-[48px] lg:text-[64px] font-bold leading-[1.1] tracking-[-0.02em] text-white text-balance">
            {ABOUT_HERO.headline}
          </h1>
          <p className="hero-enter hero-enter-delay-2 text-[17px] lg:text-[20px] font-light leading-[1.6] text-white/85 text-pretty max-w-2xl">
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
