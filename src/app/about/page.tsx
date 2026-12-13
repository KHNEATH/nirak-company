import type { Metadata } from "next";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { FirmMandateSection } from "@/components/sections/about/FirmMandateSection";
import { CapabilitiesSection } from "@/components/sections/about/CapabilitiesSection";
import { LeadershipSection } from "@/components/sections/about/LeadershipSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";
import { SiteFooter } from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: "About",
  description:
    "Practice profile, engineering standards, four-stage delivery architecture, and principal leadership at Strada & Co.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AboutHeroSection />
      <main className="flex-1">
        <FirmMandateSection />
        <CapabilitiesSection />
        <LeadershipSection />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
