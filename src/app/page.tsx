import { HeroSection } from "@/components/sections/HeroSection";
import { CorridorIndexSection } from "@/components/sections/CorridorIndexSection";
import { PracticeSection } from "@/components/sections/PracticeSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <HeroSection />
      <main className="flex-1">
        <CorridorIndexSection />
        <PracticeSection />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
