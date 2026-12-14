import type { Metadata } from "next";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { AboutHeroSection } from "@/components/sections/about/AboutHeroSection";
import { FirmMandateSection } from "@/components/sections/about/FirmMandateSection";
import { CapabilitiesSection } from "@/components/sections/about/CapabilitiesSection";
import { LeadershipSection } from "@/components/sections/about/LeadershipSection";
import { ConsultationSection } from "@/components/sections/ConsultationSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Practice profile, engineering standards, four-stage delivery architecture, and principal leadership at Nirak Engineering.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader activePath="/about" />
      <main className="flex-1">
        <AboutHeroSection />
        <FirmMandateSection />
        <CapabilitiesSection />
        <LeadershipSection />
        <ConsultationSection />
      </main>
      <SiteFooter />
    </div>
  );
}
