import Link from "next/link";
import { BRAND_NAME, NAV_ITEMS } from "@/data/corridors";
import { ButtonLink } from "@/components/ui/ButtonLink";

interface SiteHeaderProps {
  activePath?: "/" | "/about";
}

export function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  return (
    <header className="h-20 flex items-center justify-between gap-gutter-lg border-b border-light-on-primary-container/25">
      <Link
        href="/"
        className="font-headline text-headline-sm text-light-on-primary tracking-tight"
      >
        {BRAND_NAME}
      </Link>

      <nav
        aria-label="Primary navigation"
        className="hidden md:flex items-center gap-gutter-xl"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === activePath;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`font-body text-label-lg transition-colors duration-state-change ${
                isActive
                  ? "text-light-on-primary underline underline-offset-8 decoration-light-on-primary-container"
                  : "text-light-on-primary-container hover:text-light-on-primary"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <ButtonLink href="/#consultation" variant="tonal">
        Schedule Consultation
      </ButtonLink>
    </header>
  );
}
