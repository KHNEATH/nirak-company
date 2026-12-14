import { FEATURED_CORRIDORS } from "@/data/corridors";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MoreSquareButton } from "@/components/ui/MoreSquareButton";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";
import { CorridorCard } from "@/components/sections/CorridorCard";

export function CorridorIndexSection() {
  const firstRow = FEATURED_CORRIDORS.slice(0, 4);
  const secondRow = FEATURED_CORRIDORS.slice(4, 8);

  return (
    <section
      id="corridors"
      className="relative bg-white text-dohwa-ink py-24 lg:py-32"
    >
      <VerticalRailLabel index="02" label="CORRIDOR INDEX" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12">
        <SectionHeader
          eyebrow="INFRASTRUCTURE PORTFOLIO"
          title="CORRIDORS"
          tracked
          description="Selected expressway widenings, turbine interchanges, and elevated viaduct alignments engineered across 14 national networks."
          action={
            <MoreSquareButton
              href="/about#capabilities"
              label="Explore full delivery capabilities"
            />
          }
        />

        {/* Row 1: Asymmetric 4-Card Layout (Wide First Card) */}
        <RevealOnScroll className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.45fr_1fr_1fr_1fr] gap-6 mb-6 lg:mb-9">
          {firstRow.map((corridor) => (
            <CorridorCard key={corridor.id} corridor={corridor} />
          ))}
        </RevealOnScroll>

        {/* Row 2: Asymmetric 4-Card Layout (Wide Last Card) */}
        <RevealOnScroll className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.45fr] gap-6">
          {secondRow.map((corridor) => (
            <CorridorCard key={corridor.id} corridor={corridor} />
          ))}
        </RevealOnScroll>
      </div>
    </section>
  );
}
