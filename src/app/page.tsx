import { HeroSection } from "@/app/components/herosection";
import { Footer } from "@/app/layouts/Footer";
import { Navbar } from "@/app/layouts/Navbar";
import { SECTION_IDS } from "@/app/layouts/navLinks";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />

        {/* TODO: placeholder anchors until these sections are built. Keep the ids. */}
        <section id={SECTION_IDS.services} className="min-h-[60vh]" />
        <section id={SECTION_IDS.requestQuote} className="min-h-[60vh]" />
      </main>
      <Footer />
    </div>
  );
}
import { ContactSection } from "./components/Quotation/page"

export default function Home() {
  return (
    <main>
      <ContactSection />
    </main>
  )
}
