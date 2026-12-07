import { HeroSection } from "@/components/HeroSection";
import { BrandProofSection } from "@/components/BrandProofSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkSection } from "@/components/WorkSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ToolkitSection } from "@/components/ToolkitSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className="section-hairline" />
      <BrandProofSection />
      <div className="section-hairline" />
      <ServicesSection />
      <div className="section-hairline" />
      <WorkSection />
      <div className="section-hairline" />
      <ExperienceSection />
      <div className="section-hairline" />
      <ToolkitSection />
      <div className="section-hairline" />
      <ContactSection />
    </main>
  );
}
