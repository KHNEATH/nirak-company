"use client";

import Link from "next/link";
import { BRAND_FULL_NAME, BRAND_NAME, NAV_ITEMS } from "@/data/corridors";

export function SiteFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-white text-dohwa-ink border-t border-dohwa-border mt-8">
      {/* Overlapping Centered Circular Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
        className="absolute left-1/2 -top-6 -translate-x-1/2 w-12 h-12 rounded-full bg-dohwa-ink hover:bg-dohwa-green text-white text-[12px] font-medium tracking-[0.06em] inline-flex flex-col items-center justify-center shadow-[0_6px_16px_rgba(0,0,0,0.16)] transition-colors duration-300 cursor-pointer"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          className="w-3.5 h-3.5 -mb-0.5"
        >
          <path strokeLinecap="square" d="M3.5 9.5L8 5l4.5 4.5" />
        </svg>
        <span className="text-[10px] tracking-[0.08em] uppercase">Top</span>
      </button>

      <div className="max-w-[1312px] mx-auto px-5 lg:px-12 py-14 lg:py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
        {/* Left Brand & Corporate Details */}
        <div className="flex flex-col md:flex-row md:items-start gap-8 lg:gap-12">
          <Link
            href="/"
            className="text-[22px] font-bold tracking-[0.14em] text-dohwa-green shrink-0"
          >
            {BRAND_NAME}
          </Link>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-dohwa-ink">
              <span className="font-medium">{BRAND_FULL_NAME}</span>
              <span className="text-dohwa-muted">
                Geometric Alignment · Grade Separation · Road Safety Audits
              </span>
            </div>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-dohwa-muted"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="hover:text-dohwa-green transition-colors duration-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <p className="text-[13px] font-light text-dohwa-muted pt-1">
              © 2026 {BRAND_FULL_NAME}. Independent Highway & Infrastructure
              Consultancy. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Quick Action & Practice Links */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/about#mandate"
            className="px-5 py-2.5 border border-dohwa-border text-[13px] font-medium tracking-[0.06em] uppercase text-dohwa-ink hover:border-dohwa-green hover:text-dohwa-green transition-colors duration-200"
          >
            Standards & ISO 39001
          </Link>
          <Link
            href="/#consultation"
            className="px-5 py-2.5 bg-dohwa-surface-tint border border-dohwa-border text-[13px] font-medium tracking-[0.06em] uppercase text-dohwa-green hover:bg-dohwa-green hover:text-white hover:border-dohwa-green transition-colors duration-200"
          >
            Project Inquiry
          </Link>
        </div>
      </div>
    </footer>
  );
}
