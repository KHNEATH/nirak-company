import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-section-md">
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md uppercase text-light-secondary">
          {eyebrow}
        </span>
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
          {title}
        </h2>
      </div>
      {description && (
        <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
