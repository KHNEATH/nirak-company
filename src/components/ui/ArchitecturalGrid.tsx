interface ArchitecturalGridProps {
  tone?: "light-alpha" | "subtle-dark";
}

export function ArchitecturalGrid({
  tone = "light-alpha",
}: ArchitecturalGridProps) {
  const lineColor =
    tone === "light-alpha"
      ? "border-white/15"
      : "border-dohwa-border/80";
  const crossColor =
    tone === "light-alpha" ? "text-white/40" : "text-dohwa-rail/60";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="max-w-[1312px] mx-auto h-full px-5 lg:px-12 grid grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((col) => (
          <div
            key={col}
            className={`relative h-full border-l ${lineColor} ${
              col === 3 ? `border-r ${lineColor}` : ""
            }`}
          >
            <span
              className={`absolute -top-[9px] -left-[5px] text-[12px] leading-none font-light select-none ${crossColor}`}
            >
              +
            </span>
            <span
              className={`absolute top-1/2 -left-[5px] text-[12px] leading-none font-light select-none ${crossColor}`}
            >
              +
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
