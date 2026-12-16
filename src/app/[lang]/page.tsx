import { AboutSection } from "@/app/components/AboutSection";
import { HeroSection } from "@/app/components/herosection";
import { IndustriesSection } from "@/app/components/IndustriesSection";
import { LatestNewsSection } from "@/app/components/LatestNewsSection";
import { PropertyStrip } from "@/app/components/PropertyStrip";
import { QuoteBanner } from "@/app/components/QuoteBanner";
import { ServicesSection } from "@/app/components/ServicesSection";
import { WhyWinCleanSection } from "@/app/components/WhyWinCleanSection";
import { Footer } from "@/app/layouts/Footer";
import { Navbar } from "@/app/layouts/Navbar";
import { MotionRuntime } from "@/app/components/motion/MotionRuntime";
import { ContactSection } from "@/app/components/Quotation/ContactSection";
import { ContactUsSection } from "@/app/components/Quotation/ContactUsSection";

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
        <LatestNewsSection />

        <ContactSection />
        <ContactUsSection />
      </main>
      <Footer />
      {/* Last, so it starts after every section above has hydrated (it marks
          their elements as they scroll into view). */}
      <MotionRuntime />
    </div>
  );
}
