import { LEADERSHIP_TEAM } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function LeadershipSection() {
  return (
    <section className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin pt-section-lg">
      <SectionHeader
        eyebrow="03 · PRINCIPAL LEADERSHIP"
        title="Chartered Directors & Audit Leads"
        description="Every tender and corridor alignment is reviewed directly by a named principal engineer."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
        {LEADERSHIP_TEAM.map((member) => (
          <RevealOnScroll key={member.id}>
            <article className="h-full bg-light-surface-container-low rounded p-gutter-lg border border-light-outline-variant flex flex-col justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <span className="font-label text-label-md uppercase text-light-secondary">
                  {member.role}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {member.name}
                </h3>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {member.credentials}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-xs">
                  {member.bio}
                </p>
              </div>

              <div className="border-t border-light-outline-variant pt-gutter-md flex items-baseline justify-between gap-gutter-md">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {member.focusMetricLabel}
                </span>
                <span className="font-headline text-headline-sm text-light-on-surface tabular-nums">
                  {member.focusMetricValue}
                </span>
              </div>
            </article>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
