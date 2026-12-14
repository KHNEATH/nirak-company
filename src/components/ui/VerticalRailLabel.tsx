interface VerticalRailLabelProps {
  index: string;
  label: string;
  inverted?: boolean;
}

export function VerticalRailLabel({
  index,
  label,
  inverted = false,
}: VerticalRailLabelProps) {
  return (
    <div
      aria-hidden="true"
      className="hidden 2xl:flex items-center gap-3 absolute left-6 top-28 origin-top-left rotate-90 select-none pointer-events-none"
    >
      <span
        className={`text-[13px] font-bold tracking-wider ${
          inverted ? "text-white" : "text-dohwa-ink"
        }`}
      >
        {index}
      </span>
      <span
        className={`w-[1px] h-[11px] ${
          inverted ? "bg-white/40" : "bg-dohwa-rail"
        }`}
      />
      <span
        className={`text-[13px] font-light tracking-[0.14em] uppercase ${
          inverted ? "text-white/75" : "text-dohwa-rail"
        }`}
      >
        {label}
      </span>
    </div>
  );
}
