import type { ReactNode } from "react";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  tracked?: boolean;
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tracked = false,
  action,
}: SectionHeaderProps) {
  return (
    <RevealOnScroll className="flex flex-col gap-6 mb-14 lg:mb-20">
      <div className="flex items-start justify-between gap-6">
        <div className="flex flex-col gap-3">
          {eyebrow && (
            <span className="text-[13px] font-medium uppercase tracking-[0.16em] text-dohwa-green">
              {eyebrow}
            </span>
          )}
          <h2
            className={`text-dohwa-ink font-bold ${
              tracked
                ? "text-[34px] lg:text-[56px] leading-[1.12] tracking-[0.16em] uppercase"
                : "text-[30px] lg:text-[44px] leading-[1.18] tracking-[-0.02em]"
            }`}
          >
            {title}
          </h2>
        </div>

        {action && <div className="pt-1">{action}</div>}
      </div>

      {description && (
        <p className="text-[18px] lg:text-[20px] font-light leading-[1.65] tracking-[-0.015em] text-dohwa-muted max-w-2xl">
          {description}
        </p>
      )}
    </RevealOnScroll>
  );
}
