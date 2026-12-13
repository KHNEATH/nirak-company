import { FIRM_MANDATE } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FirmMandateSection() {
  return (
    <section className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <RevealOnScroll className="lg:col-span-6 flex flex-col gap-gutter-lg">
          <span className="font-label text-label-md uppercase text-light-secondary tabular-nums">
            {FIRM_MANDATE.eyebrow}
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            {FIRM_MANDATE.headline}
          </h2>
          <div className="flex flex-col gap-gutter-md">
            {FIRM_MANDATE.paragraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="font-body text-body-lg text-light-on-surface-variant text-pretty"
              >
                {paragraph}
              </p>
            ))}
          </div>
        </RevealOnScroll>

        <RevealOnScroll className="lg:col-span-6 bg-light-surface-container-low border border-light-outline-variant rounded p-gutter-lg flex flex-col gap-gutter-md">
          <span className="font-label text-label-md uppercase text-light-secondary">
            {FIRM_MANDATE.standardsTitle}
          </span>
          <div className="divide-y divide-light-outline-variant">
            {FIRM_MANDATE.standards.map((standard) => (
              <div
                key={standard.code}
                className="py-gutter-md first:pt-0 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-gutter-sm items-baseline"
              >
                <span className="sm:col-span-3 font-label text-label-md uppercase text-light-on-surface tabular-nums">
                  {standard.code}
                </span>
                <div className="sm:col-span-9 flex flex-col gap-gutter-xs">
                  <span className="font-headline text-headline-sm text-light-on-surface">
                    {standard.label}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant">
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
