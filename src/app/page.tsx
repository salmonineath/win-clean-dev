import { AboutSection } from "@/app/components/AboutSection";
import { HeroSection } from "@/app/components/herosection";
import { PropertyStrip } from "@/app/components/PropertyStrip";
import { Footer } from "@/app/layouts/Footer";
import { Navbar } from "@/app/layouts/Navbar";
import { SECTION_IDS } from "@/app/layouts/navLinks";
import { ContactSection } from "./components/Quotation/ContactSection"

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PropertyStrip />
        <AboutSection />

        {/* TODO: replace with the Services section; keep this id so links still work. */}
        <div id={SECTION_IDS.services} />

        <ContactSection />
      </main>
      <Footer />

    </div>
  );
}
