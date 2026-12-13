import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "tonal";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary",
  tonal:
    "bg-light-secondary-container text-light-on-secondary-container hover:bg-light-surface focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-on-primary",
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
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-body text-label-lg transition-colors duration-state-change ease-state-change ${VARIANT_CLASSES[variant]} ${className}`.trim()}
    >
      {children}
    </Link>
  );
}
