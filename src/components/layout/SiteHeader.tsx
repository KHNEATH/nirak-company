"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BRAND_NAME, NAV_ITEMS } from "@/data/corridors";

interface SiteHeaderProps {
  activePath?: "/" | "/about";
}

export function SiteHeader({ activePath = "/" }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isSolid = isScrolled || isHovered || isDrawerOpen;

  return (
    <header
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
      }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.77,0,0.18,1)] ${
        isSolid
          ? "bg-white text-dohwa-ink border-b border-dohwa-border shadow-[0_4px_20px_-6px_rgba(0,0,0,0.06)]"
          : "bg-transparent text-white border-b border-white/15"
      }`}
    >
      <div className="max-w-[1440px] mx-auto h-20 lg:h-24 flex items-center justify-between pl-5 lg:pl-12">
        {/* Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setIsDrawerOpen(false)}
          className="flex items-center gap-3 shrink-0 group"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 28 28"
            fill="none"
            className={`w-6 h-6 transition-colors duration-300 ${
              isSolid ? "text-dohwa-green" : "text-white"
            }`}
          >
            <path
              d="M3 22V6l9 10V6M16 22V6l9 16V6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="square"
            />
          </svg>
          <span
            className={`text-[22px] lg:text-[25px] font-bold tracking-[0.14em] transition-colors duration-300 ${
              isSolid ? "text-dohwa-green" : "text-white"
            }`}
          >
            {BRAND_NAME}
          </span>
        </Link>

        {/* Inline GNB */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-10 transition-opacity duration-300 ${
            isSolid ? "opacity-100" : "opacity-90"
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === activePath;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-2 text-[14px] font-medium tracking-[0.08em] uppercase transition-colors duration-300 ${
                  isSolid
                    ? isActive
                      ? "text-dohwa-green"
                      : "text-dohwa-ink hover:text-dohwa-green"
                    : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 right-0 -bottom-0.5 h-[2px] ${
                      isSolid ? "bg-dohwa-green" : "bg-white"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Utility Cluster (ENG + MENU Block) */}
        <div className="flex items-stretch h-full">
          <button
            type="button"
            onClick={() => setIsDrawerOpen((prev) => !prev)}
            aria-expanded={isDrawerOpen}
            aria-label={isDrawerOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`w-28 lg:w-44 h-full px-5 flex items-center justify-center gap-3 text-[13px] font-bold tracking-[0.16em] uppercase transition-colors duration-300 cursor-pointer ${
              isSolid
                ? "bg-dohwa-green text-white hover:bg-dohwa-green-dark"
                : "bg-white text-[#333333] hover:text-dohwa-green"
            }`}
          >
            <span>{isDrawerOpen ? "CLOSE" : "MENU"}</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              className="w-4 h-4"
            >
              {isDrawerOpen ? (
                <path strokeLinecap="square" d="M5 5l10 10M15 5L5 15" />
              ) : (
                <path strokeLinecap="square" d="M3 6h14M3 10h14M3 14h10" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Architectural Megamenu / Full-Width Index Drawer */}
      {isDrawerOpen && (
        <div className="bg-white text-dohwa-ink border-t border-dohwa-border shadow-[0_20px_40px_-10px_rgba(0,0,0,0.12)]">
          <div className="max-w-[1312px] mx-auto px-5 lg:px-12 py-10 lg:py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.href}
                className="flex flex-col gap-4 border-l border-dohwa-border pl-5"
              >
                <Link
                  href={item.href}
                  onClick={() => setIsDrawerOpen(false)}
                  className="text-[15px] font-bold tracking-[0.08em] uppercase text-dohwa-green hover:underline underline-offset-4"
                >
                  {item.label}
                </Link>
                {item.description && (
                  <p className="text-[13px] font-light leading-relaxed text-dohwa-muted">
                    {item.description}
                  </p>
                )}
                {item.subLinks && (
                  <ul className="flex flex-col gap-2 pt-1">
                    {item.subLinks.map((sub) => (
                      <li key={sub.label}>
                        <Link
                          href={sub.href}
                          onClick={() => setIsDrawerOpen(false)}
                          className="text-[14px] font-normal text-dohwa-ink hover:text-dohwa-green transition-colors"
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
