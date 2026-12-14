import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "outline" | "tonal";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-dohwa-green text-white border border-dohwa-green hover:bg-dohwa-green-dark hover:border-dohwa-green-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-dohwa-green",
  outline:
    "bg-white text-dohwa-ink border border-dohwa-ink hover:bg-dohwa-green hover:text-white hover:border-dohwa-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-dohwa-green",
  tonal:
    "bg-white text-dohwa-green border border-white hover:bg-dohwa-ice focus-visible:outline focus-visible:outline-2 focus-visible:outline-white",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-7 py-3.5 text-[15px] font-medium tracking-[0.02em] transition-all duration-300 ease-[cubic-bezier(0.77,0,0.18,1)] ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
