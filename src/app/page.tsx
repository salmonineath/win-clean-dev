import { AboutSection } from "@/app/components/AboutSection";
import { HeroSection } from "@/app/components/herosection";
import { IndustriesSection } from "@/app/components/IndustriesSection";
import { PropertyStrip } from "@/app/components/PropertyStrip";
import { QuoteBanner } from "@/app/components/QuoteBanner";
import { ServicesSection } from "@/app/components/ServicesSection";
import { WhyWinCleanSection } from "@/app/components/WhyWinCleanSection";
import { Footer } from "@/app/layouts/Footer";
import { Navbar } from "@/app/layouts/Navbar";
import { ContactSection } from "./components/Quotation/ContactSection"

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PropertyStrip />
        <AboutSection />

        <ServicesSection />
        <QuoteBanner />
        <IndustriesSection />
        <WhyWinCleanSection />

        <ContactSection />
      </main>
      <Footer />

    </div>
  );
}
