import type { QuickMetric } from "@/data/corridors";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface MetricBarProps {
  metrics: QuickMetric[];
  ctaLabel: string;
  ctaHref: string;
}

export function MetricBar({ metrics, ctaLabel, ctaHref }: MetricBarProps) {
  return (
    <div className="hero-enter hero-enter-delay-2 bg-white text-dohwa-ink border-b-2 border-dohwa-green shadow-[0_10px_28px_-6px_rgba(0,0,0,0.18)] grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-dohwa-divider-blue">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="px-6 py-5 lg:px-8 lg:py-6 flex flex-col gap-1.5"
        >
          <span className="text-[12px] font-medium uppercase tracking-[0.14em] text-dohwa-green">
            {metric.label}
          </span>
          <span className="text-[28px] lg:text-[32px] font-normal tracking-[-0.02em] text-dohwa-ink tabular-nums">
            {metric.value}
          </span>
        </div>
      ))}
      <div className="px-6 py-5 lg:px-8 lg:py-6 flex items-center md:justify-end">
        <ButtonLink href={ctaHref} variant="primary">
          {ctaLabel}
        </ButtonLink>
      </div>
    </div>
  );
}
