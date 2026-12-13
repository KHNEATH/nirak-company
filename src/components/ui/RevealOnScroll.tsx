"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
}

export function RevealOnScroll({
  children,
  className = "",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (prefersReduced || !("IntersectionObserver" in window)) return;

    let hasScrolled = window.scrollY > 0;
    const onScroll = () => {
      hasScrolled = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true, once: true });

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            if (hasScrolled && typeof entry.target.animate === "function") {
              entry.target.animate(
                [
                  { opacity: 0.35, transform: "translateY(16px)" },
                  { opacity: 1, transform: "translateY(0)" },
                ],
                {
                  duration: 600,
                  easing: "cubic-bezier(0.2, 0, 0, 1)",
                  fill: "both",
                },
              );
            }
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
