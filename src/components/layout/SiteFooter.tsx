import Link from "next/link";
import { BRAND_NAME, NAV_ITEMS } from "@/data/corridors";

export function SiteFooter() {
  return (
    <footer className="bg-light-primary-container text-light-on-primary py-section-md">
      <div className="max-w-7xl mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-center gap-gutter-lg">
          <Link href="/" className="font-headline text-headline-sm">
            {BRAND_NAME}
          </Link>
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-gutter-md"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-body-sm text-light-on-primary-container hover:text-light-on-primary transition-colors duration-state-change"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <span className="font-label text-label-md text-light-on-primary-container tabular-nums">
          © 2026 {BRAND_NAME} · HIGHWAY CONSULTANCY
        </span>
      </div>
    </footer>
  );
}
