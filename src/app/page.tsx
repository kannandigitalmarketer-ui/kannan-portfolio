import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { BrandsSection } from "@/components/BrandsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className="section-hairline" />
      <AboutSection />
      <div className="section-hairline" />
      <BrandsSection />
      <div className="section-hairline" />
      <ServicesSection />
      <div className="section-hairline" />
      <PortfolioSection />
      <div className="section-hairline" />
      <CaseStudiesSection />
      <div className="section-hairline" />
      <ExperienceSection />
      <div className="section-hairline" />
      <SkillsSection />
      <div className="section-hairline" />
      <ContactSection />
    </main>
  );
}
