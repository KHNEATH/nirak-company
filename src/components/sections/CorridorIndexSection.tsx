import { FEATURED_CORRIDORS } from "@/data/corridors";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CorridorCard } from "@/components/sections/CorridorCard";

export function CorridorIndexSection() {
  return (
    <section
      id="index"
      className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin py-section-lg"
    >
      <SectionHeader
        eyebrow="INFRASTRUCTURE DOSSIER"
        title="Featured Highway Alignments"
        description="Structured technical records pairing aerial photography with verified design speeds and traffic loads."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        {FEATURED_CORRIDORS.map((corridor) => (
          <RevealOnScroll key={corridor.id} className="lg:col-span-6">
            <CorridorCard corridor={corridor} />
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
