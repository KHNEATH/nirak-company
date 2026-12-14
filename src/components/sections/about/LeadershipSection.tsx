import { LEADERSHIP_TEAM } from "@/data/about";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="relative bg-white text-dohwa-ink pt-24 lg:pt-32 pb-8"
    >
      <VerticalRailLabel index="03" label="PRINCIPAL LEADERSHIP" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12">
        <SectionHeader
          eyebrow="03 · PRINCIPAL LEADERSHIP"
          title="Chartered Directors & Audit Leads"
          description="Every tender and corridor alignment is reviewed directly by a named principal engineer."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {LEADERSHIP_TEAM.map((member) => (
            <RevealOnScroll key={member.id}>
              <article className="h-full bg-dohwa-surface-tint p-8 border border-dohwa-border border-t-2 border-t-dohwa-green flex flex-col justify-between gap-8">
                <div className="flex flex-col gap-3">
                  <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-dohwa-green">
                    {member.role}
                  </span>
                  <h3 className="text-[26px] font-normal tracking-[-0.02em] text-dohwa-ink">
                    {member.name}
                  </h3>
                  <span className="text-[12px] font-medium uppercase tracking-[0.08em] text-dohwa-muted">
                    {member.credentials}
                  </span>
                  <p className="text-[16px] font-light leading-[1.6] text-dohwa-muted pt-2">
                    {member.bio}
                  </p>
                </div>

                <div className="border-t border-dohwa-border pt-5 flex items-baseline justify-between gap-4">
                  <span className="text-[12px] font-medium uppercase tracking-[0.1em] text-dohwa-muted">
                    {member.focusMetricLabel}
                  </span>
                  <span className="text-[22px] font-normal text-dohwa-green tabular-nums">
                    {member.focusMetricValue}
                  </span>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
