import Link from "next/link";
import { TECHNICAL_INSIGHTS } from "@/data/corridors";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MoreSquareButton } from "@/components/ui/MoreSquareButton";
import { VerticalRailLabel } from "@/components/ui/VerticalRailLabel";

export function InsightsSection() {
  return (
    <section
      id="insights"
      className="relative bg-white text-dohwa-ink pt-12 pb-24 lg:pt-16 lg:pb-32 border-t border-dohwa-border/70"
    >
      <VerticalRailLabel index="03" label="TECHNICAL BRIEFINGS" />

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12 pt-12 lg:pt-16">
        <SectionHeader
          eyebrow="ADVISORY & BENCHMARKS"
          title="INSIGHTS"
          tracked
          action={
            <MoreSquareButton
              href="/about#mandate"
              label="Read governing standards and briefings"
            />
          }
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-9">
          {TECHNICAL_INSIGHTS.map((item) => (
            <RevealOnScroll
              key={item.id}
              className="group flex flex-col justify-between gap-6 border-t border-dohwa-border pt-6"
            >
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2 text-[13px] font-medium tracking-[0.06em] uppercase text-dohwa-green tabular-nums">
                  <span>{item.category}</span>
                  <span className="text-dohwa-muted font-normal">
                    {item.date}
                  </span>
                </div>

                <h3 className="text-[22px] lg:text-[24px] font-normal leading-[1.45] tracking-[-0.02em] text-dohwa-ink-strong line-clamp-3 group-hover:text-dohwa-green transition-colors duration-300">
                  <Link href={item.href}>{item.title}</Link>
                </h3>

                <p className="text-[16px] font-light leading-[1.6] text-dohwa-muted line-clamp-2">
                  {item.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 pt-2">
                <Link
                  href={item.href}
                  className="inline-block text-[15px] font-medium text-dohwa-ink border-b border-dohwa-ink pb-0.5 hover:text-dohwa-green hover:border-dohwa-green transition-colors duration-200"
                >
                  Details
                </Link>
                <span className="text-[12px] font-normal tracking-[0.04em] text-dohwa-rail tabular-nums">
                  {item.metric}
                </span>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
