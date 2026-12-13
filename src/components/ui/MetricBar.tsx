import type { QuickMetric } from "@/data/corridors";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface MetricBarProps {
  metrics: QuickMetric[];
  ctaLabel: string;
  ctaHref: string;
}

export function MetricBar({ metrics, ctaLabel, ctaHref }: MetricBarProps) {
  return (
    <div className="hero-enter hero-enter-delay-2 bg-light-surface text-light-on-surface rounded p-gutter-lg grid grid-cols-1 md:grid-cols-4 gap-gutter-lg items-center">
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-secondary">
            {metric.label}
          </span>
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            {metric.value}
          </span>
        </div>
      ))}
      <div className="flex md:justify-end">
        <ButtonLink href={ctaHref} variant="primary">
          {ctaLabel}
        </ButtonLink>
      </div>
    </div>
  );
}
