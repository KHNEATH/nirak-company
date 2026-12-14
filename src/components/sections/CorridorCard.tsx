import Image from "next/image";
import Link from "next/link";
import type { CorridorItem } from "@/data/corridors";

interface CorridorCardProps {
  corridor: CorridorItem;
}

export function CorridorCard({ corridor }: CorridorCardProps) {
  return (
    <Link
      href="/about#capabilities"
      className="group relative block h-[340px] lg:h-[360px] overflow-hidden bg-[#13201f] transition-shadow duration-500 ease-out hover:shadow-[5px_10px_30px_6px_rgba(0,0,0,0.22)]"
    >
      {/* Background Photo */}
      <Image
        src={corridor.image.src}
        alt={corridor.image.alt}
        fill
        sizes={
          corridor.wide
            ? "(max-width: 1024px) 100vw, 35vw"
            : "(max-width: 1024px) 100vw, 24vw"
        }
        className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-[1.14]"
      />

      {/* Rest-State Subtle Gradient Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent transition-opacity duration-500 group-hover:opacity-60"
      />

      {/* Top Route Tag */}
      <div className="relative z-10 p-5 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 bg-black/45 backdrop-blur-xs text-[11px] font-medium uppercase tracking-[0.12em] text-white/90">
          {corridor.category}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/80 tabular-nums">
          {corridor.specs[0]?.value}
        </span>
      </div>

      {/* Bottom Title Band with DOHWA Sliding Dark Architectural Sweep */}
      <div className="absolute inset-x-0 bottom-0 h-[106px] overflow-hidden">
        {/* Sliding Dark Forest-Charcoal Surface */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0d1c1b] border-t-2 border-dohwa-emerald -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.77,0,0.18,1)]"
        />

        <div className="relative z-10 h-full px-6 py-4 flex flex-col justify-center gap-1.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-dohwa-divider-blue/85 tabular-nums">
            {corridor.routeCode}
          </span>
          <h3 className="text-[19px] lg:text-[20px] font-normal leading-[1.3] text-white line-clamp-2">
            {corridor.title}
          </h3>
          <div className="flex items-center gap-4 text-[12px] font-light text-white/80 tabular-nums">
            {corridor.specs.slice(0, 2).map((spec) => (
              <span key={spec.label}>
                {spec.label}: {spec.value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
