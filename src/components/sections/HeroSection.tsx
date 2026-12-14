import { HERO_SLIDES } from "@/data/corridors";
import { HeroCarouselShell } from "@/components/sections/HeroCarouselShell";

export function HeroSection() {
  return <HeroCarouselShell slides={HERO_SLIDES} />;
}
