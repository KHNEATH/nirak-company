import Image from "next/image";
import { DELIVERY_CAPABILITIES } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function CapabilitiesSection() {
  return (
    <section className="bg-light-secondary-container text-light-on-secondary-container py-section-lg">
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
        <RevealOnScroll className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-light-on-secondary-container tabular-nums">
            {DELIVERY_CAPABILITIES.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-secondary-container text-balance">
            {DELIVERY_CAPABILITIES.headline}
          </h2>
          <p className="font-body text-body-md text-light-on-secondary-container text-pretty">
            {DELIVERY_CAPABILITIES.description}
          </p>
          <div className="relative aspect-[4/3] overflow-hidden rounded bg-light-surface-container mt-gutter-sm">
            <Image
              src={DELIVERY_CAPABILITIES.image.src}
              alt={DELIVERY_CAPABILITIES.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-media-reveal ease-media-reveal hover:scale-105"
            />
          </div>
        </RevealOnScroll>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-lg">
          {DELIVERY_CAPABILITIES.phases.map((phase) => (
            <RevealOnScroll
              key={phase.step}
              className="bg-light-surface text-light-on-surface rounded p-gutter-lg border border-light-outline-variant flex flex-col gap-gutter-sm"
            >
              <span className="font-label text-label-md uppercase text-light-secondary tabular-nums">
                PHASE {phase.step}
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface">
                {phase.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {phase.summary}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
