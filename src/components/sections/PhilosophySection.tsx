import { ButtonLink } from "@/components/ui/ButtonLink";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function PhilosophySection() {
  return (
    <section className="relative bg-dohwa-surface-tint text-dohwa-ink pt-24 lg:pt-36 pb-20 lg:pb-24 overflow-hidden">
      <VerticalRailLabel index="04" label="PRACTICE ETHOS" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12 relative z-10">
        <RevealOnScroll className="flex flex-col gap-12 lg:gap-14">
          <div className="flex flex-col gap-4">
            <span className="text-[13px] font-medium uppercase tracking-[0.18em] text-dohwa-green">
              INDEPENDENT COUNSEL · EST. 2011
            </span>
            <h2 className="text-[28px] sm:text-[38px] lg:text-[52px] font-normal leading-[1.4] tracking-[-0.025em] text-dohwa-ink max-w-5xl">
              <span className="font-bold text-dohwa-green">
                Nirak Engineering
              </span>{" "}
              shapes resilient national corridors through{" "}
              <span className="dohwa-sweep-green px-1.5 py-0.5 text-dohwa-ink">
                independent geometric rigor,
              </span>{" "}
              <span className="dohwa-sweep-blue px-1.5 py-0.5 text-dohwa-ink">
                unconflicted technical counsel,
              </span>{" "}
              and{" "}
              <span className="dohwa-sweep-amber px-1.5 py-0.5 text-dohwa-ink">
                50-year structural stewardship.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 lg:gap-6">
            <ButtonLink href="/about" variant="outline">
              Explore Practice Profile
            </ButtonLink>
            <ButtonLink href="/#consultation" variant="outline">
              Commission Corridor Review
            </ButtonLink>
          </div>
        </RevealOnScroll>
      </div>

      {/* Subtle DOHWA-Style Oversized Watermark Typography */}
      <div
        aria-hidden="true"
        className="max-w-[1440px] mx-auto px-5 lg:px-12 pt-16 lg:pt-20 select-none pointer-events-none overflow-hidden"
      >
        <p className="text-[48px] sm:text-[84px] lg:text-[124px] font-bold leading-none tracking-[0.06em] uppercase text-dohwa-ink/[0.04] whitespace-nowrap">
          NIRAK ENGINEERING
        </p>
      </div>
    </section>
  );
}
