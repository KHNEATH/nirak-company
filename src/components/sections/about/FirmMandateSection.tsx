import { FIRM_MANDATE } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function FirmMandateSection() {
  return (
    <section
      id="mandate"
      className="relative bg-white text-dohwa-ink py-24 lg:py-32"
    >
      <VerticalRailLabel index="01" label="INSTITUTIONAL MANDATE" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <RevealOnScroll className="lg:col-span-6 flex flex-col gap-6">
          <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-dohwa-green tabular-nums">
            {FIRM_MANDATE.eyebrow}
          </span>
          <h2 className="text-[30px] lg:text-[42px] font-normal leading-[1.2] tracking-[-0.02em] text-dohwa-ink text-balance">
            {FIRM_MANDATE.headline}
          </h2>
          <div className="flex flex-col gap-5 pt-2">
            {FIRM_MANDATE.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-[17px] lg:text-[18px] font-light leading-[1.7] text-dohwa-muted text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="lg:col-span-6 bg-dohwa-surface-tint border border-dohwa-border border-t-2 border-t-dohwa-green p-8 lg:p-10 flex flex-col gap-6">
          <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-dohwa-green">
            {FIRM_MANDATE.standardsTitle}
          </span>
          <div className="divide-y divide-dohwa-border">
            {FIRM_MANDATE.standards.map((standard) => (
              <div
                key={standard.code}
                className="py-5 first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-3 items-baseline"
              >
                <span className="sm:col-span-3 text-[13px] font-bold uppercase tracking-[0.1em] text-dohwa-green tabular-nums">
                  {standard.code}
                </span>
                <div className="sm:col-span-9 flex flex-col gap-1">
                  <span className="text-[18px] font-medium text-dohwa-ink">
                    {standard.label}
                  </span>
                  <span className="text-[14px] font-light text-dohwa-muted">
                    {standard.scope}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
