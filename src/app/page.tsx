import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { PracticeSection } from "@/components/sections/PracticeSection";
import { CorridorIndexSection } from "@/components/sections/CorridorIndexSection";
import { InsightsSection } from "@/components/sections/InsightsSection";
import { PhilosophySection } from "@/components/sections/PhilosophySection";
import { SustainabilitySection } from "@/components/sections/SustainabilitySection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader activePath="/" />
      <main className="flex-1">
        <HeroSection />
        <PracticeSection />
        <CorridorIndexSection />
        <InsightsSection />
        <PhilosophySection />
        <SustainabilitySection />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
