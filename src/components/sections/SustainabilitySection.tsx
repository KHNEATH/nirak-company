import Image from "next/image";
import Link from "next/link";
import { SUSTAINABILITY_CONTENT } from "@/data/corridors";
import { ArchitecturalGrid } from "@/components/ui/ArchitecturalGrid";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="relative bg-[#0d1c1b] text-white pt-24 lg:pt-32 pb-0 overflow-hidden"
    >
      {/* Full-Bleed Darkened Atmospheric Photo */}
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src={SUSTAINABILITY_CONTENT.backgroundImage.src}
          alt={SUSTAINABILITY_CONTENT.backgroundImage.alt}
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a1716]/80 via-[#0d1c1b]/65 to-[#081211]/90" />
      </div>

      {/* Architectural 1px Grid Hairlines & + Crosshairs */}
      <ArchitecturalGrid tone="light-alpha" />
      <VerticalRailLabel index="05" label="SUSTAINABILITY" inverted />

      <div className="relative z-10 max-w-[1312px] mx-auto px-5 lg:px-12 flex flex-col gap-16 lg:gap-20">
        {/* Centered Header over Atmospheric Photo */}
        <RevealOnScroll className="text-center max-w-3xl mx-auto flex flex-col items-center gap-5">
          <span className="text-[12px] font-medium uppercase tracking-[0.2em] text-dohwa-divider-blue">
            {SUSTAINABILITY_CONTENT.eyebrow}
          </span>
          <h2 className="text-[34px] sm:text-[44px] lg:text-[56px] font-normal leading-[1.15] tracking-[-0.02em] text-white">
            {SUSTAINABILITY_CONTENT.headline}
          </h2>
          <p className="text-[17px] lg:text-[20px] font-light leading-[1.6] text-white/85 max-w-2xl">
            {SUSTAINABILITY_CONTENT.subtitle}
          </p>
        </RevealOnScroll>

        {/* Elevated White 3-Column Strip Anchored at Bottom (DOHWA Signature Block) */}
        <RevealOnScroll className="bg-white text-dohwa-ink border-b-2 border-dohwa-green shadow-[0_14px_32px_-8px_rgba(0,0,0,0.22)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-dohwa-divider-blue">
          {SUSTAINABILITY_CONTENT.pillars.map((pillar) => (
            <Link
              key={pillar.code}
              href={pillar.href}
              className="group p-8 lg:p-12 flex flex-col justify-between gap-8 hover:bg-dohwa-surface-tint transition-colors duration-300"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-dohwa-green tabular-nums">
                    {pillar.code} · {pillar.kicker}
                  </span>
                </div>

                <h3 className="text-[24px] lg:text-[26px] font-normal leading-[1.25] tracking-[-0.02em] text-dohwa-ink group-hover:text-dohwa-green transition-colors">
                  {pillar.title}
                </h3>

                <p className="text-[16px] font-light leading-[1.6] text-dohwa-muted">
                  {pillar.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-dohwa-divider-blue/70">
                <span className="text-[14px] font-medium text-dohwa-ink border-b border-[#333333] pb-0.5 group-hover:text-dohwa-green group-hover:border-dohwa-green transition-colors">
                  Explore Standard
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="w-5 h-5 text-dohwa-green transition-transform duration-300 group-hover:translate-x-1.5"
                >
                  <path
                    strokeLinecap="square"
                    d="M4 10h12M11 5l5 5-5 5"
                  />
                </svg>
              </div>
            </Link>
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
