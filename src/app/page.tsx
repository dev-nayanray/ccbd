import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { HeroSection } from "@/components/site/sections/HeroSection";
import { ServicesSection } from "@/components/site/sections/ServicesSection";
import { WorkSection } from "@/components/site/sections/WorkSection";
import { AboutSection } from "@/components/site/sections/AboutSection";
import { StatsProcessSection } from "@/components/site/sections/StatsProcessSection";
import { TestimonialsSection } from "@/components/site/sections/TestimonialsSection";
import { PricingSection } from "@/components/site/sections/PricingSection";
import { BlogSection } from "@/components/site/sections/BlogSection";
import { FinalCTA } from "@/components/site/sections/FinalCTA";
import { ContactSection } from "@/components/site/sections/ContactSection";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WorkSection />
        <AboutSection />
        <StatsProcessSection />
        <TestimonialsSection />
        <PricingSection />
        <BlogSection />
        <FinalCTA />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
