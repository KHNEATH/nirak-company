import Image from "next/image";
import { DELIVERY_CAPABILITIES } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative bg-dohwa-ice text-dohwa-ink py-24 lg:py-32"
    >
      <VerticalRailLabel index="02" label="DELIVERY ARCHITECTURE" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <RevealOnScroll className="lg:col-span-5 flex flex-col gap-6">
          <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-dohwa-green tabular-nums">
            {DELIVERY_CAPABILITIES.eyebrow}
          </span>
          <h2 className="text-[30px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-dohwa-ink text-balance">
            {DELIVERY_CAPABILITIES.headline}
          </h2>
          <p className="text-[17px] font-light leading-[1.65] text-dohwa-muted text-pretty">
            {DELIVERY_CAPABILITIES.description}
          </p>
          <div className="relative aspect-[4/3] overflow-hidden bg-white border border-dohwa-divider-blue mt-2">
            <Image
              src={DELIVERY_CAPABILITIES.image.src}
              alt={DELIVERY_CAPABILITIES.image.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          </div>
        </RevealOnScroll>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {DELIVERY_CAPABILITIES.phases.map((phase) => (
            <RevealOnScroll
              key={phase.step}
              className="bg-white text-dohwa-ink p-8 border border-dohwa-divider-blue border-b-2 border-b-dohwa-green flex flex-col gap-3 shadow-[0_8px_20px_-8px_rgba(0,0,0,0.06)]"
            >
              <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-dohwa-green tabular-nums">
                PHASE {phase.step}
              </span>
              <h3 className="text-[20px] font-medium text-dohwa-ink">
                {phase.title}
              </h3>
              <p className="text-[15px] font-light leading-[1.6] text-dohwa-muted">
                {phase.summary}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
