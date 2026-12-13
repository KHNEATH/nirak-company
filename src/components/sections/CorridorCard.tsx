import Image from "next/image";
import type { CorridorItem } from "@/data/corridors";

interface CorridorCardProps {
  corridor: CorridorItem;
}

export function CorridorCard({ corridor }: CorridorCardProps) {
  return (
    <article className="h-full bg-light-surface-container-low rounded p-gutter-lg flex flex-col justify-between gap-gutter-lg border border-light-outline-variant">
      <div className="flex flex-col gap-gutter-md">
        <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-light-secondary-container">
          <Image
            src={corridor.image.src}
            alt={corridor.image.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-media-reveal ease-media-reveal hover:scale-105"
          />
        </div>
        <span className="font-label text-label-md uppercase text-light-secondary tabular-nums">
          {corridor.routeCode}
        </span>
        <h3 className="font-headline text-headline-md text-light-on-surface">
          {corridor.title}
        </h3>
        <p className="font-body text-body-md text-light-on-surface-variant">
          {corridor.description}
        </p>
      </div>

      <dl className="grid grid-cols-3 gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
        {corridor.specs.map((spec) => (
          <div key={spec.label}>
            <dt className="font-label text-label-md text-light-on-surface-variant">
              {spec.label}
            </dt>
            <dd className="font-body text-body-md text-light-on-surface tabular-nums">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
